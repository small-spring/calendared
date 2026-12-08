// Builds the community listing screenshots (listing/): one HTML page per slide, rendered to PNG by headless Chrome.
// Run: node docs/screenshots/listing-slides.mjs <raw shots dir> [out dir]
// The raw shots (A-today.png, B-picker.png, D-settings.png, M1-note.png, M2-calendar.png, M3-search.png)
// are taken in Obsidian as README.md in this folder says; the out dir defaults to listing/ next to this file.
import { writeFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

if (!process.argv[2]) throw new Error("raw shots dir required");
const raw = resolve(process.argv[2]);
const out = resolve(process.argv[3] ?? join(dirname(fileURLToPath(import.meta.url)), "listing"));
mkdirSync(out, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "calendared-slides-"));
process.on("exit", () => rmSync(work, { recursive: true, force: true }));
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// A crop of a raw shot, in the shot's logical pixels (raw PNGs are 2x), drawn at `scale`.
// natW: the shot's logical width. x, y, w, h: the crop. radius: corner radius.
function shot({ file, natW, x, y, w, h, scale, left, top, radius = 14, extraStyle = "" }) {
  return `<div class="shot" style="left:${left}px;top:${top}px;width:${w * scale}px;height:${h * scale}px;border-radius:${radius}px;${extraStyle}">
    <img src="file://${join(raw, file)}" style="width:${natW * scale}px;transform:translate(${-x * scale}px,${-y * scale}px)">
  </div>`;
}

function page({ width, height, headline, accent, fontSize, padLeft, padTop, body }) {
  const h = headline.replace(accent, `<span class="accent">${accent}</span>`);
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden}
  body{position:relative;font-family:-apple-system,"SF Pro Display","Helvetica Neue",sans-serif;
    background:radial-gradient(120% 90% at 0% 0%,#efe8ff 0%,rgba(239,232,255,0) 60%),
               radial-gradient(90% 80% at 100% 100%,#ffe9f6 0%,rgba(255,233,246,0) 60%),#fbfaff}
  h1{position:absolute;left:${padLeft}px;top:${padTop}px;margin:0;font-size:${fontSize}px;line-height:1.1;
    font-weight:750;letter-spacing:-0.02em;color:#1d1b26}
  .accent{color:#7b5cf0}
  .shot{position:absolute;overflow:hidden;background:#fff;
    box-shadow:0 28px 70px rgba(70,45,140,.20),0 2px 8px rgba(70,45,140,.08);outline:1px solid rgba(30,20,60,.08)}
  .shot img{display:block;transform-origin:0 0}
  </style></head><body><h1>${h}</h1>${body}</body></html>`;
}

function render(name, { width, height, ...rest }) {
  const html = join(work, `${name}.html`); // the page goes to a temporary folder, only the PNG to out
  writeFileSync(html, page({ width, height, ...rest }));
  execFileSync(CHROME, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=2", `--window-size=${width},${height}`,
    `--screenshot=${join(out, `${name}.png`)}`, `file://${html}`,
  ], { stdio: "ignore" });
  console.log(name);
}

const desk = { width: 1200, height: 800, fontSize: 54, padLeft: 80, padTop: 60 };
const phone = { width: 450, height: 800, fontSize: 31, padLeft: 40, padTop: 60 };

// 1. The whole window: today's note and a month of stickers
render("desktop-1", { ...desk, headline: "Every periodic note, calendared.", accent: "calendared.",
  body: shot({ file: "A-today.png", natW: 1238, x: 0, y: 0, w: 1238, h: 760, scale: 0.84, left: 80, top: 170 }) });

// 2. The sticker picker on a monthly note, the calendar showing stickers on days, weeks, the month and the year
render("desktop-2", { ...desk, headline: "Emoji for any period.", accent: "Emoji",
  body: shot({ file: "B-picker.png", natW: 1238, x: 295, y: 0, w: 943, h: 600, scale: 1.105, left: 80, top: 170 }) });

// 3. Breadcrumbs and the mini calendar, close up
render("desktop-3", { ...desk, headline: "Day to year, one click away.", accent: "one click",
  body: shot({ file: "A-today.png", natW: 1238, x: 295, y: 36, w: 543, h: 400, scale: 1.92, left: 80, top: 170 }) });

// 4. The periods in the settings
render("desktop-4", { ...desk, headline: "Daily to yearly, your way.", accent: "your way.",
  body: shot({ file: "D-settings.png", natW: 900, x: 0, y: 30, w: 900, h: 670, scale: 1.155, left: 80, top: 170 }) });

// 5. Two phones
const ph = (file, left) => shot({ file, natW: 450, x: 0, y: 0, w: 450, h: 800, scale: 0.74, left, top: 180, radius: 40 });
render("desktop-5", { ...desk, headline: "On your phone, too.", accent: "phone",
  body: ph("M2-calendar.png", 600 - 333 - 24) + ph("M1-note.png", 600 + 24) });

// Mobile (9:16)
const mob = (file) => shot({ file, natW: 450, x: 0, y: 0, w: 450, h: 800, scale: 0.8, left: 45, top: 170, radius: 30 });
render("mobile-1", { ...phone, headline: "Every periodic note, calendared.", accent: "calendared.", body: mob("M2-calendar.png") });
render("mobile-2", { ...phone, headline: "Day to year, one click away.", accent: "one click", body: mob("M1-note.png") });
render("mobile-3", { ...phone, headline: "Emoji in your language.", accent: "your language.", body: mob("M3-search.png") });
