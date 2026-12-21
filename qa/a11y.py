"""Automated accessibility audit with axe-core (WCAG 2.1 A/AA rules) at 3 widths."""
import asyncio, sys, json
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4321/'
AXE = open('node_modules/axe-core/axe.min.js').read()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for w in (390, 834, 1366):
            pg = await b.new_page(viewport={'width': w, 'height': 900})
            await pg.goto(URL, wait_until='networkidle')
            await pg.add_script_tag(content=AXE)
            r = await pg.evaluate("async () => (await axe.run(document, { runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice'] })).violations.map(v => ({id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes.slice(0,2).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary||'').split('\\n')[1])}))")
            print(f'--- {w}px: {len(r)} violation types')
            for v in r: print(json.dumps(v)[:400])
            await pg.close()
        await b.close()
asyncio.run(main())
