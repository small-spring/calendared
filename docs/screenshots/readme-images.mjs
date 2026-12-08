// Crops the README's feature pictures (readme/) out of the listing screenshots (listing/), so they follow a re-shoot.
// Run after listing-slides.mjs: node docs/screenshots/readme-images.mjs
// Uses Chrome as listing-slides.mjs does; set CHROME to use another build.
import { writeFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const listing = join(here, "listing");
const out = join(here, "readme");
mkdirSync(out, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "calendared-readme-"));
process.on("exit", () => rmSync(work, { recursive: true, force: true }));
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// A part of a listing picture, in its pixels (2400×1600), copied at full size.
function crop(name, { file, x, y, w, h }) {
  const html = join(work, `${name}.html`); // the page goes to a temporary folder, only the PNG to out
  writeFileSync(html, `<!DOCTYPE html><html><head><style>
  html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}
  img{display:block;transform:translate(${-x}px,${-y}px)}
  </style></head><body><img src="file://${join(listing, file)}"></body></html>`);
  execFileSync(CHROME, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=1", `--window-size=${w},${h}`,
    `--screenshot=${join(out, `${name}.png`)}`, `file://${html}`,
  ], { stdio: "ignore" });
  console.log(name);
}

// The calendar pane of the whole window
crop("calendar", { file: "desktop-1.png", x: 1574, y: 420, w: 660, h: 620 });
// Breadcrumbs and the mini calendar, under the note's title bar
crop("breadcrumbs", { file: "desktop-3.png", x: 168, y: 360, w: 2068, h: 400 });
// The sticker picker on a monthly note, and the calendar with stickers (without the tab row)
crop("stickers", { file: "desktop-2.png", x: 168, y: 430, w: 2068, h: 1140 });
// The periods in the settings
crop("periods", { file: "desktop-4.png", x: 692, y: 560, w: 1540, h: 1000 });
