"""Visual QA: python scripts/qa.py [base_url]. Writes shots/v2-*.png, prints console errors."""
import glob, sys, subprocess, time, pathlib, os
from patchright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
base = sys.argv[1] if len(sys.argv) > 1 else None
srv = None
if not base:
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8765", "-d", str(ROOT / "web")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1); base = "http://127.0.0.1:8765"
chrome = (glob.glob("/opt/hermes/tools/chromium-*/chrome-linux*/chrome") or [None])[0]
S = ROOT / "shots"
errs = []
def shot(pg, name, sel=None, full=False):
    p = str(S / f"v2-final-{name}.png")
    if sel: pg.locator(sel).first.screenshot(path=p)
    else: pg.screenshot(path=p, full_page=full)
    print("shot", p)
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=chrome) if chrome else pw.chromium.launch()
    for vp, tag, scale in [({"width": 1440, "height": 900}, "desktop", 1), ({"width": 390, "height": 844}, "mobile", 2)]:
        pg = b.new_page(viewport=vp, device_scale_factor=scale)
        pg.on("console", lambda m: m.type == "error" and errs.append(f"{tag}: {m.text}"))
        pg.on("pageerror", lambda e: errs.append(f"{tag} pageerror: {e}"))
        pg.goto(base + "/", wait_until="load")
        pg.wait_for_timeout(800)
        shot(pg, f"{tag}-hero")
        pg.locator("#map").scroll_into_view_if_needed(); pg.wait_for_timeout(1700 + 13000)
        shot(pg, f"{tag}-graph-midrun", "#map")
        pg.locator(".st").nth(4).click(); pg.wait_for_timeout(500)
        shot(pg, f"{tag}-graph-drawer", "#map")
        pg.keyboard.press("Escape")
        pg.locator("#fleet").scroll_into_view_if_needed(); pg.wait_for_timeout(400)
        shot(pg, f"{tag}-fleet", ".board"); shot(pg, f"{tag}-workflow", "#viewer")
        pg.locator("#slack-mock").scroll_into_view_if_needed(); pg.wait_for_timeout(5600)
        pg.locator("#approve").click(); pg.wait_for_timeout(2400)
        shot(pg, f"{tag}-slack", "#slack-mock")
        pg.locator("#compare").scroll_into_view_if_needed(); pg.wait_for_timeout(300)
        shot(pg, f"{tag}-comparison", "#compare")
        pg.wait_for_timeout(20000)
        shot(pg, f"{tag}-full", full=True)
        pg.close()
    b.close()
if srv: srv.terminate()
print("ERRORS:", errs or "none")
