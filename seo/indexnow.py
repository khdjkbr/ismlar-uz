"""Tell IndexNow search engines (Bing, Yandex, Seznam, Naver…) which pages changed.

Usage:
  python seo/indexnow.py OLD_HASHES NEW_HASHES [--dry-run]   # changed pages only
  python seo/indexnow.py - NEW_HASHES [--dry-run]            # every indexed page

The hash files are artifacts/page-hashes.json from two builds of build_site.py
({path: [hash, indexed]}). A page is sent when it is indexed and new or changed, or when
it used to be indexed and now is gone or noindex, so engines re-read it and drop it.
"""
import json
import sys
import time
import urllib.request

HOST = 'bolagaism.uz'
KEY = '2c155b3f192c4d3e9e3a0ceb8733f171'  # served at /<KEY>.txt (copied by build_site.py)
ENDPOINT = 'https://api.indexnow.org/indexnow'
BATCH = 10_000  # protocol limit per request


def load(path):
    if path == '-':
        return {}
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def changed(old, new):
    urls = [p for p, (h, indexed) in new.items() if indexed and old.get(p, [None])[0] != h]
    urls += [p for p, (_, indexed) in old.items() if indexed and not new.get(p, [None, False])[1]]
    return sorted(set(urls))


def submit(paths):
    for start in range(0, len(paths), BATCH):
        body = json.dumps({
            'host': HOST,
            'key': KEY,
            'keyLocation': f'https://{HOST}/{KEY}.txt',
            'urlList': [f'https://{HOST}{p}' for p in paths[start:start + BATCH]],
        }).encode('utf-8')
        request = urllib.request.Request(ENDPOINT, data=body, method='POST',
                                         headers={'Content-Type': 'application/json; charset=utf-8'})
        for attempt in range(3):
            try:
                with urllib.request.urlopen(request, timeout=60) as response:
                    print(f'IndexNow: {min(BATCH, len(paths) - start)} URLs → HTTP {response.status}')
                    break
            except urllib.error.HTTPError as error:
                # 200/202 = accepted; 422 = URLs not on the key's host; 429 = too many requests.
                print(f'IndexNow: HTTP {error.code} {error.read()[:200]!r}')
                if error.code != 429 or attempt == 2:
                    raise
                time.sleep(60)


if __name__ == '__main__':
    old, new = load(sys.argv[1]), load(sys.argv[2])
    paths = changed(old, new)
    print(f'{len(paths)} changed pages', *paths[:20], '…' if len(paths) > 20 else '', sep='\n')
    if paths and '--dry-run' not in sys.argv:
        submit(paths)
