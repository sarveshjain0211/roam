import { chromium } from "playwright";

const widths = [390, 768, 1024, 1440];
const url = "http://localhost:5173";
const outDir = "/private/tmp/claude-501/-Users-sateeshsahu-Documents-roam/4c9dc6e7-3220-46ae-9946-62dd5b13b291/scratchpad/shots";

const browser = await chromium.launch();

for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 1400 } });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));

  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${outDir}/light-${width}.png`, fullPage: true });

  const scrollWidthOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log(`[${width}px light] horizontal overflow: ${scrollWidthOverflow}px, console errors: ${errors.length}`);
  if (errors.length) console.log(errors.join("\n"));

  await context.close();
}

// Dark mode + interactions at 1440
const context = await browser.newContext({ viewport: { width: 1440, height: 1400 } });
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });
await page.click('button[aria-label="Switch to dark mode"]');
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/dark-1440.png`, fullPage: true });

// interactive itinerary: click Day 03 tab
const day3 = page.getByRole("tab", { name: "Day 03" });
await day3.click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/dark-1440-day3.png`, fullPage: false });

// mobile menu at 390
await context.close();
const mctx = await browser.newContext({ viewport: { width: 390, height: 900 } });
const mpage = await mctx.newPage();
await mpage.goto(url, { waitUntil: "networkidle" });
await mpage.click('button[aria-label="Open menu"]');
await mpage.waitForTimeout(400);
await mpage.screenshot({ path: `${outDir}/mobile-menu-390.png` });
await mctx.close();

await browser.close();
console.log("done");
