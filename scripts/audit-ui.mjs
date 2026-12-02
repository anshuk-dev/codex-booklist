import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PYTHON_BIN = '/Library/Frameworks/Python.framework/Versions/3.14/bin/python3';
const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const REVIEW_DIR = path.join(ROOT, '.impeccable', 'review');

fs.mkdirSync(REVIEW_DIR, { recursive: true });

const PORT = 4174;
const BASE_URL = `http://127.0.0.1:${PORT}/`;

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

const PYTHON_AUDIT = String.raw`
import json
import sys
from playwright.sync_api import sync_playwright

BASE_URL = sys.argv[1]
CHROME_BIN = sys.argv[2]

results = {
    "url": BASE_URL,
    "consoleErrors": [],
    "pageErrors": [],
    "failedRequests": [],
    "desktopChecks": {},
    "mobileChecks": {},
}

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROME_BIN, headless=True)
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    page = ctx.new_page()
    page.on("console", lambda m: results["consoleErrors"].append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: results["pageErrors"].append(str(e)))
    page.on("requestfailed", lambda r: results["failedRequests"].append(f"{r.url}: {r.failure}"))

    page.goto(BASE_URL, wait_until="networkidle")
    page.wait_for_selector(".booklist-card")

    zero_overflow = page.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth")
    layout_attr = page.get_attribute(".app-shell", "data-layout-width")
    cards_initial = page.locator(".booklist-card").count()
    eco_links = page.locator(".codex-ecosystem-footer a.codex-eco-card, .codex-ecosystem-footer .codex-eco-card.is-current").count()

    # Search test
    page.fill("input[type='search']", "Craver")
    page.wait_for_timeout(120)
    craver_count = page.locator(".booklist-card").count()
    page.fill("input[type='search']", "")

    # Neuro tab test
    page.click("button.topbar-tab:has-text('Neuro (EN/HI)')")
    page.wait_for_timeout(120)
    neuro_pills = page.locator(".booklist-neuro-pill").count()

    # Codexes popover test
    page.click("button[aria-label='Switch Codex studio or connected library']")
    page.wait_for_timeout(100)
    popover_items = page.locator(".codex-network-popover .codex-network-item").count()
    page.keyboard.press("Escape")

    # TypographyPopover test
    page.click("button[aria-label='Typography controls']")
    page.wait_for_selector("button[aria-label='Close typography controls']")
    page.click("[aria-label='Desktop canvas width'] button:has-text('Wide')")
    wide_attr = page.get_attribute(".app-shell", "data-layout-width")
    page.click("[aria-label='Desktop canvas width'] button:has-text('Full Screen')")
    page.click("button[aria-label='Close typography controls']")

    # Research Map tab
    page.click("button.topbar-tab:has-text('Research Map')")
    page.wait_for_timeout(100)
    question_cards = page.locator(".booklist-question-card").count()

    results["desktopChecks"] = {
        "zeroOverflow": zero_overflow,
        "initialLayoutAttr": layout_attr,
        "wideSwitchAttr": wide_attr,
        "cardsInitial": cards_initial,
        "ecoCards": eco_links,
        "craverMatches": craver_count,
        "neuroBilingualPills": neuro_pills,
        "popoverLinks": popover_items,
        "researchMapDomains": question_cards,
    }

    # Mobile 390x844 overflow check
    mctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
    mpage = mctx.new_page()
    mpage.goto(BASE_URL, wait_until="networkidle")
    mpage.wait_for_selector(".booklist-card")
    m_overflow = mpage.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth")
    results["mobileChecks"] = {"zeroOverflow": m_overflow}

    browser.close()

print(json.dumps(results, indent=2))
if results["consoleErrors"] or results["pageErrors"] or not results["desktopChecks"]["zeroOverflow"] or not results["mobileChecks"]["zeroOverflow"]:
    sys.exit(1)
`;

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
  cwd: ROOT,
  stdio: ['ignore', 'pipe', 'pipe'],
});

try {
  await waitForServer(BASE_URL);
  const py = spawn(PYTHON_BIN, ['-c', PYTHON_AUDIT, BASE_URL, CHROME_BIN], {
    stdio: 'inherit',
  });
  const code = await new Promise((resolve) => py.on('close', resolve));
  process.exitCode = code ?? 1;
} finally {
  server.kill('SIGTERM');
}
