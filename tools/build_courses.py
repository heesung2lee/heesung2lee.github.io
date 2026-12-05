#!/usr/bin/env python3
"""코스 가이드를 /courses/ 실제 페이지로 분리한다.

- /courses/index.html : 현재 index.html 전체 복사 + 첫 화면을 courses 로
- index.html          : #pg-courses 섹션 제거 (nav('courses') 는 리다이렉트)
"""
import os
import re

ROOT = "/Users/hslee/workspace/heesung2lee.github.io"
BASE = "https://resonatetour.com"


def read(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return fh.read()
    except OSError as exc:
        raise SystemExit(f"읽기 실패 {path}: {exc}") from exc


def write(path, text):
    try:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(text)
    except OSError as exc:
        raise SystemExit(f"쓰기 실패 {path}: {exc}") from exc


def section_span(html, anchor):
    """<div id="..."> 부터 짝이 맞는 </div> 까지의 (start, end)."""
    start = html.index(anchor)
    i = html.index(">", start) + 1
    depth = 1
    token = re.compile(r"<(/?)div\b", re.I)
    for m in token.finditer(html, i):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            end = html.index(">", m.start()) + 1
            return start, end
    raise SystemExit(f"닫는 태그를 찾지 못함: {anchor}")


def absolutize(html):
    def fix(m):
        attr, val = m.group(1), m.group(2)
        if not val or val.startswith(("http", "//", "/", "data:", "#", "?", "javascript:", "about:", "blob:", "mailto:", "tel:")):
            return m.group(0)
        return f'{attr}="/{val}"'

    html = re.sub(r'(src|href)="([^"]+)"', fix, html)

    def fix_srcset(m):
        parts = []
        for item in m.group(2).split(","):
            item = item.strip()
            if not item:
                continue
            bits = item.split()
            if not bits[0].startswith(("http", "//", "/", "data:")):
                bits[0] = "/" + bits[0]
            parts.append(" ".join(bits))
        return f'{m.group(1)}="' + ", ".join(parts) + '"'

    return re.sub(r'(srcset|data-srcset)="([^"]+)"', fix_srcset, html)


def main():
    index_path = os.path.join(ROOT, "index.html")
    html = read(index_path)

    # ---- /courses/ 페이지 만들기 (전체 복사 + courses 활성) ----
    course_page = html

    # 다른 페이지 비활성, courses 활성
    course_page = re.sub(r'class="page act"', 'class="page"', course_page)
    course_page = course_page.replace(
        '<div id="pg-courses" class="page"', '<div id="pg-courses" class="page act"', 1
    )
    # 상단 칩: courses 만 act
    course_page = re.sub(r'(<button class="sec-chip) act(" data-page=")', r'\1\2', course_page)
    course_page = course_page.replace(
        '<button class="sec-chip" data-page="courses"', '<button class="sec-chip act" data-page="courses"', 1
    )
    course_page = course_page.replace(
        f'<link rel="canonical" href="{BASE}/">', f'<link rel="canonical" href="{BASE}/courses/">', 1
    )
    course_page = course_page.replace(
        "<title>", "<title>", 1
    )
    course_page = re.sub(
        r"<title>[^<]*</title>",
        "<title>골프코스 가이드 — 레조네이트투어</title>",
        course_page,
        count=1,
    )
    # 기본 진입 페이지를 courses 로
    course_page = course_page.replace(
        "</head>",
        '<script>window.__DEFAULT_PAGE="courses";</script>\n</head>',
        1,
    )
    course_page = absolutize(course_page)
    # CSS/JS 내부 상대 경로 자산을 루트 기준으로 해석
    if "<base " not in course_page:
        course_page = re.sub(r"(<head[^>]*>)", r'\1\n<base href="/">', course_page, count=1)
    write(os.path.join(ROOT, "courses", "index.html"), course_page)

    # ---- index.html 에서 courses 섹션 제거 ----
    start, end = section_span(html, '<div id="pg-courses"')
    # 뒤따르는 코스 전용 라이트박스도 함께 제거
    tail = html[end:]
    lb = re.search(r'\s*<div id="crsLb"[\s\S]*?\n</div>\s*', tail)
    if lb:
        end += lb.end()
    html = html[:start] + html[end:]
    write(index_path, html)
    print(f"index.html -> {len(html)} bytes | courses page built")


if __name__ == "__main__":
    main()
