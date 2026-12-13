#!/usr/bin/env python3
"""Developer helper: list YouTube playlists for a search, or the videos in a playlist.

  python3 scripts/yt.py search "Easy Swahili Easy Languages"
  python3 scripts/yt.py list PLxxxx [max]

Only used to fill src/content/videos.json by hand-checked playlist ids; the app
never calls YouTube itself.
"""
import json
import re
import subprocess
import sys
import urllib.parse


def get(url: str) -> str:
    return subprocess.run(
        ['curl', '-s', '-A', 'Mozilla/5.0', '-H', 'Accept-Language: en', url],
        capture_output=True, text=True, check=True,
    ).stdout


def initial(html: str):
    m = re.search(r'var ytInitialData = (\{.*?\});</script>', html)
    return json.loads(m.group(1)) if m else {}


def walk(o, key, out):
    if isinstance(o, dict):
        if key in o:
            out.append(o[key])
        for v in o.values():
            walk(v, key, out)
    elif isinstance(o, list):
        for v in o:
            walk(v, key, out)
    return out


def search(q: str):
    url = 'https://www.youtube.com/results?search_query=' + urllib.parse.quote(q) + '&sp=EgIQAw%3D%3D'
    for lv in walk(initial(get(url)), 'lockupViewModel', []):
        s = json.dumps(lv)
        pid = re.search(r'"contentId": "(PL[\w-]+)"', s)
        t = re.search(r'"title": \{"content": "([^"]+)"', s)
        ch = re.search(r'"metadataParts": \[\{"text": \{"content": "([^"]+)"', s)
        print(pid and pid.group(1), '|', t and t.group(1), '|', ch and ch.group(1))


def secs(txt):
    parts = [int(p) for p in (txt or '0').split(':')]
    n = 0
    for p in parts:
        n = n * 60 + p
    return n


def listing(pid: str, limit: int):
    d = initial(get('https://www.youtube.com/playlist?list=' + pid))
    vids = []
    for lv in walk(d, 'lockupViewModel', []):
        vid = lv.get('contentId')
        s = json.dumps(lv)
        t = re.search(r'"title": \{"content": "((?:[^"\\]|\\.)*)"', s)
        badge = re.search(r'"thumbnailBadgeViewModel": \{"text": "([\d:]+)"', s)
        if vid and len(vid) == 11 and t and badge:
            vids.append({'id': vid, 'title': json.loads('"' + t.group(1) + '"'), 'minutes': max(1, round(secs(badge.group(1)) / 60))})
    for r in walk(d, 'playlistVideoRenderer', []):
        vid = r.get('videoId')
        title = ''.join(x.get('text', '') for x in r.get('title', {}).get('runs', []))
        length = r.get('lengthText', {}).get('simpleText')
        if vid and length:
            vids.append({'id': vid, 'title': title, 'minutes': max(1, round(secs(length) / 60))})
    print(json.dumps(vids[:limit], ensure_ascii=False, indent=2))


if __name__ == '__main__':
    if sys.argv[1] == 'search':
        search(sys.argv[2])
    else:
        listing(sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 12)
