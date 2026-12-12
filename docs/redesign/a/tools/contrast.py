"""Measure text contrast on the reference pages (worst-case background pixel).

Usage (from this folder, with the reference pages next to it):
  WIDTHS=1440,1024,951,768,390 python3 contrast.py
Optional: INJECT="css" adds a style tag first, to test a fix before editing the pages.
It opens both lists, skips text that is hidden at a width, and prints
page@width, label, colour, size, ratio, needed ratio, OK or FAIL.
It reads ../reference/{dark,light}.html relative to this file.
"""
import io, os, re, sys
from playwright.sync_api import sync_playwright
from PIL import Image
import numpy as np

def lum(c):
    c = [x/255 for x in c]; c = [x/12.92 if x <= 0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def ratio(a, b):
    la, lb = lum(a), lum(b); hi, lo = max(la, lb), min(la, lb); return (hi+0.05)/(lo+0.05)
def parse(rgb):
    return [float(x) for x in re.findall(r'[\d.]+', rgb)[:3]]

ITEMS = [
 ('nav link', "a.nav >> nth=0"), ('kicker', "text=Tallinn, Estonia"), ('h1', "h1"), ('headline', "text=Full-Stack Web Developer"),
 ('hero sub', "text=On-site or hybrid"), ('about lead', "text=Software developer with extensive"), ('body', "text=My stack includes core JS"),
 ('chip', ".chip >> nth=0"), ('skill h3', "h3 >> text=Frontend"), ('tagline', "text=A faithful browser port"),
 ('credit', "text=Port of Flash Trek"), ('date', "text=Apr 2023 to Mar 2026"), ('company', "p >> text=/^Lesta Games$/"),
 ('bullet', "text=Wrote and edited historical articles"), ('course date', "text=Aug 2026"), ('btn', "a.btn >> text=Engine demo"),
 ('btn hot', "a.btn >> text=Play live"), ('language', "text=Russian, native"), ('h2', "h2 >> text=About"),
]
rows = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    import os
    WIDTHS = [int(x) for x in os.environ.get('WIDTHS', '1440').split(',')]
    for page_name, width in [(n, w) for w in WIDTHS for n in ('dark', 'light')]:
        pg = b.new_page(viewport={'width': width, 'height': 900})
        pg.goto('file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'reference', page_name + '.html'))); pg.wait_for_load_state('networkidle')
        if os.environ.get('INJECT'): pg.add_style_tag(content=os.environ['INJECT']); pg.wait_for_timeout(100)
        pg.click('#projects-toggle'); pg.click('#courses-toggle')  # lists start collapsed
        for label, sel in ITEMS:
            loc = pg.locator(sel).first
            if not loc.is_visible(): continue  # e.g. nav links on narrow widths
            loc.scroll_into_view_if_needed()
            info = loc.evaluate("e => { const s = getComputedStyle(e); return {c: s.color, fs: parseFloat(s.fontSize), fw: parseInt(s.fontWeight)} }")
            fg = parse(info['c'])
            loc.evaluate("e => { e.dataset.oc = e.style.color; e.style.setProperty('color','transparent','important'); e.style.setProperty('text-shadow','none','important'); e.querySelectorAll('*').forEach(x=>x.style.setProperty('color','transparent','important')) }")
            pg.wait_for_timeout(80)
            png = loc.screenshot()
            loc.evaluate("e => { e.style.removeProperty('color'); e.style.removeProperty('text-shadow'); if (e.dataset.oc) e.style.color = e.dataset.oc; e.querySelectorAll('*').forEach(x=>x.style.removeProperty('color')) }")
            img = Image.open(io.BytesIO(png)).convert('RGB'); w_, h_ = img.size; ins = min(8, w_//6, h_//6); im = np.array(img.crop((ins, ins, w_-ins, h_-ins))).reshape(-1, 3)
            L = np.array([lum(x) for x in im[::max(1, len(im)//4000)]])
            order = np.argsort(L); sub = im[::max(1, len(im)//4000)]
            fg_l = lum(fg)
            # worst case background: the one closest in luminance to the text
            d = np.abs(L - fg_l); worst = sub[np.argsort(d)[int(len(d)*0.05)]]  # 5th percentile closest
            r = ratio(fg, worst)
            large = info['fs'] >= 24 or (info['fs'] >= 18.66 and info['fw'] >= 700)
            need = 3 if large else 4.5
            rows.append((f'{page_name}@{width}', label, '#%02x%02x%02x' % tuple(int(x) for x in fg), round(info['fs'], 1), round(r, 2), need, 'OK' if r >= need else 'FAIL'))
        pg.close()
    b.close()
for r in rows: print(*r, sep='\t')
