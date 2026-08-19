import { chromium } from "playwright";
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 1400 } });
const page = await context.newPage();
await page.goto("http://localhost:5173", { waitUntil: "networkidle" });
await page.waitForTimeout(400);

const info = await page.evaluate(() => {
  const svg = document.querySelector('svg[aria-label*="bamboo grove"]');
  const chain = [];
  let el = svg;
  for (let i = 0; i < 8 && el; i++) {
    const rect = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    chain.push({
      tag: el.tagName,
      cls: (el.getAttribute && el.getAttribute("class")) || "",
      width: Math.round(rect.width),
      display: cs.display,
      position: cs.position,
    });
    el = el.parentElement;
  }
  return chain;
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
