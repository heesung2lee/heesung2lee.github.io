#!/usr/bin/env python3
"""코스 데이터(JS 배열)를 읽기 전용 JSON 으로 추출한다.

런타임 동작은 그대로 두고, 이후 상세 페이지/사이트맵 생성용 단일 소스만 만든다.
"""
import json
import os
import re

ROOT = "/Users/hslee/workspace/heesung2lee.github.io"
SRC = os.path.join(ROOT, "assets", "inline-05.js")
OUT = os.path.join(ROOT, "data", "courses.json")

ENTRY = re.compile(
    r'\{num:\s*(\d+)\s*,\s*name:\s*"([^"]*)"\s*,\s*loc:\s*"([^"]*)"\s*,\s*lat:\s*(-?[\d.]+)\s*,\s*lng:\s*(-?[\d.]+)\s*\}'
)


def read(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return fh.read()
    except OSError as exc:
        raise SystemExit(f"읽기 실패 {path}: {exc}") from exc


def array_block(text, name):
    start = text.index(f"var {name} = [")
    end = text.index("];", start) + 2
    return text[start:end]


def main():
    js = read(SRC)
    groups = {"usa": "CRS_USA", "canada": "CRS_CAN"}
    data = {}
    for key, var in groups.items():
        try:
            block = array_block(js, var)
        except ValueError:
            continue
        rows = []
        for m in ENTRY.finditer(block):
            try:
                rows.append({
                    "num": int(m.group(1)),
                    "name": m.group(2),
                    "loc": m.group(3),
                    "lat": float(m.group(4)),
                    "lng": float(m.group(5)),
                })
            except (TypeError, ValueError):
                continue
        data[key] = rows

    try:
        os.makedirs(os.path.dirname(OUT), exist_ok=True)
        with open(OUT, "w", encoding="utf-8") as fh:
            json.dump(data, fh, ensure_ascii=False, indent=1)
    except OSError as exc:
        raise SystemExit(f"쓰기 실패 {OUT}: {exc}") from exc

    total = sum(len(v) for v in data.values())
    print(json.dumps({"groups": {k: len(v) for k, v in data.items()}, "total": total}, ensure_ascii=False))


if __name__ == "__main__":
    main()
