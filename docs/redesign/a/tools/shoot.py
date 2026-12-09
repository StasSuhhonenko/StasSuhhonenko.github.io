"""Screenshot a page at the design's widths and check for horizontal overflow.

Usage:
  python3 shoot.py URL OUTDIR [--theme dark|light|both] [--chrome /path/to/chrome]

Examples:
  python3 shoot.py http://localhost:4173/ shots --theme both
  python3 shoot.py http://localhost:4173/ru/ shots-ru --theme dark

Needs: pip install playwright && playwright install chromium
The theme is set through localStorage ('theme'), the same key the site uses.
Reference pages ignore it (their theme is the file you open).
Compare the output with the images in ../screenshots/.
"""
import argparse
import os
import sys

from playwright.sync_api import sync_playwright

WIDTHS = [1440, 1024, 768, 390]
OVERFLOW_WIDTHS = [320, 390, 640, 641, 768, 951, 952, 1024, 1100, 1101, 1440, 1920]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('url')
    ap.add_argument('outdir')
    ap.add_argument('--theme', choices=['dark', 'light', 'both'], default='both')
    ap.add_argument('--chrome', default=None, help='path to a Chrome/Chromium executable')
    args = ap.parse_args()

    os.makedirs(args.outdir, exist_ok=True)
    themes = ['dark', 'light'] if args.theme == 'both' else [args.theme]
    failed = False

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=args.chrome, args=['--no-sandbox'])

        for theme in themes:
            for width in WIDTHS:
                ctx = browser.new_context(viewport={'width': width, 'height': 900})
                ctx.add_init_script(f"try {{ localStorage.setItem('theme', '{theme}') }} catch (e) {{}}")
                page = ctx.new_page()
                page.goto(args.url)
                page.wait_for_load_state('networkidle')
                page.wait_for_timeout(300)
                out = os.path.join(args.outdir, f'{theme}-{width}.png')
                page.screenshot(path=out, full_page=True)
                print('wrote', out)
                ctx.close()

        ctx = browser.new_context(viewport={'width': 1440, 'height': 900})
        page = ctx.new_page()
        for width in OVERFLOW_WIDTHS:
            page.set_viewport_size({'width': width, 'height': 900})
            page.goto(args.url)
            page.wait_for_load_state('networkidle')
            extra = page.evaluate('document.documentElement.scrollWidth - window.innerWidth')
            if extra > 0:
                failed = True
                print(f'OVERFLOW at {width}px: {extra}px wider than the viewport')
        ctx.close()
        browser.close()

    print('overflow check:', 'FAILED' if failed else 'ok at ' + ', '.join(map(str, OVERFLOW_WIDTHS)))
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
