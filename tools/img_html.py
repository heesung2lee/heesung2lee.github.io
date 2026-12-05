#!/usr/bin/env python3
"""index.html의 <img>에 WebP srcset / width·height / decoding 추가."""
import os
import re

from PIL import Image

ROOT = "/Users/hslee/workspace/heesung2lee.github.io"


def variants(rel):
    """생성된 webp 변형 목록 [(width, url)]"""
    base, _ = os.path.splitext(os.path.join(ROOT, rel.lstrip("/")))
    out = []
    for w in (480, 800, 1200, 1600):
        p = f"{base}-{w}.webp"
        if os.path.exists(p):
            out.append((w, os.path.relpath(p, ROOT)))
    return out


def dims(rel):
    try:
        with Image.open(os.path.join(ROOT, rel.lstrip("/"))) as im:
            return im.size
    except OSError:
        return None


def main():
    path = os.path.join(ROOT, "index.html")
    try:
        with open(path, encoding="utf-8") as fh:
            html = fh.read()
    except OSError as exc:
        raise SystemExit(f"index.html 읽기 실패: {exc}") from exc

    changed = 0

    def fix(m):
        nonlocal changed
        tag = m.group(0)
        src_m = re.search(r'src="([^"]+)"', tag)
        if not src_m:
            return tag
        src = src_m.group(1)
        if src.startswith(("http", "data:")) or "${" in src:
            return tag
        rel = src.split("?")[0]
        vs = variants(rel)
        if not vs:
            return tag

        tag = re.sub(r'\s+srcset="[^"]*"', "", tag)
        tag = re.sub(r'\s+sizes="[^"]*"', "", tag)
        srcset = ", ".join(f"{u} {w}w" for w, u in vs)
        cls = re.search(r'class="([^"]*)"', tag)
        hero = bool(cls and ("hero" in cls.group(1) or "big" in cls.group(1)))
        sizes = "100vw" if hero else "(max-width: 768px) 100vw, 50vw"

        tag = tag.replace(f'src="{src}"', f'src="{src}" srcset="{srcset}" sizes="{sizes}"')

        d = dims(rel)
        if d and "width=" not in tag:
            tag = tag.replace("<img", f'<img width="{d[0]}" height="{d[1]}"', 1)
        if "decoding=" not in tag:
            tag = tag.replace("<img", '<img decoding="async"', 1)
        changed += 1
        return tag

    html = re.sub(r"<img\b[^>]*>", fix, html)
    try:
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(html)
    except OSError as exc:
        raise SystemExit(f"index.html 쓰기 실패: {exc}") from exc
    print(f"updated imgs: {changed}")


if __name__ == "__main__":
    main()
