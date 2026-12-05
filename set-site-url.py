#!/usr/bin/env python3
"""Replace the placeholder site address in sitemap.xml and robots.txt.

Usage:  python set-site-url.py https://your-real-site
Example: python set-site-url.py https://username.github.io/repo-name
"""
import sys, re

PLACEHOLDER = "https://YOUR-SITE-URL.example"

if len(sys.argv) != 2 or not re.match(r"^https?://[^\s/]+(/[^\s]*)?$", sys.argv[1]):
    sys.exit("Usage: python set-site-url.py https://your-real-site")
url = sys.argv[1].rstrip("/")

for name in ("sitemap.xml", "robots.txt"):
    text = open(name, encoding="utf-8").read()
    if PLACEHOLDER not in text:
        print(name + ": no placeholder found (already updated?)")
        continue
    text = text.replace(PLACEHOLDER, url)
    # remove the placeholder reminder comments
    text = re.sub(r"<!--\s*PLACEHOLDER:.*?-->\n", "", text, flags=re.S)
    text = re.sub(r"^# PLACEHOLDER:.*\n# Run:.*\n", "", text, flags=re.M)
    open(name, "w", encoding="utf-8").write(text)
    print(name + ": updated")
