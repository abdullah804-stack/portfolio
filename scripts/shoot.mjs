import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE ?? "http://127.0.0.1:3100";
const OUT = "docs/screenshots";

const pages = [
  ["home", "/"],
  ["work", "/projects"],
  ["project", "/projects/dealflow"],
  ["about", "/about"],
  ["chat", "/chat"],
  ["quick", "/quick"],
];

const widths = Number(process.env.WIDTHS ?? 1280);

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

for (const width of [390, 768, 1280, 1536].filter((w) => w === widths || widths === 0)) {
  const context = await browser.newContext({
    viewport: { width, height: width < 500 ? 844 : 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  for (const [name, path] of pages) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.waitForTimeout(1800);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    console.log(`${name} @${width}: overflowX=${overflow}`);
    await page.screenshot({ path: `${OUT}/${name}-${width}.png`, fullPage: true });
  }
  await context.close();
}

await browser.close();
