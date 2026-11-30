#!/usr/bin/env python3
"""Encode showreel masters into web renditions and write the showreel manifest.

Reads every master in media/showreel/ (sorted by filename), writes renditions
to public/showreel/<id>/ and the ordered manifest to src/data/showreel.json.
A master is re-encoded only when its content or its sidecar settings change;
media/showreel/.stamps/<id> records the fingerprint of the last encode.

Usage: tools/encode-showreel.py [--force]
"""

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MASTERS = ROOT / "media" / "showreel"
OUT = ROOT / "public" / "showreel"
MANIFEST = ROOT / "src" / "data" / "showreel.json"
STAMPS = MASTERS / ".stamps"

VIDEO_EXT = {".mp4", ".mov", ".webm", ".mkv", ".m4v", ".gif"}
IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp"}
WIDTHS = [640, 1280, 1920]
POSTER_WIDTH = 640
DEFAULT_HOLD = 8
DEFAULT_FOCUS = "50% 50%"

# Bump when encoder settings change so every master is re-encoded.
ENCODER_VERSION = 1


def run(cmd):
    result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if result.returncode != 0:
        sys.stderr.write(result.stderr)
        raise SystemExit(f"command failed: {' '.join(cmd)}")
    return result.stdout


def probe(path):
    data = json.loads(run([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height:format=duration",
        "-of", "json", str(path),
    ]))
    stream = data["streams"][0]
    duration = data.get("format", {}).get("duration")
    return int(stream["width"]), int(stream["height"]), float(duration) if duration else None


def default_title(stem):
    return re.sub(r"^\d+[-_ ]*", "", stem).replace("-", " ").replace("_", " ").title()


def load_sidecar(master):
    sidecar = master.with_suffix(".json")
    if not sidecar.exists():
        return {}
    with sidecar.open() as f:
        return json.load(f)


def fingerprint(master, sidecar):
    h = hashlib.sha256()
    with master.open("rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    h.update(json.dumps(sidecar, sort_keys=True).encode())
    h.update(str(ENCODER_VERSION).encode())
    return h.hexdigest()


def rendition_widths(source_width):
    widths = [w for w in WIDTHS if w <= source_width]
    return widths or [source_width]


def encode_video(master, out_dir, widths, poster_at):
    for w in widths:
        scale = f"scale={w}:-2"
        run(["ffmpeg", "-y", "-v", "error", "-i", str(master), "-an", "-vf", scale,
             "-c:v", "libvpx-vp9", "-crf", "34", "-b:v", "0", "-row-mt", "1",
             "-deadline", "good", "-cpu-used", "2", "-pix_fmt", "yuv420p",
             str(out_dir / f"{w}.webm")])
        run(["ffmpeg", "-y", "-v", "error", "-i", str(master), "-an", "-vf", scale,
             "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p",
             "-movflags", "+faststart", str(out_dir / f"{w}.mp4")])
    run(["ffmpeg", "-y", "-v", "error", "-ss", str(poster_at), "-i", str(master),
         "-frames:v", "1", "-vf", f"scale={min(POSTER_WIDTH, widths[-1])}:-2",
         "-q:v", "4", str(out_dir / "poster.jpg")])


def encode_image(master, out_dir, widths):
    for w in widths:
        run(["ffmpeg", "-y", "-v", "error", "-i", str(master), "-vf", f"scale={w}:-2",
             "-c:v", "libwebp", "-quality", "80", str(out_dir / f"{w}.webp")])
    run(["ffmpeg", "-y", "-v", "error", "-i", str(master),
         "-vf", f"scale={min(POSTER_WIDTH, widths[-1])}:-2",
         "-q:v", "4", str(out_dir / "poster.jpg")])


def build_entry(master, sidecar, kind, width, height, duration):
    item_id = master.stem
    base = f"/showreel/{item_id}"
    widths = rendition_widths(width)
    if kind == "video":
        sources = [{"width": w, "webm": f"{base}/{w}.webm", "mp4": f"{base}/{w}.mp4"} for w in widths]
    else:
        sources = [{"width": w, "webp": f"{base}/{w}.webp"} for w in widths]
    entry = {
        "id": item_id,
        "type": kind,
        "title": sidecar.get("title", default_title(item_id)),
        "hold": sidecar.get("hold", DEFAULT_HOLD),
        "focus": sidecar.get("focus", DEFAULT_FOCUS),
        "width": width,
        "height": height,
        "poster": f"{base}/poster.jpg",
        "sources": sources,
    }
    if duration is not None and kind == "video":
        entry["duration"] = round(duration, 3)
    for key in ("link", "linkText"):
        if key in sidecar:
            entry[key] = sidecar[key]
    return entry


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--force", action="store_true", help="re-encode every master")
    args = parser.parse_args()

    masters = sorted(p for p in MASTERS.iterdir()
                     if p.suffix.lower() in VIDEO_EXT | IMAGE_EXT) if MASTERS.exists() else []
    OUT.mkdir(parents=True, exist_ok=True)
    STAMPS.mkdir(parents=True, exist_ok=True)

    entries = []
    for master in masters:
        sidecar = load_sidecar(master)
        kind = "video" if master.suffix.lower() in VIDEO_EXT else "image"
        width, height, duration = probe(master)
        out_dir = OUT / master.stem
        stamp = STAMPS / master.stem
        digest = fingerprint(master, sidecar)

        if args.force or not stamp.exists() or stamp.read_text().strip() != digest:
            print(f"encoding {master.name} ({kind}, {width}x{height})", flush=True)
            if out_dir.exists():
                shutil.rmtree(out_dir)
            out_dir.mkdir(parents=True)
            widths = rendition_widths(width)
            if kind == "video":
                encode_video(master, out_dir, widths, sidecar.get("posterAt", 0))
            else:
                encode_image(master, out_dir, widths)
            stamp.write_text(digest + "\n")
        else:
            print(f"up to date {master.name}")

        entries.append(build_entry(master, sidecar, kind, width, height, duration))

    keep = {m.stem for m in masters}
    for stale in OUT.iterdir():
        if stale.is_dir() and stale.name not in keep:
            print(f"removing {stale.name}")
            shutil.rmtree(stale)
    for stale in STAMPS.iterdir():
        if stale.name not in keep:
            stale.unlink()

    MANIFEST.write_text(json.dumps(entries, indent="\t") + "\n")
    print(f"wrote {MANIFEST.relative_to(ROOT)} ({len(entries)} items)")


if __name__ == "__main__":
    main()
