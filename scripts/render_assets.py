"""Render OG image, favicons and founder avatar. Run: /opt/data/venvs/pw/bin/python scripts/render_assets.py"""
import glob, os, pathlib
from patchright.sync_api import sync_playwright
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
chrome = (glob.glob("/opt/hermes/tools/chromium-*/chrome-linux*/chrome") or glob.glob("/opt/hermes/tools/chromium-*/**/chrome", recursive=True) or [None])[0]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
    pg.goto((ROOT / "scripts/og.html").as_uri())
    pg.wait_for_timeout(600)
    print("fonts:", pg.evaluate("[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)"))
    pg.screenshot(path=str(WEB / "og.png"))
    svg = (WEB / "favicon.svg").read_text()
    for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png")]:
        pad = 0 if size == 32 else 18
        pg2 = b.new_page(viewport={"width": size, "height": size})
        bg = "#f5f6f4" if pad else "transparent"
        pg2.set_content(f"<html><body style='margin:0;background:{bg};display:grid;place-items:center;width:{size}px;height:{size}px'><div style='width:{size-2*pad}px;height:{size-2*pad}px'>{svg.replace('<svg ', '<svg width=100% height=100% ')}</div></body></html>")
        pg2.screenshot(path=str(WEB / name), omit_background=not pad)
    b.close()

src = "/opt/data/personas/alex-morgan/assets/profile_photo.jpg"
im = Image.open(src).convert("RGB")
w, h = im.size; s = min(w, h)
im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s)).resize((280, 280), Image.LANCZOS)
im.save(WEB / "alex.jpg", quality=86, optimize=True)
for f in ["og.png", "favicon-32.png", "apple-touch-icon.png", "alex.jpg"]:
    print(f, os.path.getsize(WEB / f))
