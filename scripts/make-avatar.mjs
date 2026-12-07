import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";

/**
 * Derives /public/me-avatar.png from /public/me.png: a square crop centred on
 * the face, used by MeAvatar (chat header, messages, launcher).
 * Run with: node scripts/make-avatar.mjs
 */
const src = readFileSync("public/me.png").toString("base64");
const dataUri = `data:image/png;base64,${src}`;

const browser = await chromium.launch();
const page = await browser.newPage();

const out = await page.evaluate(async (uri) => {
  const img = new Image();
  img.src = uri;
  await img.decode();

  const W = img.naturalWidth;
  const H = img.naturalHeight;
  const side = Math.round(W * 0.65);
  const top = Math.round(H * 0.008);

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, Math.round(W / 2 - side / 2), top, side, side, 0, 0, 512, 512);
  return canvas.toDataURL("image/png");
}, dataUri);

writeFileSync("public/me-avatar.png", Buffer.from(out.split(",")[1], "base64"));
console.log("wrote public/me-avatar.png");

await browser.close();
