#!/usr/bin/env python3
"""
Generate neural TTS MP3 narration files and millisecond-accurate cue/subtitle
timings for all interactive video modules using edge-tts.

Synthesizes each visual beat (cue) independently, computes exact MPEG frame
durations, concatenates raw CBR MP3 frames seamlessly, and offsets every
SentenceBoundary subtitle to exact millisecond sync.

Usage:
  uv run --with edge-tts python3 interactive-video/scripts/generate_audio.py
"""

import asyncio
import json
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "audio"
TIMINGS_FILE = ROOT / "data" / "timings.js"
VOICE = "en-US-BrianMultilingualNeural"
RATE = "+0%"

# MPEG Layer III bitrate & sample-rate tables for exact MP3 frame duration parsing
BITRATES_V1_L3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
BITRATES_V2_L3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
SAMPLERATES = {
    3: [44100, 48000, 32000],  # MPEG 1
    2: [22050, 24000, 16000],  # MPEG 2
    0: [11025, 12000, 8000],   # MPEG 2.5
}


def mp3_duration_seconds(data: bytes) -> float:
    """Compute exact duration of raw MP3 frame stream in seconds."""
    i = 0
    n = len(data)
    # Skip optional ID3v2 tag
    if n >= 10 and data[:3] == b"ID3":
        tag_size = (
            ((data[6] & 0x7F) << 21)
            | ((data[7] & 0x7F) << 14)
            | ((data[8] & 0x7F) << 7)
            | (data[9] & 0x7F)
        )
        i = 10 + tag_size

    total_sec = 0.0
    while i + 4 <= n:
        b0, b1, b2 = data[i], data[i + 1], data[i + 2]
        if b0 != 0xFF or (b1 & 0xE0) != 0xE0:
            i += 1
            continue
        ver = (b1 >> 3) & 0x03
        layer = (b1 >> 1) & 0x03
        br_idx = (b2 >> 4) & 0x0F
        sr_idx = (b2 >> 2) & 0x03
        pad = (b2 >> 1) & 0x01
        if ver == 1 or layer != 1 or br_idx in (0, 15) or sr_idx == 3:
            i += 1
            continue
        sr = SAMPLERATES[ver][sr_idx]
        if ver == 3:  # MPEG 1 Layer III
            br = BITRATES_V1_L3[br_idx] * 1000
            samples = 1152
            frame_len = (144 * br) // sr + pad
        else:  # MPEG 2 / 2.5 Layer III
            br = BITRATES_V2_L3[br_idx] * 1000
            samples = 576
            frame_len = (72 * br) // sr + pad
        if frame_len <= 0 or i + frame_len > n:
            break
        total_sec += samples / sr
        i += frame_len
    return total_sec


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


async def synthesize_cue(
    cue: dict, sem: asyncio.Semaphore, retries: int = 4
) -> tuple[bytes, list, float]:
    text = cue["spoken"].strip()
    last_err = None
    for attempt in range(1, retries + 1):
        try:
            async with sem:
                communicate = edge_tts.Communicate(
                    text,
                    voice=VOICE,
                    rate=RATE,
                    boundary="SentenceBoundary",
                )
                audio_chunks = []
                sentences = []

                async def _stream():
                    async for chunk in communicate.stream():
                        if chunk["type"] == "audio":
                            audio_chunks.append(chunk["data"])
                        elif chunk["type"] == "SentenceBoundary":
                            start_s = chunk["offset"] / 1e7
                            dur_s = chunk["duration"] / 1e7
                            sentences.append(
                                {
                                    "start": start_s,
                                    "end": start_s + dur_s,
                                    "text": chunk["text"].strip(),
                                }
                            )

                await asyncio.wait_for(_stream(), timeout=35.0)

            raw_mp3 = b"".join(audio_chunks)
            if not raw_mp3:
                raise RuntimeError("No audio bytes received")

            dur = mp3_duration_seconds(raw_mp3)
            if dur <= 0.1 and sentences:
                dur = sentences[-1]["end"] + 0.25
            return raw_mp3, sentences, dur
        except Exception as exc:
            last_err = exc
            print(
                f"  retry {attempt}/{retries} for {cue['id']}: {exc}",
                file=sys.stderr,
                flush=True,
            )
            await asyncio.sleep(1.2 * attempt)

    raise RuntimeError(f"Failed synthesizing cue {cue['id']}: {last_err}")


async def synthesize_module(mod: dict, sem: asyncio.Semaphore) -> dict:
    mod_id = mod["id"]
    cues = mod["cues"]
    out_mp3 = AUDIO_DIR / f"{mod_id}.mp3"

    cue_results = await asyncio.gather(*(synthesize_cue(c, sem) for c in cues))

    combined_mp3 = bytearray()
    cue_ranges = []
    all_subtitles = []
    cursor = 0.0

    for cue, (raw_mp3, sentences, dur) in zip(cues, cue_results):
        start_t = cursor
        combined_mp3.extend(raw_mp3)
        end_t = start_t + dur

        cue_ranges.append(
            {
                "id": cue["id"],
                "start": round(start_t, 3),
                "end": round(end_t, 3),
            }
        )

        if sentences:
            for s in sentences:
                all_subtitles.append(
                    {
                        "start": round(start_t + s["start"], 3),
                        "end": round(min(end_t, start_t + s["end"]), 3),
                        "text": s["text"],
                    }
                )
        else:
            all_subtitles.append(
                {
                    "start": round(start_t, 3),
                    "end": round(end_t, 3),
                    "text": cue["spoken"].strip(),
                }
            )

        cursor = end_t

    out_mp3.write_bytes(bytes(combined_mp3))
    total_dur = mp3_duration_seconds(bytes(combined_mp3))
    if cue_ranges:
        cue_ranges[0]["start"] = 0.0
        cue_ranges[-1]["end"] = round(total_dur, 3)

    print(
        f"✓ {mod_id}: {out_mp3.stat().st_size // 1024} KB, "
        f"{total_dur:.1f}s, {len(all_subtitles)} sentences, {len(cue_ranges)} cues",
        flush=True,
    )
    return {
        "duration": round(total_dur, 3),
        "cues": cue_ranges,
        "subtitles": all_subtitles,
    }


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    modules = load_modules_from_js()
    sem = asyncio.Semaphore(6)
    timings = {}
    for mod in modules:
        timings[mod["id"]] = await synthesize_module(mod, sem)

    banner = (
        "// Auto-generated by scripts/generate_audio.py — exact per-cue edge-tts timings.\n"
        f"window.COURSE_TIMINGS = {json.dumps(timings, indent=2)};\n"
    )
    TIMINGS_FILE.write_text(banner, encoding="utf-8")
    print(f"\nWrote timings to {TIMINGS_FILE}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
