import { chromium } from "playwright";
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 1400 } });
const page = await context.newPage();
await page.goto("http://localhost:5173", { waitUntil: "networkidle" });
await page.waitForTimeout(400);

const offenders = await page.evaluate(() => {
  const docWidth = document.documentElement.clientWidth;
  const all = document.querySelectorAll("*");
  const results = [];
  all.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.right > docWidth + 2 || rect.left < -2) {
      results.push({
        tag: el.tagName,
        cls: el.className && el.className.toString().slice(0, 120),
        right: Math.round(rect.right),
        left: Math.round(rect.left),
        width: Math.round(rect.width),
      });
    }
  });
  return results.slice(0, 40);
});
console.log(JSON.stringify(offenders, null, 2));
await browser.close();
