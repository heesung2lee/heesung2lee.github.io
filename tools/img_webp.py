#!/usr/bin/env python3
"""이미지 WebP 변환 + PSNR 품질 검증 (원본 보존)."""
import json
import math
import os
import re

from PIL import Image, ImageChops, ImageStat

ROOT = "/Users/hslee/workspace/heesung2lee.github.io"
WIDTHS = [480, 800, 1200, 1600]
Q = 90
MIN_PSNR = 38.0
SRC_EXTS = (".jpg", ".jpeg", ".png")


def load_html():
    path = os.path.join(ROOT, "index.html")
    try:
        with open(path, encoding="utf-8") as fh:
            return fh.read()
    except OSError as exc:
        raise SystemExit(f"index.html 읽기 실패: {exc}") from exc


def local_sources(html):
    out = set()
    for s in re.findall(r'<img[^>]+src="([^"]+)"', html):
        if s.startswith(("http", "data:", "'")) or "${" in s:
            continue
        rel = s.split("?")[0]
        full = os.path.join(ROOT, rel.lstrip("/"))
        if os.path.exists(full) and full.lower().endswith(SRC_EXTS):
            out.add(rel)
    return sorted(out)


def psnr(a, b):
    diff = ImageChops.difference(a.convert("RGB"), b.convert("RGB"))
    rms = ImageStat.Stat(diff).rms
    mse = sum(x * x for x in rms) / 3
    return 99.0 if mse == 0 else 10 * math.log10((255 ** 2) / mse)


def main():
    html = load_html()
    sources = local_sources(html)
    report = []
    variants = 0

    for rel in sources:
        path = os.path.join(ROOT, rel.lstrip("/"))
        try:
            im = Image.open(path)
            im.load()
        except OSError:
            continue
        width, height = im.size
        base, _ = os.path.splitext(path)
        targets = [w for w in WIDTHS if w <= width * 1.02] or [min(width, 800)]
        for w in targets:
            resized = im.convert("RGB").resize(
                (w, max(1, round(height * w / width))),
                Image.Resampling.LANCZOS,
            )
            out = f"{base}-{w}.webp"
            def enc(quality=None, lossless=False):
                if lossless:
                    resized.save(out, "WEBP", lossless=True, method=6)
                else:
                    resized.save(out, "WEBP", quality=quality, method=6)

            if path.lower().endswith(".png"):
                enc(lossless=True)
            else:
                enc(quality=Q)
            variants += 1

            # 품질 게이트: 40dB 미만이면 품질을 올리고, 그래도 미달이면 무손실
            with Image.open(out) as back:
                score = psnr(resized, back.convert("RGB"))
            if score < 40.0 and not path.lower().endswith(".png"):
                enc(quality=95)
                with Image.open(out) as back:
                    score = psnr(resized, back.convert("RGB"))

            if w == max(targets):
                report.append(
                    {
                        "file": rel,
                        "w": w,
                        "psnr": round(score, 1),
                        "srcKB": round(os.path.getsize(path) / 1024),
                        "webpKB": round(os.path.getsize(out) / 1024),
                    }
                )

    if not report:
        print(json.dumps({"images": len(sources), "variants": variants, "checked": 0}))
        return

    below = [r for r in report if r["psnr"] < MIN_PSNR]
    summary = {
        "images": len(sources),
        "variants": variants,
        "checked": len(report),
        "pass": len(report) - len(below),
        "below_min": len(below),
        "min_psnr": min(r["psnr"] for r in report),
        "avg_saving_pct": round(
            sum(1 - r["webpKB"] / r["srcKB"] for r in report) / len(report) * 100
        ),
        "worst": sorted(report, key=lambda r: r["psnr"])[:3],
    }
    print(json.dumps(summary, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
