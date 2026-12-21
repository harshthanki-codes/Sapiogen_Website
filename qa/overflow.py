"""List elements that extend past the viewport (horizontal overflow finder)."""
import sys, asyncio
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4321/'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for w in [int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else '320,390,1366').split(',')]:
            pg = await b.new_page(viewport={'width': w, 'height': 900})
            await pg.goto(URL, wait_until='networkidle')
            res = await pg.evaluate('''(w) => { const out = [];
              for (const el of document.querySelectorAll('body *')) {
                const r = el.getBoundingClientRect();
                if (r.right > w + 1 && r.width > 0) {
                  let p = el.parentElement, clipped = false;
                  while (p && p !== document.body) { const s = getComputedStyle(p); if (['hidden','auto','scroll','clip'].includes(s.overflowX)) { const pr = p.getBoundingClientRect(); if (pr.right <= w + 1) { clipped = true; break; } } p = p.parentElement; }
                  if (!clipped) out.push((el.className && el.className.baseVal === undefined ? el.className : el.tagName) + ' right=' + Math.round(r.right));
                } } return out.slice(0, 12); }''', w)
            print(w, res)
            await pg.close()
        await b.close()
asyncio.run(main())
