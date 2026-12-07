import { chromium } from "playwright";

const BASE = process.env.BASE ?? "http://127.0.0.1:3100";
const OUT = "docs/screenshots";

const browser = await chromium.launch();

// 1. Scroll reveals + smallest font size + overflow, at 1280.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  for (const [name, path] of [
    ["work", "/projects"],
    ["about", "/about"],
    ["project", "/projects/dealflow"],
  ]) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 90));
      }
    });
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll("section, article, li, div")].filter(
        (el) => getComputedStyle(el).opacity === "0" && el.getBoundingClientRect().height > 40
      ).length
    );
    const tiny = await page.evaluate(() =>
      [...document.querySelectorAll("body *")]
        .filter((el) => el.childElementCount === 0 && (el.textContent ?? "").trim().length > 0)
        .map((el) => ({ size: parseFloat(getComputedStyle(el).fontSize), text: el.textContent.trim().slice(0, 40) }))
        .filter((e) => e.size < 12)
        .slice(0, 6)
    );
    console.log(`${name}: stillHidden=${hidden} tinyText=${JSON.stringify(tiny)}`);
    await page.screenshot({ path: `${OUT}/review-${name}-1280.png` });
  }
  await context.close();
}

// 2. Reduced motion: nothing hidden, no running animations.
{
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(BASE + "/about", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const state = await page.evaluate(() => {
    const hidden = [...document.querySelectorAll("section, article, li, div")].filter(
      (el) => getComputedStyle(el).opacity === "0" && el.getBoundingClientRect().height > 40
    ).length;
    const running = document.getAnimations().filter((a) => a.playState === "running").map((a) => a.animationName);
    return { hidden, running: [...new Set(running)] };
  });
  console.log(`reduced-motion: hidden=${state.hidden} running=${JSON.stringify(state.running)}`);
  await page.screenshot({ path: `${OUT}/review-about-reduced.png` });
  await context.close();
}

// 3. Mobile 390 layout facts.
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const facts = await page.evaluate(() => {
    const dock = document.querySelector("header nav");
    const r = dock.getBoundingClientRect();
    return { dock: { x: Math.round(r.x), w: Math.round(r.width) }, vw: innerWidth };
  });
  console.log(`mobile390 dock=${JSON.stringify(facts.dock)} vw=${facts.vw}`);
  await page.screenshot({ path: `${OUT}/review-home-390.png` });
  await context.close();
}

// 4. Chat end to end.
{
  const context = await browser.newContext({ viewport: { width: 420, height: 900 } });
  const page = await context.newPage();
  await page.goto(BASE + "/chat", { waitUntil: "networkidle" });
  await page.getByLabel("Your question").fill("Which projects has Abdullah built?");
  await page.getByLabel("Send").click();
  await page.waitForFunction(
    () => document.body.innerText.includes("DealFlow") || document.body.innerText.includes("Fluxo"),
    { timeout: 30000 }
  ).catch(() => {});
  await page.waitForTimeout(1500);
  const answer = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('[aria-live="polite"] div')];
    return nodes.map((n) => n.innerText).filter((t) => t.length > 80).pop() ?? "";
  });
  console.log(`chat answer (${answer.length} chars): ${answer.slice(0, 200).replace(/\n/g, " | ")}`);
  await page.screenshot({ path: `${OUT}/review-chat-420.png` });
  await context.close();
}

await browser.close();
