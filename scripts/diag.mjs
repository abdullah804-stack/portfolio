import { chromium } from "playwright";

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  reducedMotion: "reduce",
});
const page = await context.newPage();
await page.goto("http://127.0.0.1:3100/about", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

const out = await page.evaluate(() => {
  const hidden = [...document.querySelectorAll("section, article, li, div")]
    .filter((el) => getComputedStyle(el).opacity === "0" && el.getBoundingClientRect().height > 40)
    .map((el) => ({
      tag: el.tagName,
      cls: el.className.toString().slice(0, 90),
      text: (el.innerText ?? "").trim().slice(0, 40),
      h: Math.round(el.getBoundingClientRect().height),
    }));
  const anims = document.getAnimations().map((a) => ({
    name: a.animationName ?? a.constructor.name,
    state: a.playState,
    target: a.effect?.target?.className?.toString().slice(0, 50) ?? "?",
  }));
  return { hidden, anims };
});
console.log(JSON.stringify(out, null, 2));
await browser.close();
