#!/usr/bin/env python3
"""KO 페이지에서 /en/ 영어 전용 페이지를 생성한다 (hreflang 포함)."""
import os
import re

ROOT = "/Users/hslee/workspace/heesung2lee.github.io"
PAGES = ["index.html"]
BASE = "https://resonatetour.com"


def force_english(html: str) -> str:
    """마크업은 유지하고 lang/data-lang만 en으로 (CSS가 .ko를 숨긴다)."""
    html = re.sub(r'<html[^>]*>', '<html lang="en" data-lang="en">', html, count=1)
    inject = (
        "<script>try{localStorage.setItem('resonate_lang','en');}"
        "catch(e){}document.addEventListener('DOMContentLoaded',function(){"
        "try{if(typeof setLang==='function')setLang('en');}catch(e){}});</script>"
    )
    return html.replace("</head>", inject + "</head>", 1)


def add_hreflang(html: str, ko_url: str, en_url: str) -> str:
    tags = (
        f'<link rel="alternate" hreflang="ko" href="{ko_url}">\n'
        f'<link rel="alternate" hreflang="en" href="{en_url}">\n'
        f'<link rel="alternate" hreflang="x-default" href="{ko_url}">\n'
    )
    if 'hreflang="ko"' in html:
        return html
    return html.replace("</head>", tags + "</head>", 1)


def absolutize_assets(html: str) -> str:
    """상대 경로 자산을 절대 경로로 (하위 폴더에서 404 방지)."""
    import re as _re

    def fix(m):
        attr, val = m.group(1), m.group(2)
        if not val or val.startswith(("http", "//", "/", "data:", "#", "?", "javascript:", "about:", "blob:", "mailto:", "tel:")):
            return m.group(0)
        return f'{attr}="/{val}"'

    html = _re.sub(r'(src|href)="([^"]+)"', fix, html)

    def fix_srcset(m):
        attr, val = m.group(1), m.group(2)
        parts = []
        for item in val.split(","):
            item = item.strip()
            if not item:
                continue
            bits = item.split()
            url = bits[0]
            if not url.startswith(("http", "//", "/", "data:")):
                url = "/" + url
            parts.append(" ".join([url] + bits[1:]))
        return f'{attr}="' + ", ".join(parts) + '"'

    html = _re.sub(r'(srcset|data-srcset)="([^"]+)"', fix_srcset, html)
    return html


def rewrite_links(html: str) -> str:
    """영어 페이지 내부 링크를 /en/ 경로로."""
    html = html.replace('href="/?go=', 'href="/en/?go=')
    html = html.replace('href="/planner.html', 'href="/en/planner.html')
    html = html.replace("href='/?go=", "href='/en/?go=")
    return html


def main():
    for page in PAGES:
        src = os.path.join(ROOT, page)
        if not os.path.exists(src):
            print("skip", page)
            continue
        try:
            with open(src, encoding="utf-8") as fh:
                html = fh.read()
        except OSError as exc:
            print("read failed", page, exc)
            continue

        slug = "" if page == "index.html" else page.replace(".html", "/")
        ko_url = f"{BASE}/{slug}"
        en_url = f"{BASE}/en/{slug}"

        out = force_english(html)
        out = out.replace(f'<link rel="canonical" href="{ko_url}">',
                          f'<link rel="canonical" href="{en_url}">')
        out = re.sub(r"<title>[^<]*</title>",
                     "<title>Resonate Tour — Premium Golf Tours in California & Korea</title>",
                     out, count=1)
        out = rewrite_links(absolutize_assets(out))
        out = add_hreflang(out, ko_url, en_url)
        # CSS/JS 내부 상대 경로 자산을 루트 기준으로 해석
        if "<base " not in out:
            out = re.sub(r"(<head[^>]*>)", r'\1\n<base href="/">', out, count=1)

        dest_dir = os.path.join(ROOT, "en", slug)
        try:
            os.makedirs(dest_dir, exist_ok=True)
            with open(os.path.join(dest_dir, "index.html"), "w", encoding="utf-8") as fh:
                fh.write(out)
        except OSError as exc:
            print("write failed", page, exc)
            continue
        print("built", os.path.relpath(os.path.join(dest_dir, "index.html"), ROOT))


if __name__ == "__main__":
    main()
