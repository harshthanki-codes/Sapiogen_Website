"""Visual QA: full-page screenshots of the built site at the design breakpoints and extremes.
Usage: python3 qa/shoot.py [url] [outdir]   (serve dist/ first: npx astro preview)"""
import sys, asyncio
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4321/'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'qa/screens'
WIDTHS = [int(w) for w in (sys.argv[3].split(',') if len(sys.argv) > 3 else ['320', '390', '834', '1024', '1366', '1920'])]
async def main():
    import os; os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for w in WIDTHS:
            pg = await b.new_page(viewport={'width': w, 'height': 900})
            errors = []
            pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') else None)
            pg.on('pageerror', lambda e: errors.append(str(e)))
            await pg.goto(URL, wait_until='networkidle')
            # QA only: force lazy images to load so the full-page capture paints them
            await pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager')")
            # trigger lazy images, then return to top
            await pg.evaluate('''async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } window.scrollTo(0, 0); }''')
            await pg.wait_for_load_state('networkidle')
            await pg.wait_for_timeout(1500)
            sw = await pg.evaluate('document.documentElement.scrollWidth')
            h = await pg.evaluate('document.documentElement.scrollHeight')
            await pg.screenshot(path=f'{OUT}/w{w}.png', full_page=True)
            print(f'{w}px: height={h} scrollWidth={sw} overflow={"YES" if sw > w else "no"} console={errors[:5]}')
            await pg.close()
        await b.close()
asyncio.run(main())
