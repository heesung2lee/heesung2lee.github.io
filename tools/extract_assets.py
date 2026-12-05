#!/usr/bin/env python3
"""index.html의 인라인 CSS/JS를 assets/ 로 분리한다.

- <style> 블록: 순서대로 하나의 site.css 로 병합, 첫 style 위치에 <link>
- 인라인 <script>: 각 블록을 동일 위치의 개별 파일로 분리 (실행 순서/타이밍 보존)
- type="application/ld+json" 등 비실행 스크립트는 그대로 유지
"""
import hashlib
import os
import re

ROOT = "/Users/hslee/workspace/heesung2lee.github.io"
ASSETS = os.path.join(ROOT, "assets")


def read_text(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return fh.read()
    except OSError as exc:
        raise SystemExit(f"읽기 실패 {path}: {exc}") from exc


def write_text(path, text):
    try:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(text)
    except OSError as exc:
        raise SystemExit(f"쓰기 실패 {path}: {exc}") from exc


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()[:8]


def main():
    path = os.path.join(ROOT, "index.html")
    html = read_text(path)

    # ---------- CSS ----------
    style_re = re.compile(r"<style[^>]*>([\s\S]*?)</style>")
    styles = style_re.findall(html)
    if styles:
        css = "\n/* ---- site.css (generated) ---- */\n".join(styles)
        write_text(os.path.join(ASSETS, "site.css"), css)
        ver = digest(css)
        state = {"first": True}

        def style_sub(_m):
            if state["first"]:
                state["first"] = False
                return f'<link rel="stylesheet" href="/assets/site.css?v={ver}">'
            return ""

        html = style_re.sub(style_sub, html)

    # ---------- JS (인라인만) ----------
    script_re = re.compile(r"<script([^>]*)>([\s\S]*?)</script>")
    out = []
    last = 0
    n = 0
    for m in script_re.finditer(html):
        attrs, body = m.group(1), m.group(2)
        is_exec = ("src=" not in attrs) and ("ld+json" not in attrs) and body.strip()
        if not is_exec:
            continue
        n += 1
        name = f"inline-{n:02d}.js"
        write_text(os.path.join(ASSETS, name), body)
        out.append(html[last:m.start()])
        out.append(f'<script src="/assets/{name}?v={digest(body)}"></script>')
        last = m.end()
    out.append(html[last:])
    html = "".join(out)

    write_text(path, html)
    print(f"style blocks: {len(styles)} | inline scripts: {n} | index.html now {os.path.getsize(path)} bytes")


if __name__ == "__main__":
    main()
