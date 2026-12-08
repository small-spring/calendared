// Writes English sample notes for the screenshots (December 2026, with many stickers) into the vault given as argv[2],
// in Daily/, Weekly/, Monthly/, Quarterly/ and Yearly/. Refuses to overwrite a note that exists.
// Run: node docs/screenshots/sample-notes.mjs <test vault path>   (prints the notes it wrote)
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const vault = process.argv[2];
if (!vault) throw new Error("vault path required");

const note = (sticker, body) =>
  (sticker ? `---\nsticker: ${sticker}\n---\n` : "") + body.trim() + "\n";

const notes = {
  // Daily
  "Daily/2026-11-28.md": note("🍂", "Long walk in the park. The leaves are almost gone."),
  "Daily/2026-11-30.md": note("", "Planned December."),
  "Daily/2026-12-01.md": note("🎯", "## December goals\n- Run three times a week\n- Finish the novel\n- Ship the website"),
  "Daily/2026-12-02.md": note("🏃", "5 km before work. Cold but worth it."),
  "Daily/2026-12-03.md": note("", "Quiet day. Cleaned the inbox."),
  "Daily/2026-12-04.md": note("🍜", "Ramen night with Aki and Ben."),
  "Daily/2026-12-05.md": note("📚", "Finished the novel. Five stars."),
  "Daily/2026-12-06.md": note("⛄", "First snow! Built a tiny snowman on the balcony."),
  "Daily/2026-12-07.md": note("", "Design review went well."),
  "Daily/2026-12-08.md": note(
    "🚀",
    `
## Today
- [x] Ship the new website
- [x] Send the launch email
- [ ] Reply to the first feedback
- [ ] Pick up the tree for the living room 🎄

## Notes
The website is live! Celebrated with coffee and cake with the team. ☕🍰

Next week: write a short post about what we learned.

## Coming up
- [[2026-12-12|Sat]]: Mom's birthday 🎂
- [[2026-12-18|Next Fri]]: Flight to Sapporo ✈️
`,
  ),
  "Daily/2026-12-12.md": note("🎂", "Mom's birthday. Dinner at 7."),
  "Daily/2026-12-18.md": note("✈️", "Flight to Sapporo, 10:30."),
  "Daily/2026-12-19.md": note("🎿", "Skiing!"),
  "Daily/2026-12-24.md": note("🎄", "Christmas Eve party."),
  "Daily/2026-12-25.md": note("🎁", "Gifts and a slow morning."),
  "Daily/2026-12-31.md": note("🎉", "Countdown with friends."),
  // Weekly
  "Weekly/2026-W49.md": note("💪", "## Week 49\nThree runs, one novel, one snowman."),
  "Weekly/2026-W50.md": note("✨", "## Week 50\n- Launch the website\n- Mom's birthday"),
  // Monthly / Quarterly / Yearly
  "Monthly/2026-12.md": note("🎄", "## December\nWrap up the year. Rest well."),
  "Quarterly/2026-Q4.md": note("🍁", "## Q4\nLaunch, travel, rest."),
  "Yearly/2026.md": note("🌟", "## 2026\nThe year of small habits."),
};

const made = [];
for (const [path, text] of Object.entries(notes)) {
  const full = join(vault, path);
  if (existsSync(full)) throw new Error(`already exists: ${path}`);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, text);
  made.push(path);
}
console.log(made.join("\n"));
