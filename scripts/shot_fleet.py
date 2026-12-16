import glob
from patchright.sync_api import sync_playwright
chrome = (glob.glob("/opt/hermes/tools/chromium-*/chrome-linux*/chrome") or [None])[0]
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=chrome)
    for vp, tag, sc in [({"width":1440,"height":900},"desktop",1),({"width":390,"height":844},"mobile",2)]:
        pg = b.new_page(viewport=vp, device_scale_factor=sc)
        pg.goto("https://linesmith.alexmorgan.workers.dev/?v=22", wait_until="load")
        pg.wait_for_timeout(4000); pg.screenshot(path=f"shots/v2-final-{tag}-hero.png")
        pg.locator("#fleet").scroll_into_view_if_needed(); pg.wait_for_timeout(600)
        pg.locator(".board").first.screenshot(path=f"shots/v2-final-{tag}-fleet.png")
        pg.locator("#repo").scroll_into_view_if_needed(); pg.wait_for_timeout(300)
        pg.locator("#repo").screenshot(path=f"shots/v2-final-{tag}-repo.png")
        pg.close()
    b.close()
