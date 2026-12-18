#!/usr/bin/env python3
"""
Generate neural TTS MP3 narration files and millisecond-accurate cue/subtitle
timings for all interactive video modules using edge-tts.

Usage:
  uv run --with edge-tts python3 scripts/generate_audio.py
"""

import asyncio
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "audio"
TIMINGS_FILE = ROOT / "data" / "timings.js"
VOICE = "en-US-BrianMultilingualNeural"
RATE = "+0%"


def load_modules_from_js():
    js_code = (
        "global.window = {};"
        f"require({json.dumps(str(ROOT / 'data' / 'modules.js'))});"
        "console.log(JSON.stringify(window.COURSE_MODULES.map(m => ({"
        "  id: m.id,"
        "  cues: m.cues.map(c => ({ id: c.id, spoken: c.spoken }))"
        "}))));"
    )
    out = subprocess.check_output(["node", "-e", js_code], text=True)
    return json.loads(out)


def norm(s: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-zA-Z0-9\s]", "", s)).strip().lower()


async def synthesize_module(mod: dict, retries: int = 3) -> dict:
    mod_id = mod["id"]
    cues = mod["cues"]
    full_text = "\n\n".join(c["spoken"].strip() for c in cues)
    out_mp3 = AUDIO_DIR / f"{mod_id}.mp3"

    last_err = None
    for attempt in range(1, retries + 1):
        try:
            communicate = edge_tts.Communicate(
                full_text,
                voice=VOICE,
                rate=RATE,
                boundary="SentenceBoundary",
            )
            audio_chunks = []
            sentences = []
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio_chunks.append(chunk["data"])
                elif chunk["type"] == "SentenceBoundary":
                    start_s = round(chunk["offset"] / 1e7, 3)
                    dur_s = round(chunk["duration"] / 1e7, 3)
                    sentences.append(
                        {
                            "start": start_s,
                            "end": round(start_s + dur_s, 3),
                            "text": chunk["text"].strip(),
                        }
                    )

            if not audio_chunks:
                raise RuntimeError("No audio bytes received")

            out_mp3.write_bytes(b"".join(audio_chunks))

            # Align sentence boundaries to cues cleanly
            total_dur = sentences[-1]["end"] + 0.35 if sentences else 30.0
            cue_ranges = align_cues(cues, sentences, total_dur)

            print(
                f"✓ {mod_id}: {out_mp3.stat().st_size // 1024} KB, "
                f"{total_dur:.1f}s, {len(sentences)} sentences, {len(cue_ranges)} cues"
            )
            return {
                "duration": round(total_dur, 3),
                "cues": cue_ranges,
                "subtitles": sentences,
            }
        except Exception as exc:
            last_err = exc
            print(f"  retry {attempt}/{retries} for {mod_id}: {exc}", file=sys.stderr)
            await asyncio.sleep(1.5 * attempt)

    raise RuntimeError(f"Failed synthesizing {mod_id}: {last_err}")


def align_cues(cues: list, sentences: list, total_dur: float) -> list:
    if not sentences:
        step = total_dur / max(1, len(cues))
        return [
            {
                "id": c["id"],
                "start": round(i * step, 3),
                "end": round((i + 1) * step, 3),
            }
            for i, c in enumerate(cues)
        ]

    # Match each cue's normalized text prefix against the sequence of sentences
    cue_ranges = []
    s_idx = 0
    for c_i, cue in enumerate(cues):
        target = norm(cue["spoken"])
        start_t = sentences[min(s_idx, len(sentences) - 1)]["start"] if c_i > 0 else 0.0
        accum = ""
        end_t = start_t
        while s_idx < len(sentences):
            s_norm = norm(sentences[s_idx]["text"])
            next_accum = (accum + " " + s_norm).strip()
            end_t = sentences[s_idx]["end"]
            s_idx += 1
            accum = next_accum
            # Stop once we've covered at least ~92% of the cue's normalized length
            # (or matched the end of the cue text)
            if len(accum) >= len(target) * 0.92:
                break
        cue_ranges.append(
            {
                "id": cue["id"],
                "start": round(start_t, 3),
                "end": round(end_t, 3),
            }
        )

    # Ensure seamless coverage from 0.0 to total_dur
    if cue_ranges:
        cue_ranges[0]["start"] = 0.0
        for i in range(len(cue_ranges) - 1):
            cue_ranges[i]["end"] = cue_ranges[i + 1]["start"]
        cue_ranges[-1]["end"] = round(total_dur, 3)

    return cue_ranges


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    modules = load_modules_from_js()
    timings = {}
    for mod in modules:
        timings[mod["id"]] = await synthesize_module(mod)

    banner = (
        "// Auto-generated by scripts/generate_audio.py — exact edge-tts timings.\n"
        f"window.COURSE_TIMINGS = {json.dumps(timings, indent=2)};\n"
    )
    TIMINGS_FILE.write_text(banner, encoding="utf-8")
    print(f"\nWrote timings to {TIMINGS_FILE}")


if __name__ == "__main__":
    asyncio.run(main())
