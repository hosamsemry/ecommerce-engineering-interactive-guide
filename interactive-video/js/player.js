// Interactive Video Player Engine
// Synchronizes pre-generated neural TTS MP3 narration, millisecond captions,
// animated motion-graphics cues, interactive labs, quizzes, and Web Audio SFX.

(function () {
  const modules = window.COURSE_MODULES || [];
  const timings = window.COURSE_TIMINGS || {};
  const interviewBank = window.INTERVIEW_BANK || [];
  const diagrams = window.DIAGRAMS || {};
  const sound = new window.SoundEngine();
  const STORAGE_KEY = "ecom_guide_progress_v1";

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }
  const saved = loadProgress();

  // Player state
  const state = {
    modIdx: 0,
    cueIdx: 0,
    playing: false,
    mode: "video", // "video" | "lab" | "quiz" | "interview" | "notes"
    captionsOn: true,
    autoAdvance: true,
    completedModules: new Set(saved.completedModules || []),
    quizAnswers: saved.quizAnswers || {}, // { `${modId}-${qIdx}`: chosenIdx }
    masteredInterview: new Set(saved.masteredInterview || []),
    interviewFilter: "all",
    interviewSearch: "",
    openInterviewIds: new Set([1]),
    duration: 35,
    currentTime: 0,
    usingVirtualClock: false,
    virtualRaf: null,
    lastFrameTs: 0,
    autoAdvanceTimer: null,
    waveformPhase: 0
  };

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completedModules: [...state.completedModules],
          quizAnswers: state.quizAnswers,
          masteredInterview: [...state.masteredInterview]
        })
      );
    } catch {}
  }

  // DOM references
  const $ = (id) => document.getElementById(id);
  const elStage = $("video-stage");
  const elSceneContent = $("scene-content");
  const elLabOverlay = $("lab-overlay");
  const elQuizOverlay = $("quiz-overlay");
  const elInterviewOverlay = $("interview-overlay");
  const elNotesOverlay = $("notes-overlay");
  const elSubtitleBar = $("subtitle-bar");
  const elSubtitleText = $("subtitle-text");
  const elChapterList = $("chapter-list");
  const elProgressBar = $("progress-bar");
  const elProgressFill = $("progress-fill");
  const elCueMarkers = $("cue-markers");
  const elTimeLabel = $("time-label");
  const elPlayBtn = $("btn-play");
  const elBigPlay = $("big-play-overlay");
  const elModuleTag = $("stage-module-tag");
  const elModuleTitle = $("stage-module-title");
  const elWaveCanvas = $("waveform-canvas");
  const elAmbientCanvas = $("ambient-canvas");
  const elProgressSummary = $("course-progress");
  const elCoursePct = $("course-pct");
  const elCourseMeterFill = $("course-meter-fill");
  const elQuizScore = $("quiz-score-badge");
  const elEndBanner = $("end-banner");
  const elHudRipple = $("hud-ripple");
  const elBigPlayTitle = $("big-play-title");
  const elTimelineTooltip = $("timeline-tooltip");
  const elTtTime = $("tt-time");
  const elTtTitle = $("tt-title");
  const elProgressHoverFill = $("progress-hover-fill");
  const elToast = $("toast");
  const elShortcutsModal = $("shortcuts-modal");
  const elMixerPopover = $("mixer-popover");
  const elWorkspace = $("workspace");

  let toastTimer = null;
  function showToast(msg) {
    if (!elToast) return;
    elToast.textContent = msg;
    elToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.add("hidden"), 1900);
  }

  function triggerHud(symbol) {
    if (!elHudRipple) return;
    elHudRipple.textContent = symbol;
    elHudRipple.classList.remove("show");
    void elHudRipple.offsetWidth;
    elHudRipple.classList.add("show");
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function currentMod() {
    return modules[state.modIdx];
  }

  function currentTiming() {
    const mod = currentMod();
    return (
      timings[mod.id] || {
        duration: mod.cues.length * 10,
        cues: mod.cues.map((c, i) => ({ id: c.id, start: i * 10, end: (i + 1) * 10 })),
        subtitles: mod.cues.map((c, i) => ({ start: i * 10, end: (i + 1) * 10, text: c.spoken }))
      }
    );
  }

  // -------------------------------------------------------------------------
  // Visual Cue Renderer (Motion Graphics Stage)
  // -------------------------------------------------------------------------
  function renderVisualCue(mod, cue, cueIdx) {
    const totalCues = mod.cues.length;
    let bodyHtml = "";

    switch (cue.visualType) {
      case "pipeline":
        bodyHtml = `
          <div class="vis-pipeline">
            ${cue.items
              .map(
                (it, i) => `
              <div class="vis-pipe-step anim-pop" style="animation-delay:${i * 75}ms">
                <div class="vis-step-num">${it.step}</div>
                <div class="vis-step-lbl">${it.label}</div>
                <div class="vis-step-sub">${it.sub}</div>
              </div>`
              )
              .join("")}
          </div>`;
        break;

      case "hazards":
        bodyHtml = `
          <div class="vis-grid-2">
            ${cue.items
              .map(
                (it, i) => `
              <div class="vis-hazard-card anim-slide" style="animation-delay:${i * 90}ms">
                <div class="vis-icon">${it.icon}</div>
                <div>
                  <div class="vis-card-title">${it.title}</div>
                  <div class="vis-card-desc">${it.desc}</div>
                </div>
              </div>`
              )
              .join("")}
          </div>`;
        break;

      case "pills":
        bodyHtml = `
          <div class="vis-pills">
            ${cue.items
              .map(
                (txt, i) =>
                  `<div class="vis-pill anim-pop" style="animation-delay:${i * 45}ms">${txt}</div>`
              )
              .join("")}
          </div>`;
        break;

      case "compare":
        bodyHtml = `
          <div class="vis-compare-list">
            ${cue.pairs
              .map(
                (p, i) => `
              <div class="vis-compare-row anim-slide" style="animation-delay:${i * 95}ms">
                <div class="vis-cmp-left">${p.left}</div>
                <div class="vis-cmp-vs">≠</div>
                <div class="vis-cmp-right">${p.right}</div>
                <div class="vis-cmp-note">${p.note}</div>
              </div>`
              )
              .join("")}
          </div>`;
        break;

      case "table":
        bodyHtml = `
          <div class="vis-table-wrap anim-slide">
            <table class="vis-table">
              <thead><tr>${cue.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>
                ${cue.rows
                  .map(
                    (r, i) =>
                      `<tr class="anim-fade" style="animation-delay:${i * 90}ms">${r
                        .map((cell, ci) => `<td class="${ci === 0 ? "mono accent-text" : ""}">${cell}</td>`)
                        .join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`;
        break;

      case "formula":
        bodyHtml = `
          <div class="vis-formula">
            ${cue.lines
              .map(
                (ln, i) => `
              <div class="vis-formula-row ${ln.highlight ? "highlight" : ""} anim-slide" style="animation-delay:${i * 85}ms">
                <span class="vis-op">${ln.op}</span>
                <strong class="vis-flbl">${ln.label}</strong>
                <span class="vis-fdet">${ln.detail}</span>
              </div>`
              )
              .join("")}
          </div>`;
        break;

      case "code":
        bodyHtml = `
          <div class="vis-code-card anim-pop">
            <div class="vis-code-header">
              <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
              <span class="vis-code-title">${cue.title}</span>
            </div>
            <pre class="vis-code"><code>${escapeHtml(cue.code)}</code></pre>
          </div>`;
        break;

      case "snapshot":
        bodyHtml = `
          <div class="vis-snapshot-grid">
            <div class="vis-snap-card mutable anim-slide">
              <div class="vis-snap-badge">MUTABLE</div>
              <h4>${cue.leftTitle}</h4>
              <ul>${cue.leftItems.map((x) => `<li>${x}</li>`).join("")}</ul>
            </div>
            <div class="vis-snap-arrow">🔒 Snapshot →</div>
            <div class="vis-snap-card immutable anim-slide" style="animation-delay:120ms">
              <div class="vis-snap-badge good">IMMUTABLE</div>
              <h4>${cue.rightTitle}</h4>
              <ul>${cue.rightItems.map((x) => `<li>${x}</li>`).join("")}</ul>
            </div>
          </div>`;
        break;

      case "dimensions":
        bodyHtml = `
          <div class="vis-dims">
            ${cue.dimensions
              .map(
                (d, i) => `
              <div class="vis-dim-row anim-slide" style="animation-delay:${i * 90}ms">
                <div class="vis-dim-name" style="border-left:3px solid ${d.color}">${d.name}</div>
                <div class="vis-dim-states">
                  ${d.states.map((s) => `<span class="vis-state-tag">${s}</span>`).join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>`;
        break;

      case "layers":
        bodyHtml = `
          <div class="vis-layers">
            ${cue.layers
              .map(
                (ly, i) => `
              <div class="vis-layer anim-slide" style="animation-delay:${i * 95}ms;border-left:4px solid ${ly.color}">
                <strong style="color:${ly.color}">${ly.name}</strong>
                <span>${ly.desc}</span>
              </div>`
              )
              .join("")}
          </div>`;
        break;

      case "diagram": {
        const dg = diagrams[cue.diagramKey];
        bodyHtml = dg
          ? `
          <div class="vis-diagram-card anim-pop">
            <div class="vis-diagram-header">
              <span class="mono accent-text">${dg.title}</span>
              <span class="vis-diagram-cap">${dg.caption}</span>
            </div>
            <div class="vis-diagram-svg-wrap">${dg.svg}</div>
          </div>`
          : "";
        break;
      }
    }

    elSceneContent.innerHTML = `
      <div class="scene-top-row">
        <span class="cue-tag">${cue.tag}</span>
        <div class="cue-dots">
          ${mod.cues
            .map(
              (_, i) =>
                `<button class="cue-dot ${i === cueIdx ? "active" : i < cueIdx ? "done" : ""}" data-cue="${i}" title="Beat ${i + 1} of ${totalCues}">${i === cueIdx ? '<span class="cue-dot-fill" id="active-cue-fill"></span>' : ""}</button>`
            )
            .join("")}
        </div>
      </div>
      <h2 class="scene-headline anim-fade">${cue.headline}</h2>
      <div class="scene-visual-body">${bodyHtml}</div>
      <div class="scene-cta-bar">
        <span class="beat-counter">Beat ${cueIdx + 1} / ${totalCues} · Click stage to ${state.playing ? "pause" : "play"}</span>
        <button class="inline-lab-btn" id="btn-open-lab-inline">⚡ Interactive Lab: ${mod.labTitle}</button>
      </div>
    `;

    elSceneContent.querySelectorAll(".cue-dot").forEach((dot) => {
      dot.onclick = () => {
        const targetIdx = Number(dot.dataset.cue);
        const t = currentTiming();
        if (t.cues[targetIdx]) {
          seekTo(t.cues[targetIdx].start + 0.05);
          sound.playSfx("click");
        }
      };
    });
    const labInline = elSceneContent.querySelector("#btn-open-lab-inline");
    if (labInline) {
      labInline.onclick = () => switchMode("lab");
    }
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // -------------------------------------------------------------------------
  // Interactive Lab, Quiz & Notes Panels
  // -------------------------------------------------------------------------
  function renderLabPanel(mod) {
    elLabOverlay.innerHTML = `
      <div class="overlay-header">
        <div>
          <div class="cue-tag">Interactive Sandbox · Module ${mod.index} (${mod.chapters})</div>
          <h3>${mod.labTitle}</h3>
          <p class="overlay-hint">${mod.labHint}</p>
        </div>
        <div class="overlay-actions">
          <button class="pill-btn" id="lab-back-video">▶ Resume Video</button>
          <button class="pill-btn accent" id="lab-go-quiz">Take Quiz →</button>
        </div>
      </div>
      <div class="overlay-body" id="lab-mount"></div>
    `;
    window.renderInteractiveLab(mod.id, elLabOverlay.querySelector("#lab-mount"), (type) => sound.playSfx(type));
    elLabOverlay.querySelector("#lab-back-video").onclick = () => { switchMode("video"); play(); };
    elLabOverlay.querySelector("#lab-go-quiz").onclick = () => switchMode("quiz");
  }

  function renderQuizPanel(mod) {
    elQuizOverlay.innerHTML = `
      <div class="overlay-header">
        <div>
          <div class="cue-tag">Knowledge Check · Module ${mod.index} (${mod.chapters})</div>
          <h3>${mod.title} — Checkpoint Quiz</h3>
        </div>
        <div class="overlay-actions">
          <button class="pill-btn" id="quiz-back-video">← Back to Video</button>
          ${state.modIdx < modules.length - 1 ? `<button class="pill-btn accent" id="quiz-next-mod">Next Module →</button>` : ""}
        </div>
      </div>
      <div class="overlay-body quiz-list" id="quiz-mount"></div>
    `;
    const mount = elQuizOverlay.querySelector("#quiz-mount");
    mount.innerHTML = mod.quiz
      .map((q, qi) => {
        const key = `${mod.id}-${qi}`;
        const picked = state.quizAnswers[key];
        const answered = picked !== undefined;
        return `
          <div class="quiz-card">
            <div class="quiz-q"><span>Q${qi + 1}.</span> ${q.question}</div>
            <div class="quiz-opts">
              ${q.options
                .map((opt, oi) => {
                  let cls = "";
                  if (answered) {
                    if (oi === q.correct) cls = "correct";
                    else if (oi === picked) cls = "wrong";
                  }
                  return `<button class="quiz-opt ${cls}" data-q="${qi}" data-o="${oi}">${opt}</button>`;
                })
                .join("")}
            </div>
            ${
              answered
                ? `<div class="quiz-exp ${picked === q.correct ? "good" : "warn"}">${
                    picked === q.correct ? "✅ Correct! " : "💡 Review: "
                  }${q.explanation}</div>`
                : ""
            }
          </div>`;
      })
      .join("");

    mount.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.q);
        const oi = Number(btn.dataset.o);
        const key = `${mod.id}-${qi}`;
        state.quizAnswers[key] = oi;
        saveProgress();
        sound.playSfx(oi === mod.quiz[qi].correct ? "success" : "error");
        renderQuizPanel(mod);
        updateQuizScore();
      };
    });

    elQuizOverlay.querySelector("#quiz-back-video").onclick = () => switchMode("video");
    const nextBtn = elQuizOverlay.querySelector("#quiz-next-mod");
    if (nextBtn) {
      nextBtn.onclick = () => loadModule(state.modIdx + 1, true);
    }
  }

  function renderInterviewPanel() {
    const qLower = state.interviewSearch.trim().toLowerCase();
    const filtered = interviewBank.filter((item) => {
      const catOk = state.interviewFilter === "all" || item.category === state.interviewFilter;
      const txtOk =
        !qLower ||
        item.question.toLowerCase().includes(qLower) ||
        item.invariant.toLowerCase().includes(qLower) ||
        item.mechanism.toLowerCase().includes(qLower);
      return catOk && txtOk;
    });

    elInterviewOverlay.innerHTML = `
      <div class="overlay-header">
        <div>
          <div class="cue-tag">Chapter 26 · Senior Backend Interview Trainer</div>
          <h3>22 Ecommerce Interview Questions &amp; Structured Model Answers</h3>
          <p class="overlay-hint">Mastered: <strong>${state.masteredInterview.size} / ${interviewBank.length}</strong> · Structured as Invariant → Failure Mode → DB Mechanism → Test &amp; Monitor</p>
        </div>
        <div class="overlay-actions">
          <button class="pill-btn" id="int-back-video">← Back to Video</button>
        </div>
      </div>
      <div class="int-toolbar">
        <div class="lab-btn-row wrap">
          <button class="lab-btn ${state.interviewFilter === "all" ? "active-good" : ""}" data-ifilt="all">All (22)</button>
          <button class="lab-btn ${state.interviewFilter === "domain" ? "active-good" : ""}" data-ifilt="domain">Domain (1–6)</button>
          <button class="lab-btn ${state.interviewFilter === "backend" ? "active-good" : ""}" data-ifilt="backend">Backend &amp; DB (7–15)</button>
          <button class="lab-btn ${state.interviewFilter === "system" ? "active-good" : ""}" data-ifilt="system">System Design (16–22)</button>
        </div>
        <input type="text" id="int-search" class="lab-input int-search" placeholder="Search webhook, lock, outbox, flash sale..." value="${escapeHtml(state.interviewSearch)}" />
      </div>
      <div class="overlay-body int-list" id="int-list">
        ${filtered
          .map((q) => {
            const isOpen = state.openInterviewIds.has(q.id);
            const isMastered = state.masteredInterview.has(q.id);
            const mod = modules[q.moduleIdx];
            return `
              <div class="int-card ${isMastered ? "mastered" : ""}">
                <div class="int-card-head" data-toggle="${q.id}">
                  <div class="int-q-left">
                    <span class="int-num mono">Q${q.id}</span>
                    <span class="int-cat ${q.category}">${q.category}</span>
                    <strong class="int-q-text">${q.question}</strong>
                  </div>
                  <div class="int-head-right">
                    <label class="int-master-lbl" onclick="event.stopPropagation()">
                      <input type="checkbox" data-master="${q.id}" ${isMastered ? "checked" : ""} /> Mastered
                    </label>
                    <span class="int-chev">${isOpen ? "▲" : "▼"}</span>
                  </div>
                </div>
                ${
                  isOpen
                    ? `
                  <div class="int-answer-grid">
                    <div class="int-box"><span>Business Invariant</span><p>${q.invariant}</p></div>
                    <div class="int-box warn"><span>Failure Scenario</span><p>${q.failure}</p></div>
                    <div class="int-box accent"><span>DB / Architecture Mechanism</span><p>${q.mechanism}</p></div>
                    <div class="int-box good"><span>How to Test &amp; Monitor</span><p>${q.testMonitor}</p></div>
                  </div>
                  <div class="int-card-foot">
                    ${mod ? `<button class="lab-btn" data-jump-mod="${q.moduleIdx}">▶ Watch Module ${mod.index}: ${mod.shortTitle}</button>` : ""}
                  </div>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>
    `;

    elInterviewOverlay.querySelector("#int-back-video").onclick = () => switchMode("video");
    elInterviewOverlay.querySelectorAll("[data-ifilt]").forEach((b) => {
      b.onclick = () => { state.interviewFilter = b.dataset.ifilt; sound.playSfx("click"); renderInterviewPanel(); };
    });
    const searchInp = elInterviewOverlay.querySelector("#int-search");
    searchInp.oninput = (e) => {
      state.interviewSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderInterviewPanel();
      const refreshed = elInterviewOverlay.querySelector("#int-search");
      if (refreshed) { refreshed.focus(); refreshed.setSelectionRange(pos, pos); }
    };
    elInterviewOverlay.querySelectorAll("[data-toggle]").forEach((hdr) => {
      hdr.onclick = () => {
        const id = Number(hdr.dataset.toggle);
        if (state.openInterviewIds.has(id)) state.openInterviewIds.delete(id);
        else state.openInterviewIds.add(id);
        sound.playSfx("click");
        renderInterviewPanel();
      };
    });
    elInterviewOverlay.querySelectorAll("[data-master]").forEach((chk) => {
      chk.onchange = () => {
        const id = Number(chk.dataset.master);
        if (chk.checked) { state.masteredInterview.add(id); sound.playSfx("success"); }
        else { state.masteredInterview.delete(id); sound.playSfx("click"); }
        saveProgress();
        renderInterviewPanel();
      };
    });
    elInterviewOverlay.querySelectorAll("[data-jump-mod]").forEach((btn) => {
      btn.onclick = () => loadModule(Number(btn.dataset.jumpMod), true);
    });
  }

  function renderNotesPanel(mod) {
    elNotesOverlay.innerHTML = `
      <div class="overlay-header">
        <div>
          <div class="cue-tag">Reference Notes · ${mod.chapters}</div>
          <h3>${mod.title} — Key Takeaways & Narration Script</h3>
        </div>
        <button class="pill-btn" id="notes-back-video">← Back to Video</button>
      </div>
      <div class="overlay-body notes-body">
        <div class="notes-section">
          <h4>Chapter Highlights</h4>
          <ul>${mod.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
        </div>
        <div class="notes-section">
          <h4>Full Synchronized Transcript (Click any beat to jump)</h4>
          <div class="transcript-list">
            ${mod.cues
              .map(
                (c, i) => `
              <button class="transcript-item" data-cue="${i}">
                <div class="mono accent-text">${c.tag} — ${c.headline}</div>
                <p>${c.spoken}</p>
              </button>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
    elNotesOverlay.querySelector("#notes-back-video").onclick = () => switchMode("video");
    elNotesOverlay.querySelectorAll(".transcript-item").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.cue);
        const t = currentTiming();
        switchMode("video");
        seekTo((t.cues[idx] && t.cues[idx].start) || 0);
        play();
      };
    });
  }

  function switchMode(mode) {
    state.mode = mode;
    if (mode !== "video" && state.playing) {
      pause(true);
    }
    if (mode === "interview") {
      renderInterviewPanel();
    }
    elLabOverlay.classList.toggle("hidden", mode !== "lab");
    elQuizOverlay.classList.toggle("hidden", mode !== "quiz");
    elInterviewOverlay.classList.toggle("hidden", mode !== "interview");
    elNotesOverlay.classList.toggle("hidden", mode !== "notes");
    elEndBanner.classList.add("hidden");

    document.querySelectorAll(".mode-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === mode);
    });
    sound.playSfx("click");
  }

  // -------------------------------------------------------------------------
  // Chapter Sidebar & Score
  // -------------------------------------------------------------------------
  function renderSidebar() {
    elChapterList.innerHTML = modules
      .map((m, i) => {
        const t = timings[m.id];
        const dur = t ? fmtTime(t.duration) : "0:40";
        const done = state.completedModules.has(m.id);
        return `
          <button class="chapter-item ${i === state.modIdx ? "active" : ""} ${done ? "completed" : ""}" data-idx="${i}">
            <div class="chapter-num" style="border-color:${m.accent};color:${m.accent}">${done ? "✓" : String(m.index).padStart(2, "0")}</div>
            <div class="chapter-meta">
              <div class="chapter-top">
                <span class="chapter-ch">${m.chapters}</span>
                <span class="chapter-dur mono">${dur}</span>
              </div>
              <div class="chapter-title">${m.title}</div>
            </div>
          </button>`;
      })
      .join("");

    elChapterList.querySelectorAll(".chapter-item").forEach((btn) => {
      btn.onclick = () => loadModule(Number(btn.dataset.idx), true);
    });

    elProgressSummary.textContent = `${state.completedModules.size} / ${modules.length} Modules`;
    const pct = Math.round((state.completedModules.size / Math.max(1, modules.length)) * 100);
    if (elCoursePct) elCoursePct.textContent = `${pct}%`;
    if (elCourseMeterFill) elCourseMeterFill.style.width = `${pct}%`;

    const totalSec = modules.reduce((acc, m) => acc + ((timings[m.id] && timings[m.id].duration) || 0), 0);
    const totalBeats = modules.reduce((acc, m) => acc + m.cues.length, 0);
    const subEl = $("sidebar-total-dur");
    if (subEl && totalSec > 0) {
      subEl.textContent = `${modules.length} Modules · ${totalBeats} Beats · ${fmtTime(totalSec)}`;
    }
  }

  function updateQuizScore() {
    let total = 0;
    let right = 0;
    modules.forEach((m) => {
      m.quiz.forEach((q, qi) => {
        total++;
        if (state.quizAnswers[`${m.id}-${qi}`] === q.correct) right++;
      });
    });
    elQuizScore.textContent = `Quiz: ${right}/${total}`;
  }

  // -------------------------------------------------------------------------
  // Audio Playback, Timeline Sync & Virtual Clock Fallback
  // -------------------------------------------------------------------------
  function loadModule(index, autoPlay = false) {
    clearTimeout(state.autoAdvanceTimer);
    if (index < 0 || index >= modules.length) return;
    pause(true);

    state.modIdx = index;
    state.cueIdx = 0;
    state.currentTime = 0;
    state.usingVirtualClock = false;

    const mod = currentMod();
    const t = currentTiming();
    state.duration = t.duration || 35;

    document.documentElement.style.setProperty("--accent", mod.accent);
    elModuleTag.textContent = `Module ${mod.index} of ${modules.length} · ${mod.chapters}`;
    elModuleTitle.textContent = mod.title;
    if (elBigPlayTitle) elBigPlayTitle.textContent = `Module ${mod.index}: ${mod.title}`;
    elEndBanner.classList.add("hidden");

    // Load MP3 audio
    sound.audio.src = mod.audioFile;
    sound.audio.playbackRate = sound.playbackRate;
    sound.audio.volume = sound.muted ? 0 : sound.voiceVolume;
    sound.audio.load();

    // Render scene cue 0 + panels
    renderVisualCue(mod, mod.cues[0], 0);
    renderLabPanel(mod);
    renderQuizPanel(mod);
    renderNotesPanel(mod);
    renderCueMarkers(t);
    renderSidebar();
    switchMode("video");
    updateTimelineUI(0);

    sound.playSfx("transition");
    if (autoPlay) {
      play();
    } else {
      elBigPlay.classList.remove("hidden");
    }
  }

  function renderCueMarkers(t) {
    if (!t || !t.cues || !t.duration) {
      elCueMarkers.innerHTML = "";
      return;
    }
    elCueMarkers.innerHTML = t.cues
      .slice(1)
      .map((c) => `<div class="cue-marker" style="left:${(c.start / t.duration) * 100}%"></div>`)
      .join("");
  }

  function play() {
    clearTimeout(state.autoAdvanceTimer);
    if (state.mode !== "video") switchMode("video");
    elEndBanner.classList.add("hidden");
    elBigPlay.classList.add("hidden");
    sound.ensureContext();

    if (state.currentTime >= state.duration - 0.15) {
      seekTo(0);
    }

    state.playing = true;
    updatePlayButton();

    if (!state.usingVirtualClock) {
      const p = sound.audio.play();
      if (p && p.catch) {
        p.catch(() => {
          // Fallback to virtual synced clock if MP3 is missing or blocked
          startVirtualClock();
        });
      }
    } else {
      startVirtualClock();
    }
  }

  function pause(silent = false) {
    clearTimeout(state.autoAdvanceTimer);
    state.playing = false;
    sound.audio.pause();
    if (state.virtualRaf) cancelAnimationFrame(state.virtualRaf);
    updatePlayButton();
    if (!silent) sound.playSfx("click");
  }

  function startVirtualClock() {
    state.usingVirtualClock = true;
    state.lastFrameTs = performance.now();
    const tick = (now) => {
      if (!state.playing) return;
      const dt = ((now - state.lastFrameTs) / 1000) * sound.playbackRate;
      state.lastFrameTs = now;
      state.currentTime = Math.min(state.duration, state.currentTime + dt);
      onTimeUpdate(state.currentTime);
      if (state.currentTime >= state.duration) {
        onModuleEnded();
        return;
      }
      state.virtualRaf = requestAnimationFrame(tick);
    };
    state.virtualRaf = requestAnimationFrame(tick);
  }

  function seekTo(sec) {
    const clamped = Math.max(0, Math.min(state.duration, sec));
    state.currentTime = clamped;
    if (!state.usingVirtualClock && isFinite(sound.audio.duration)) {
      sound.audio.currentTime = Math.min(sound.audio.duration - 0.05, clamped);
    }
    onTimeUpdate(clamped);
  }

  function updatePlayButton() {
    elPlayBtn.textContent = state.playing ? "⏸" : "▶";
    elPlayBtn.title = state.playing ? "Pause (Space)" : "Play (Space)";
  }

  function onTimeUpdate(nowSec) {
    state.currentTime = nowSec;
    updateTimelineUI(nowSec);

    const mod = currentMod();
    const t = currentTiming();

    // Update active visual cue when crossing boundary
    let foundCue = 0;
    for (let i = 0; i < t.cues.length; i++) {
      if (nowSec >= t.cues[i].start - 0.05) foundCue = i;
    }
    if (foundCue !== state.cueIdx && mod.cues[foundCue]) {
      state.cueIdx = foundCue;
      renderVisualCue(mod, mod.cues[foundCue], foundCue);
      sound.playSfx("cue");
    }

    // Smoothly fill active beat progress indicator
    const beatRange = t.cues[state.cueIdx];
    const activeFill = document.getElementById("active-cue-fill");
    if (beatRange && activeFill && beatRange.end > beatRange.start) {
      const beatPct = Math.max(0, Math.min(100, ((nowSec - beatRange.start) / (beatRange.end - beatRange.start)) * 100));
      activeFill.style.width = `${beatPct}%`;
    }

    // Update exact synchronized subtitle
    if (state.captionsOn && t.subtitles) {
      const sub = t.subtitles.find((s) => nowSec >= s.start - 0.08 && nowSec <= s.end + 0.35);
      if (sub) {
        elSubtitleText.textContent = sub.text;
        elSubtitleBar.classList.remove("empty");
      } else {
        elSubtitleBar.classList.add("empty");
      }
    }
  }

  function updateTimelineUI(nowSec) {
    const pct = state.duration > 0 ? Math.min(100, (nowSec / state.duration) * 100) : 0;
    elProgressFill.style.width = `${pct}%`;
    elTimeLabel.textContent = `${fmtTime(nowSec)} / ${fmtTime(state.duration)}`;
  }

  function onModuleEnded() {
    state.playing = false;
    updatePlayButton();
    const mod = currentMod();
    state.completedModules.add(mod.id);
    saveProgress();
    renderSidebar();
    sound.playSfx("complete");

    const hasNext = state.modIdx < modules.length - 1;
    elEndBanner.innerHTML = `
      <div class="end-banner-inner">
        <div class="cue-tag">Module ${mod.index} Complete</div>
        <h3>Ready to Practice ${mod.shortTitle}?</h3>
        <div class="lab-btn-row" style="justify-content:center;margin-top:12px">
          <button class="pill-btn accent" id="end-open-lab">⚡ Launch Interactive Lab</button>
          <button class="pill-btn" id="end-open-quiz">📝 Take 2-Question Quiz</button>
          ${hasNext ? `<button class="pill-btn" id="end-next-mod">Next Module →</button>` : ""}
          <button class="pill-btn" id="end-replay">↺ Replay</button>
        </div>
        ${hasNext && state.autoAdvance ? `<div class="end-countdown" id="end-cd">Auto-advancing to Module ${mod.index + 1} in 8s (click any action to stay)...</div>` : ""}
      </div>
    `;
    elEndBanner.classList.remove("hidden");

    $("end-open-lab").onclick = () => { clearTimeout(state.autoAdvanceTimer); switchMode("lab"); };
    $("end-open-quiz").onclick = () => { clearTimeout(state.autoAdvanceTimer); switchMode("quiz"); };
    $("end-replay").onclick = () => { clearTimeout(state.autoAdvanceTimer); seekTo(0); play(); };
    if (hasNext) {
      $("end-next-mod").onclick = () => loadModule(state.modIdx + 1, true);
      if (state.autoAdvance) {
        let secs = 8;
        const step = () => {
          secs--;
          const cd = $("end-cd");
          if (!cd || elEndBanner.classList.contains("hidden")) return;
          if (secs <= 0) {
            loadModule(state.modIdx + 1, true);
          } else {
            cd.textContent = `Auto-advancing to Module ${mod.index + 1} in ${secs}s (click any action to stay)...`;
            state.autoAdvanceTimer = setTimeout(step, 1000);
          }
        };
        state.autoAdvanceTimer = setTimeout(step, 1000);
      }
    }
  }

  // Audio Element Event Wiring
  sound.audio.addEventListener("loadedmetadata", () => {
    if (isFinite(sound.audio.duration) && sound.audio.duration > 1) {
      state.duration = sound.audio.duration;
      updateTimelineUI(state.currentTime);
    }
  });
  sound.audio.addEventListener("timeupdate", () => {
    if (!state.usingVirtualClock) onTimeUpdate(sound.audio.currentTime);
  });
  sound.audio.addEventListener("ended", () => {
    if (!state.usingVirtualClock) onModuleEnded();
  });
  sound.audio.addEventListener("error", () => {
    state.usingVirtualClock = true;
  });

  // Live Studio Audio Waveform Visualizer (Canvas)
  function drawWaveform() {
    const ctx = elWaveCanvas.getContext("2d");
    const w = elWaveCanvas.width;
    const h = elWaveCanvas.height;
    ctx.clearRect(0, 0, w, h);

    const bars = 26;
    const gap = 3;
    const barW = (w - gap * (bars - 1)) / bars;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#38bdf8";

    if (state.playing) state.waveformPhase += 0.16;

    for (let i = 0; i < bars; i++) {
      const env = Math.sin((i / (bars - 1)) * Math.PI);
      const amp = state.playing
        ? (0.22 + 0.78 * Math.abs(Math.sin(state.waveformPhase + i * 0.55) * Math.cos(state.waveformPhase * 0.43 + i * 0.2))) * env
        : 0.1 * env;
      const bh = Math.max(3, amp * h);
      ctx.fillStyle = accent;
      ctx.globalAlpha = state.playing ? 0.85 : 0.25;
      ctx.beginPath();
      ctx.roundRect(i * (barW + gap), (h - bh) / 2, barW, bh, 2);
      ctx.fill();
    }
    requestAnimationFrame(drawWaveform);
  }

  // -------------------------------------------------------------------------
  // Controls & Keyboard Shortcuts
  // -------------------------------------------------------------------------
  function stepBeat(delta) {
    const t = currentTiming();
    if (!t || !t.cues || !t.cues.length) return;
    const targetIdx = Math.max(0, Math.min(t.cues.length - 1, state.cueIdx + delta));
    seekTo(t.cues[targetIdx].start + 0.05);
    sound.playSfx("cue");
    showToast(`Beat ${targetIdx + 1} / ${t.cues.length}`);
  }

  function initAmbientCanvas() {
    if (!elAmbientCanvas) return;
    const ctx = elAmbientCanvas.getContext("2d");
    const particles = Array.from({ length: 26 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045,
      r: 1.2 + Math.random() * 1.8
    }));
    function frame() {
      const w = (elAmbientCanvas.width = elAmbientCanvas.clientWidth || 800);
      const h = (elAmbientCanvas.height = elAmbientCanvas.clientHeight || 450);
      ctx.clearRect(0, 0, w, h);
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#38bdf8";
      const speedMul = state.playing ? 1.5 : 0.45;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx * speedMul + 1) % 1;
        p.y = (p.y + p.vy * speedMul + 1) % 1;
        const px = p.x * w;
        const py = p.y * h;
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = px - q.x * w;
          const dy = py - q.y * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = accent;
            ctx.globalAlpha = (1 - dist / 130) * 0.09;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(q.x * w, q.y * h);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function wireControls() {
    elPlayBtn.onclick = () => {
      if (state.playing) { pause(); triggerHud("⏸"); }
      else { play(); triggerHud("▶"); }
    };
    elBigPlay.onclick = () => { play(); triggerHud("▶"); };

    // Click empty stage area to toggle play/pause
    elSceneContent.addEventListener("click", (e) => {
      if (e.target.closest("button, a, pre, input, select, .cue-dot")) return;
      if (state.mode !== "video") return;
      if (state.playing) { pause(); triggerHud("⏸"); }
      else { play(); triggerHud("▶"); }
    });

    $("btn-prev").onclick = () => loadModule(Math.max(0, state.modIdx - 1), true);
    $("btn-next").onclick = () => loadModule(Math.min(modules.length - 1, state.modIdx + 1), true);
    $("btn-prev-beat").onclick = () => stepBeat(-1);
    $("btn-next-beat").onclick = () => stepBeat(1);
    $("btn-back10").onclick = () => { seekTo(state.currentTime - 10); sound.playSfx("click"); triggerHud("↺10"); };
    $("btn-fwd10").onclick = () => { seekTo(state.currentTime + 10); sound.playSfx("click"); triggerHud("10↻"); };

    // Timeline seek + hover beat preview tooltip
    elProgressBar.onclick = (e) => {
      const rect = elProgressBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      seekTo(ratio * state.duration);
      sound.playSfx("click");
    };
    elProgressBar.addEventListener("mousemove", (e) => {
      const rect = elProgressBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const hoverSec = ratio * state.duration;
      if (elProgressHoverFill) elProgressHoverFill.style.width = `${ratio * 100}%`;
      if (elTimelineTooltip) {
        const mod = currentMod();
        const t = currentTiming();
        let hoverCue = 0;
        for (let i = 0; i < t.cues.length; i++) {
          if (hoverSec >= t.cues[i].start) hoverCue = i;
        }
        elTtTime.textContent = fmtTime(hoverSec);
        elTtTitle.textContent = (mod.cues[hoverCue] && mod.cues[hoverCue].headline) || mod.title;
        elTimelineTooltip.style.left = `${Math.max(10, Math.min(90, ratio * 100))}%`;
        elTimelineTooltip.classList.remove("hidden");
      }
    });
    elProgressBar.addEventListener("mouseleave", () => {
      if (elProgressHoverFill) elProgressHoverFill.style.width = "0%";
      if (elTimelineTooltip) elTimelineTooltip.classList.add("hidden");
    });

    // Audio mixer popover
    $("btn-mixer").onclick = (e) => {
      e.stopPropagation();
      elMixerPopover.classList.toggle("hidden");
      e.currentTarget.classList.toggle("active", !elMixerPopover.classList.contains("hidden"));
      sound.playSfx("click");
    };
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".mixer-anchor") && !elMixerPopover.classList.contains("hidden")) {
        elMixerPopover.classList.add("hidden");
        $("btn-mixer").classList.remove("active");
      }
    });

    $("speed-select").onchange = (e) => {
      const r = Number(e.target.value);
      sound.setPlaybackRate(r);
      sound.playSfx("click");
      showToast(`Playback speed: ${r}×`);
    };

    $("btn-captions").onclick = (e) => {
      state.captionsOn = !state.captionsOn;
      e.currentTarget.classList.toggle("active", state.captionsOn);
      elSubtitleBar.classList.toggle("hidden", !state.captionsOn);
      sound.playSfx("click");
      showToast(state.captionsOn ? "Captions ON" : "Captions OFF");
    };

    $("btn-ambient").onclick = (e) => {
      const next = !sound.ambientEnabled;
      sound.toggleAmbient(next);
      e.currentTarget.classList.toggle("active", next);
      e.currentTarget.textContent = next ? "🎵 Ambient Pad: ON" : "🎵 Ambient Pad: OFF";
      sound.playSfx("click");
      showToast(next ? "Ambient studio pad ON" : "Ambient studio pad OFF");
    };

    $("btn-mute").onclick = (e) => {
      sound.setMuted(!sound.muted);
      e.currentTarget.textContent = sound.muted ? "🔇" : "🔊";
      showToast(sound.muted ? "Audio muted" : "Audio unmuted");
    };

    $("voice-vol").oninput = (e) => sound.setVoiceVolume(Number(e.target.value));
    $("sfx-vol").oninput = (e) => sound.setSfxVolume(Number(e.target.value));

    $("btn-theater").onclick = (e) => {
      const on = elWorkspace.classList.toggle("theater");
      e.currentTarget.classList.toggle("active", on);
      sound.playSfx("click");
      showToast(on ? "Theater mode ON" : "Theater mode OFF");
    };

    $("quiz-score-badge").onclick = () => switchMode(state.mode === "quiz" ? "video" : "quiz");

    const toggleShortcuts = () => {
      elShortcutsModal.classList.toggle("hidden");
      sound.playSfx("click");
    };
    $("btn-shortcuts").onclick = toggleShortcuts;
    $("close-shortcuts").onclick = toggleShortcuts;
    elShortcutsModal.onclick = (e) => {
      if (e.target === elShortcutsModal) toggleShortcuts();
    };

    $("btn-fullscreen").onclick = () => {
      if (!document.fullscreenElement) {
        elStage.requestFullscreen && elStage.requestFullscreen();
      } else {
        document.exitFullscreen && document.exitFullscreen();
      }
    };

    document.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.onclick = () => switchMode(btn.dataset.mode);
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      if (e.key === "Escape" && !elShortcutsModal.classList.contains("hidden")) {
        elShortcutsModal.classList.add("hidden");
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        if (state.playing) { pause(); triggerHud("⏸"); }
        else { play(); triggerHud("▶"); }
      }
      else if (e.code === "ArrowRight") { seekTo(state.currentTime + 5); }
      else if (e.code === "ArrowLeft") { seekTo(state.currentTime - 5); }
      else if (e.key === "[") { stepBeat(-1); }
      else if (e.key === "]") { stepBeat(1); }
      else if (e.key === "?") { toggleShortcuts(); }
      else if (e.key.toLowerCase() === "t") { $("btn-theater").click(); }
      else if (e.key.toLowerCase() === "c") { $("btn-captions").click(); }
      else if (e.key.toLowerCase() === "l") { switchMode(state.mode === "lab" ? "video" : "lab"); }
      else if (e.key.toLowerCase() === "q") { switchMode(state.mode === "quiz" ? "video" : "quiz"); }
      else if (e.key.toLowerCase() === "i") { switchMode(state.mode === "interview" ? "video" : "interview"); }
      else if (e.key.toLowerCase() === "n") { switchMode(state.mode === "notes" ? "video" : "notes"); }
      else if (e.key.toLowerCase() === "m") { $("btn-mute").click(); }
      else if (e.key.toLowerCase() === "f") { $("btn-fullscreen").click(); }
    });
  }

  // Boot
  wireControls();
  updateQuizScore();
  loadModule(0, false);
  drawWaveform();
  initAmbientCanvas();
})();
