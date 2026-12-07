import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE ?? "http://127.0.0.1:3100";
const OUT = "docs/screenshots";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

const routes = ["/", "/projects", "/about", "/chat", "/projects/dealflow", "/quick"];

// 1. Overflow at every width.
for (const width of [390, 768, 1280, 1536]) {
  const context = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 900 } });
  const page = await context.newPage();
  for (const route of routes) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    const over = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    console.log(`${route} @${width}: overflowX=${over}`);
  }
  await context.close();
}

// 2. Hero at rest, in the intro state, and the open nav.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(4200);
  await page.screenshot({ path: `${OUT}/neon-home-rest.png` });

  await page.hover('[role="button"][aria-label^="Muhammad Abdullah"]', { force: true });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/neon-home-intro.png` });

  await page.mouse.move(5, 5);
  await page.getByRole("button", { name: /navigation/i }).click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/neon-nav-open.png` });

  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  const expanded = await page.getByRole("button", { name: /navigation/i }).getAttribute("aria-expanded");
  console.log("nav aria-expanded after Escape:", expanded);

  // Keyboard: open with Enter and check the links are reachable.
  await page.getByRole("button", { name: /navigation/i }).focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(500);
  const open = await page.getByRole("button", { name: /navigation/i }).getAttribute("aria-expanded");
  const tabbable = await page.evaluate(
    () => [...document.querySelectorAll("#nav-fan a")].filter((a) => a.tabIndex === 0).length
  );
  console.log("nav after Enter:", open, "| tabbable links:", tabbable);
  await context.close();
}

// 3. Work, about and chat.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(BASE + "/projects", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${OUT}/neon-work.png` });

  await page.goto(BASE + "/about", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${OUT}/neon-about.png` });

  await page.goto(BASE + "/chat", { waitUntil: "networkidle" });
  await page.waitForTimeout(2600);
  await page.screenshot({ path: `${OUT}/neon-chat-empty.png` });

  await page.getByLabel("Your question").fill("Which projects have you built?");
  await page.getByLabel("Send").click();
  await page.waitForFunction(
    () => document.body.innerText.includes("DealFlow") || document.body.innerText.includes("Fluxo"),
    { timeout: 40000 }
  ).catch(() => {});
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${OUT}/neon-chat-thread.png` });
  const answer = await page.evaluate(() => document.body.innerText.length);
  console.log("chat page text length:", answer);
  await context.close();
}

// 4. Mobile.
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(4200);
  await page.screenshot({ path: `${OUT}/neon-home-390.png` });
  await page.goto(BASE + "/chat", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}/neon-chat-390.png` });
  await context.close();
}

// 5. Reduced motion: gentle motion may run, nothing may stay hidden, no big movement.
{
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);
  const state = await page.evaluate(() => {
    const hidden = [...document.querySelectorAll("main *")].filter(
      (el) => getComputedStyle(el).opacity === "0" && el.getBoundingClientRect().height > 40
    ).length;
    const running = [...new Set(document.getAnimations().filter((a) => a.playState === "running").length ? ["yes"] : [])];
    return { hidden, running: running.length > 0 };
  });
  console.log("reduced motion:", JSON.stringify(state));
  await page.screenshot({ path: `${OUT}/neon-home-reduced.png` });
  await context.close();
}

await browser.close();
