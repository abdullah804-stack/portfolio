import { chromium } from "playwright";

const BASE = process.env.BASE ?? "http://127.0.0.1:3100";
const PREFIX = process.env.PREFIX ?? "after";
const OUT = "docs/screenshots";

const browser = await chromium.launch();

async function shot(name, path, width, height, act) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  if (act) await act(page);
  await page.screenshot({ path: `${OUT}/${PREFIX}-${name}.png` });
  await context.close();
}

await shot("home-1280", "/", 1280, 900);
await shot("work-1280", "/projects", 1280, 900);
await shot("project-1280", "/projects/dealflow", 1280, 900);
await shot("about-1280", "/about", 1280, 900);
await shot("chat-1280", "/chat", 1280, 900, async (page) => {
  await page.getByLabel("Your question").fill("Which projects has Abdullah built?");
  await page.getByLabel("Send").click();
  await page.waitForTimeout(6000);
});
await shot("home-390", "/", 390, 844);

await browser.close();
