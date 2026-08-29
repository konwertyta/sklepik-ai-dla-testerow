#!/usr/bin/env python3
"""DeadLink checker - pobiera stronę, wyciąga linki i sprawdza, które są martwe.

Przykład własnego narzędzia, które tester może wygenerować z pomocą AI w kilka minut.
Uruchomienie:  python deadlink_checker.py http://localhost:3100/
"""
import sys
import re
import urllib.request
import urllib.parse
from urllib.error import HTTPError, URLError

START = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3100/"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "DeadLinkChecker/1.0"})
    return urllib.request.urlopen(req, timeout=10)


def main():
    html = fetch(START).read().decode("utf-8", "replace")
    hrefs = re.findall(r'href="([^"#]+)"', html)

    seen, results = set(), []
    for href in hrefs:
        url = urllib.parse.urljoin(START, href)
        if url in seen:
            continue
        seen.add(url)
        try:
            code = fetch(url).status
            status = "OK"
        except HTTPError as e:
            code, status = e.code, "MARTWY"
        except URLError as e:
            code, status = "-", f"MARTWY ({e.reason})"
        results.append((code, status, url))

    print(f"Sprawdzono {len(results)} linków na stronie {START}\n")
    print(f"{'KOD':>4}  {'STATUS':<26} URL")
    print("-" * 76)
    for code, status, url in results:
        print(f"{str(code):>4}  {status:<26} {url}")

    dead = [r for r in results if r[1].startswith("MARTWY")]
    print(f"\nMartwe linki: {len(dead)} / {len(results)}")
    sys.exit(1 if dead else 0)


if __name__ == "__main__":
    main()
