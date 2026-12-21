"""Interaction QA: exercises every interactive pattern with mouse and keyboard
and asserts the resulting DOM/ARIA state. Run against `astro preview`."""
import asyncio, sys
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4321/'
results = []
def check(name, cond, detail=''):
    results.append((name, bool(cond), detail)); print(('PASS ' if cond else 'FAIL ') + name + (f' — {detail}' if detail and not cond else ''))

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        # ---------- Desktop ----------
        pg = await b.new_page(viewport={'width': 1366, 'height': 900})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL, wait_until='networkidle')
        # Mega menu
        await pg.click('button[aria-controls="mega-services"]')
        check('Mega menu opens on click', await pg.is_visible('#mega-services'))
        check('Mega trigger aria-expanded=true', await pg.get_attribute('button[aria-controls="mega-services"]', 'aria-expanded') == 'true')
        await pg.keyboard.press('Escape')
        check('Mega menu closes on Escape', not await pg.is_visible('#mega-services'))
        check('Focus returns to trigger', await pg.evaluate("document.activeElement.getAttribute('aria-controls')") == 'mega-services')
        await pg.click('button[aria-controls="mega-blogs"]'); await pg.click('button[aria-controls="mega-industries"]')
        check('Only one mega menu open at a time', await pg.is_visible('#mega-industries') and not await pg.is_visible('#mega-blogs'))
        await pg.mouse.click(683, 700)
        check('Mega menu closes on outside click', not await pg.is_visible('#mega-industries'))
        # Service explorer tabs
        await pg.click('#svc-tab-product')
        check('Service tab click shows its panel', await pg.is_visible('#svc-panel-product') and not await pg.is_visible('#svc-panel-strategy'))
        await pg.keyboard.press('ArrowDown')
        check('Service tabs ArrowDown moves selection', await pg.get_attribute('#svc-tab-conversational', 'aria-selected') == 'true')
        await pg.keyboard.press('End')
        check('Service tabs End key', await pg.get_attribute('#svc-tab-data', 'aria-selected') == 'true')
        check('Roving tabindex', await pg.evaluate("[...document.querySelectorAll('#services [role=tab]')].filter(t=>t.tabIndex===0).length") == 1)
        # Industries
        await pg.click('#ind-tab-banking')
        check('Industry tab shows its description', await pg.is_visible('#ind-panel-banking'))
        # Five rules accordion
        await pg.click('button[aria-controls="rule-01"]')
        check('Rule 01 expands', await pg.get_attribute('button[aria-controls="rule-01"]', 'aria-expanded') == 'true' and await pg.is_visible('#rule-01'))
        check('Rule 05 collapses (single-open)', await pg.get_attribute('button[aria-controls="rule-05"]', 'aria-expanded') == 'false')
        await pg.click('button[aria-controls="rule-01"]')
        check('Open rule stays open when clicked again', await pg.get_attribute('button[aria-controls="rule-01"]', 'aria-expanded') == 'true')
        # Case studies
        await pg.click('#cs-tab-jintech')
        pos = await pg.evaluate("document.querySelector('.cs-card[data-pos=\"0\"] h3').textContent")
        check('Case study tab brings card to centre', pos.strip() == 'Jintech', pos)
        check('Side cards are inert previews on desktop', await pg.evaluate("[...document.querySelectorAll('.cs-card')].filter(c=>c.dataset.pos!=='0').every(c=>c.inert)"))
        # Tech stack tabs + details
        await pg.click('#tech-tab-cloud')
        check('Tech tab switches panel', await pg.is_visible('#tech-panel-cloud') and not await pg.is_visible('#tech-panel-ai'))
        await pg.click('#tech-panel-cloud details:nth-of-type(2) summary')
        check('Tech groups behave as exclusive accordion', await pg.evaluate("[...document.querySelectorAll('#tech-panel-cloud details')].filter(d=>d.open).length") == 1)
        # Testimonials
        before = await pg.text_content('[data-fan-status]')
        await pg.click('[data-fan-next]')
        after = await pg.text_content('[data-fan-status]')
        check('Testimonial next button advances + announces', before != after, f'{before} -> {after}')
        await pg.click('[data-fan-prev]')
        check('Testimonial prev button goes back', await pg.text_content('[data-fan-status]') == before)
        # Why us
        await pg.click('#why-tab-1')
        check('Why-us tab shows its text', await pg.is_visible('#why-panel-1') and not await pg.is_visible('#why-panel-3'))
        # FAQ
        await pg.click('#faq details:nth-of-type(2) summary')
        faq = await pg.evaluate("[...document.querySelectorAll('#faq details')].map(d=>d.open).join()")
        check('FAQ opens item 2 and closes item 1', faq.startswith('false,true'), faq)
        # Anchors resolve
        missing = await pg.evaluate("[...document.querySelectorAll('a[href^=\"#\"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1 && !document.querySelector(h))")
        check('All in-page anchors resolve', not missing, str(sorted(set(missing))))
        # Focus visibility
        await pg.keyboard.press('Tab')
        ow = await pg.evaluate("getComputedStyle(document.activeElement).outlineStyle")
        check('Keyboard focus is visibly outlined', ow != 'none', ow)
        check('No JS errors (desktop)', not errs, str(errs))
        await pg.close()

        # ---------- Mobile ----------
        pg = await b.new_page(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL, wait_until='networkidle')
        await pg.tap('[data-mobile-toggle]')
        check('Mobile menu opens', await pg.is_visible('#mobile-menu'))
        check('Body scroll locked', await pg.evaluate("document.body.classList.contains('is-locked')"))
        check('Focus moved into menu', await pg.evaluate("document.getElementById('mobile-menu').contains(document.activeElement)"))
        for _ in range(12): await pg.keyboard.press('Tab')
        check('Focus trapped in menu', await pg.evaluate("document.getElementById('mobile-menu').contains(document.activeElement)"))
        await pg.keyboard.press('Escape')
        check('Escape closes mobile menu', not await pg.is_visible('#mobile-menu'))
        check('Focus returns to menu button', await pg.evaluate("document.activeElement.hasAttribute('data-mobile-toggle')"))
        await pg.tap('[data-mobile-toggle]'); await pg.tap('#mobile-menu a[href="#process"]')
        await pg.wait_for_timeout(800)
        check('Menu link closes menu and scrolls', not await pg.is_visible('#mobile-menu') and await pg.evaluate("window.scrollY") > 1000)
        # touch target sizes
        small = await pg.evaluate("""[...document.querySelectorAll('button, a.btn, [role=tab], summary')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && r.height>0 && (r.height<32)}).map(e=>e.textContent.trim().slice(0,30)).slice(0,10)""")
        check('Interactive targets ≥32px tall on mobile', not small, str(small))
        await pg.tap('[data-fan-next]')
        check('Mobile testimonial shows one card', await pg.evaluate("[...document.querySelectorAll('.tst-card')].filter(c=>getComputedStyle(c).display!=='none').length") == 1)
        check('No JS errors (mobile)', not errs, str(errs))
        await b.close()
    failed = [r for r in results if not r[1]]
    print(f'\n{len(results) - len(failed)}/{len(results)} checks passed')
    sys.exit(1 if failed else 0)
asyncio.run(main())
