#!/usr/bin/env python3
"""Cloudflare DNS 마이그레이션 (Route 53 → Cloudflare).

사용법:
  CF_API_TOKEN=xxx python3 tools/migrate_dns.py          # 레코드 생성 + 검증
  CF_API_TOKEN=xxx python3 tools/migrate_dns.py --remove # 존 삭제(메일 중단)

필요 토큰 권한: Zone:Read, Zone:Edit, DNS:Edit
"""
import json
import os
import sys
import urllib.error
import urllib.request

ZONE_NAME = "resonatetour.com"
API = "https://api.cloudflare.com/client/v4"

# Route 53 에서 확인한 실제 레코드 (2026-12-05)
RECORDS = [
    {"type": "A", "name": "@", "content": "185.199.108.153", "proxied": False},
    {"type": "A", "name": "@", "content": "185.199.109.153", "proxied": False},
    {"type": "A", "name": "@", "content": "185.199.110.153", "proxied": False},
    {"type": "A", "name": "@", "content": "185.199.111.153", "proxied": False},
    {"type": "CNAME", "name": "www", "content": "heesung2lee.github.io", "proxied": False},
    {
        "type": "TXT",
        "name": "_github-pages-challenge-heesung2lee",
        "content": "37ec4fbaba4d6f88b80fe1c690ab11",
        "proxied": False,
    },
]


def req(method, path, token, body=None):
    url = API + path
    if not url.startswith("https://"):
        raise SystemExit(f"https 가 아닌 URL 차단: {url}")
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(url, data=data, method=method)
    r.add_header("Authorization", f"Bearer {token}")
    r.add_header("Content-Type", "application/json")
    try:
        if not r.full_url.startswith("https://"):
            raise SystemExit(f"https 가 아닌 URL 차단: {r.full_url}")
        with urllib.request.urlopen(r, timeout=30) as resp:
            return json.loads(resp.read().decode())
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode()[:300]
        raise SystemExit(f"HTTP {exc.code} {path}: {detail}") from exc


def zone_id(token):
    res = req("GET", f"/zones?name={ZONE_NAME}", token)
    zones = res.get("result") or []
    if not zones:
        raise SystemExit(f"존을 찾을 수 없음: {ZONE_NAME}")
    return zones[0]["id"], zones[0].get("status")


def main():
    token = os.environ.get("CF_API_TOKEN", "").strip()
    if not token:
        raise SystemExit("CF_API_TOKEN 환경변수가 필요합니다")

    zid, status = zone_id(token)
    print(f"zone {ZONE_NAME} id={zid} status={status}")

    if "--remove" in sys.argv:
        res = req("DELETE", f"/zones/{zid}", token)
        print("removed:", res.get("success"))
        return

    existing = req("GET", f"/zones/{zid}/dns_records?per_page=100", token).get("result") or []
    have = {(r["type"], r["name"], r["content"]) for r in existing}

    created = 0
    for rec in RECORDS:
        fqdn = ZONE_NAME if rec["name"] == "@" else f"{rec['name']}.{ZONE_NAME}"
        key = (rec["type"], fqdn, rec["content"])
        if key in have:
            continue
        body = {
            "type": rec["type"],
            "name": rec["name"],
            "content": rec["content"],
            "ttl": 300,
            "proxied": rec["proxied"],
        }
        req("POST", f"/zones/{zid}/dns_records", token, body)
        created += 1

    after = req("GET", f"/zones/{zid}/dns_records?per_page=100", token).get("result") or []
    print(json.dumps({
        "created": created,
        "total_records": len(after),
        "records": sorted(f"{r['type']} {r['name']}" for r in after),
    }, ensure_ascii=False, indent=1))
    print("\n다음: Gandi 에서 네임서버를 아래로 교체")
    print("  carla.ns.cloudflare.com")
    print("  finley.ns.cloudflare.com")


if __name__ == "__main__":
    main()
