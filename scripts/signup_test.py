"""Live waitlist test: sign up via the UI, print result. Delete afterwards with the admin API."""
import sys, glob
from patchright.sync_api import sync_playwright
email = sys.argv[1]
chrome = (glob.glob("/opt/hermes/tools/chromium-*/chrome-linux*/chrome") or [None])[0]
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=chrome)
    pg = b.new_page(viewport={"width": 1440, "height": 900})
    pg.goto("https://linesmith.alexmorgan.workers.dev/", wait_until="load")
    pg.fill("#f-email", email); pg.click("#f-go"); pg.wait_for_timeout(800)
    if pg.locator("#f-submit").is_visible(): pg.click("#f-submit")
    pg.wait_for_selector("#done:not([hidden])", timeout=15000)
    print("done panel:", pg.locator("#d-pos").inner_text(), pg.locator("#d-link").input_value())
    pg.locator("#done").scroll_into_view_if_needed()
    pg.screenshot(path="shots/v2-final-desktop-signup-done.png")
    b.close()
