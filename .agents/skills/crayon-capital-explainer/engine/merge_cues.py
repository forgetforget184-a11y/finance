#!/usr/bin/env python3
"""Merge chunked cues_*.json and offscreen_*.json from matrix workers."""
import argparse
import glob
import json
import os


def cue_key(item):
    if isinstance(item, (list, tuple)) and item:
        return (round(float(item[0]), 3), str(item[1]) if len(item) > 1 else "")
    if isinstance(item, dict):
        return (round(float(item.get("t", 0)), 3), str(item.get("type", item.get("sfx", item.get("name", "")))))
    return (0.0, str(item))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", required=True, help="Directory containing chunk JSONs")
    args = ap.parse_args()

    cues_files = sorted(glob.glob(os.path.join(args.dir, "cues_*_*.json")))
    merged_cues = []
    seen_cues = set()
    for path in cues_files:
        with open(path, encoding="utf-8") as fh:
            for item in json.load(fh):
                k = cue_key(item)
                if k not in seen_cues:
                    seen_cues.add(k)
                    merged_cues.append(item)
    merged_cues.sort(key=lambda x: cue_key(x)[0])
    with open(os.path.join(args.dir, "cues.json"), "w", encoding="utf-8") as fh:
        json.dump(merged_cues, fh)

    warn_files = sorted(glob.glob(os.path.join(args.dir, "offscreen_*_*.json")))
    merged_warns = []
    seen_warns = set()
    for path in warn_files:
        with open(path, encoding="utf-8") as fh:
            for item in json.load(fh):
                k = (round(float(item.get("t", 0)), 3), str(item.get("text", "")))
                if k not in seen_warns:
                    seen_warns.add(k)
                    merged_warns.append(item)
    merged_warns.sort(key=lambda x: float(x.get("t", 0)))
    with open(os.path.join(args.dir, "offscreen_text.json"), "w", encoding="utf-8") as fh:
        json.dump(merged_warns, fh, indent=1)

    print(f"Merged {len(cues_files)} cue files -> {len(merged_cues)} SFX cues, {len(merged_warns)} offscreen warnings")


if __name__ == "__main__":
    main()
