# Calendared

One calendar for your daily, weekly, monthly, quarterly, and yearly notes.
Jump from a day to its year in one click, and mark any note with an emoji.

**[Add to Obsidian](https://community.obsidian.md/plugins/calendared)** · Desktop and mobile · Obsidian 1.13.1 or later<br>
Using Periodic Notes, Calendar, or core Daily notes? [Your notes can stay where they are.](#coming-from-another-plugin)

<img src="docs/screenshots/ui-guide.png" alt="The parts of the screen: breadcrumbs and a mini calendar above the note, the sticker button and Open now in its tab title bar, and the calendar in the sidebar with another Open now at its top right">

Click a day, week, month, or year in the calendar to open its note, or to create it. Dots show which notes exist.

## Features

### The calendar

The calendar in the sidebar follows the note you have open. **Open now** goes back to now.

<details>
<summary><b>More about the calendar</b></summary>

- Click a date, a week number, the month, or the year to open its note, or to create it (you are asked first unless
  **Confirm before creating notes** is off). Ctrl/Cmd-click opens it in a new tab.
- Right-click a date to open it in a new tab or to the right, duplicate, delete, create, or set its sticker.
- Hover a date with Ctrl/Cmd held to preview it (set in the core plugin **Page preview**, source "Calendared").
- The calendar follows the open note and highlights it (and its week, with weekly notes on).
  **Open now** at the top right goes back to now. It is also in every note's tab title bar.
- With days and weeks both off, it shows months or years.
- **Calendar language** sets the month and weekday names here and above notes. Note names keep Obsidian's language.

</details>

### Breadcrumbs and mini calendar

<img src="docs/screenshots/listing/desktop-3.png" alt="Day to year, one click away: breadcrumbs and a mini calendar above a daily note">

Breadcrumbs and a mini calendar sit above every periodic note. Click a larger period to open its note, or a nearby one
to move.

<details>
<summary><b>More about breadcrumbs and the mini calendar</b></summary>

```
            2026 › Q4 › Oct › W44 › 30th            ← breadcrumbs
‹   Mon 27   Tue 28   Wed 29  [Thu 30]  Fri 31   Sat 1   Sun 2   ›   ← mini calendar
```

- **Breadcrumbs**: Click a larger period to open its note. A week belongs to the month, quarter, and year of its Thursday;
  a quarter, to the year of its second month.
- **Mini calendar**: The notes around the open one in the same period, with dots and stickers. ‹ › look further.
  For daily notes, **Days for daily notes** picks the calendar week or three days on each side.
- Each can be turned off, shown on phones only, or shown on other notes too (where they show "now").
  **Compact on desktop** makes the strip a small box at the top right.

</details>

### Stickers

<img src="docs/screenshots/listing/desktop-2.png" alt="Emoji for any period: the sticker picker on a monthly note, and stickers on days, weeks, the month, and the year">

Give any periodic note one emoji. It is saved in a property (`sticker: 🚀`), so it stays with the note.

<details>
<summary><b>More about stickers</b></summary>

- A note has at most one sticker, in a property (`sticker` by default, set by **Sticker property**). Writing
  `sticker: 🎉` yourself works too. `tags`, `aliases`, and `cssclasses` can't be used.
- Add one from the sticker button, the command **Manage sticker**, or by right-clicking a date. Remove it with the
  picker's trash button or **Remove sticker**.
- Stickers show on the calendar, its month and year titles, and the mini calendar.
- Emoji search is in English, plus up to 20 languages you add under **Emoji search languages**
  (Japanese: いいね → 👍). Each is downloaded once ([Network use](#network-use)).
- After changing **Sticker property**, the settings offer to move the stickers to the new property.

</details>

### Daily to yearly, your way

<img src="docs/screenshots/listing/desktop-4.png" alt="Daily to yearly, your way: each period turned on or off in the settings">

Turn each period on or off, with its own name format, folder, and template. Weeks start on Saturday, Sunday, or Monday.
Quarters and years can start in any month, for fiscal years.

<details>
<summary><b>Note names and weeks</b></summary>

The default formats are `YYYY-MM-DD`, `GGGG-[W]WW`, `YYYY-MM`, `YYYY-[Q]Q`, and `YYYY`. These tokens can be used:

| Period | Needed | Also |
| --- | --- | --- |
| Daily | `YYYY` year, `MM` month, `DD` day | `YY`, `M`, `D`, `MMM` (Oct), `MMMM` (October), `ddd` (Mon), `dddd` (Monday) |
| Weekly | `GGGG` ISO week-numbering year, `WW` ISO week | `W` |
| Monthly | `YYYY` year, `MM` month | `YY`, `M`, `MMM`, `MMMM` |
| Quarterly | `YYYY` year, `Q` quarter (1–4) | `YY` |
| Yearly | `YYYY` year | `YY` |

- Text in brackets stays as is (`[W]`). Daily notes can also use ISO week dates: `GGGG-[W]WW-E`.
- A format can only use the tokens of periods that contain the whole period: a week can span two months or years, so
  weekly formats can't use `YYYY` or `MM`.
- Notes are found by their format; notes named otherwise don't show up. After changing a format, the settings offer to
  rename the old notes (you check the list first; links are updated; back up before large changes).
- While a format is invalid or empty, new notes of that period aren't created (a notice says so). Closing the settings
  puts it back to the default.
- Weeks start on Saturday, Sunday, or Monday (**Week starts on**). Week numbers are always ISO 8601.

</details>

<details>
<summary><b>Fiscal quarters and years</b></summary>

**Starts in**, on the Quarterly notes and Yearly notes pages, sets the month each starts in (separately).

- With May, Q1 is May to July, and May 2026 to April 2027 is one year, shown as `2026–27`.
- **Year in names** picks the year it starts (`2026`) or ends (`2027`). Starting in May and named after the end,
  `[FY]YYYY-[Q]Q` names February to April 2027 `FY2027-Q4`.
- Changing the month doesn't rename existing notes. Daily and monthly notes keep the calendar year.

</details>

<details>
<summary><b>Templates</b></summary>

Pick a template file for each period (moving or renaming it in Obsidian updates the setting). If the file is gone, new
notes start empty with a notice. These placeholders are replaced when a note is created:

| Placeholder | Becomes |
| --- | --- |
| `{{title}}`, `{{date}}` | The note's name. With a format, the first day of its period |
| `{{time}}`, `{{currentDate}}` | The time and date now |
| `{{monday}}` … `{{sunday}}` | That day in the note's week |
| `{{date+1d}}`, `{{date-1w}}` | Shifted dates |
| `{{date:YYYY-MM-DD}}`, `{{title:dddd, MMMM Do YYYY}}` | Any [Moment.js format](https://momentjs.com/docs/#/displaying/format/) (calendar years and quarters) |

</details>

### On your phone

<p>
  <img src="docs/screenshots/listing/mobile-1.png" alt="The calendar on a phone" width="32%">
  <img src="docs/screenshots/listing/mobile-2.png" alt="Breadcrumbs and a mini calendar on a phone" width="32%">
  <img src="docs/screenshots/listing/mobile-3.png" alt="Searching emoji in Japanese on a phone" width="32%">
</p>

Works on phones, too. Search emoji in English and up to 20 more languages.

### More

<details>
<summary><b>Commands and hotkeys</b></summary>

| Command | What it does |
| --- | --- |
| Open today's / this week's / this month's / this quarter's / this year's note | Open (or create) the current note of that period |
| Open previous / next periodic note | Open the note before or after the open one in its period. Doesn't create notes |
| Toggle calendar interface | Open or close the calendar |
| Manage sticker / Remove sticker | Add, change, or remove the open note's sticker |

No hotkeys are set by default. For example, in **Settings → Hotkeys**: Cmd/Ctrl+D for today's note, Cmd/Ctrl+← / → for
the previous / next note (this replaces moving to the line's start / end in the editor), Cmd/Ctrl+M for this month's note.

</details>

<details>
<summary><b>Colors and sticker size</b></summary>

Use a [CSS snippet](https://help.obsidian.md/Extending+Obsidian/CSS+snippets):

```css
#pnc-container,  /* the calendar */
.calendared-nav { /* the breadcrumbs and mini calendar */
  --color-dot: var(--text-muted);
  --color-arrow: var(--text-muted);
  --color-text-today: var(--interactive-accent);
  --color-text-header-title: var(--text-normal);
  --color-text-table-header: var(--text-muted);
  --color-background-weekend: transparent;
  /* also --color-text-<period>-bttn and --color-background-<period>-bttn, for day, week, month, quarter, year */
  --calendared-sticker-size: 16px;
}
```

</details>

## Ideas

- **Weekly review**: From any day's note, click its week in the breadcrumbs.
- **Mood or habit log**: A sticker per day, and the month at a glance.
- **Fiscal year**: Quarterly and yearly notes that start in April.

## Getting started

1. In Obsidian, open **Settings → Community plugins → Browse**, search for "Calendared", and install and enable it
   (the first time, turn off **Restricted mode**).
2. In **Settings → Calendared → Periodic notes**, turn on the periods you use (daily and weekly are on at first).
   Click one to set its format, folder, and template. Create the folder in Obsidian first.
3. Click the calendar icon in the ribbon, then click today. After you confirm, your first daily note opens.
4. Click the sticker button (😊+) in the note's tab title bar to give it an emoji.

## Coming from another plugin

Your notes can stay where they are. Calendared has its own settings, so point it at them:

- **Periodic Notes, Calendar, or core Daily notes**: For each period, enter the format and folder you used.
  Under the format, the settings show how many of your notes it reads.
- **Notes in year or month folders** (like `Daily/2026/2026-12-08.md`): Put the folders in the format
  (`YYYY/YYYY-MM-DD`). The calendar looks for each note at the folder plus the name the format writes.
- **Weekly notes named like `gggg-[W]ww`** (Periodic Notes' default): They work. The settings offer `GGGG-[W]WW`, which
  matches the calendar's ISO week numbers, and can rename your notes to it.
- **Core Daily notes**: If you keep it on (some plugins, such as Day Planner, read its settings), give it the same format
  and folder. Otherwise each can create its own note for the same day.
- **Periodic Notes Calendar** (the plugin Calendared is based on): Its stickers were tags like `#😀` in the note, which
  Calendared doesn't read. Add them again, or write `sticker: 😀` in the note's properties.

## FAQ

**My notes don't show up on the calendar.** The calendar looks for each note at the period's folder plus the name the
format writes, exactly. If your notes are in year or month folders, put those in the format (`YYYY/MM/YYYY-MM-DD`).

**Week numbers differ from my old notes.** Calendared always numbers weeks by ISO 8601, whichever day your week starts on.
Formats with `gggg` or `ww` can number weeks differently around New Year; the settings warn about this.

**How do I open the calendar again?** Click the calendar icon in the ribbon, or run **Calendared: Toggle calendar interface**.

**Does it go online?** Only when you add an emoji search language ([Network use](#network-use)).

## Network use

Calendared goes online only when you add a language under **Emoji search languages**. It downloads that language's
keywords from this repository, through jsDelivr (`cdn.jsdelivr.net`) or GitHub (`raw.githubusercontent.com`), and keeps
them in the plugin's folder. Only the language is sent.

If the download fails (for example, a network blocks both), clone this repository and run
`npm run emoji-language -- ja "/path/to/your/vault"` (with your language; needs [Node.js](https://nodejs.org/)), then restart Obsidian.

## Credits and license

Calendared is a fork of [Periodic Notes Calendar](https://github.com/luiisca/obsidian-periodic-notes-calendar),
maintained separately by small-spring. Please [report problems here](https://github.com/small-spring/calendared/issues),
not to the original project.

- Based on Periodic Notes Calendar v1.2.1 by Luis Cadillo ([luiisca](https://github.com/luiisca)), the original author
  and a contributor to Calendared. Thank you.
- Listing in the Obsidian community directory was asked of the original author on 2026-11-04 in
  [luiisca/obsidian-periodic-notes-calendar#93](https://github.com/luiisca/obsidian-periodic-notes-calendar/issues/93).
  With no reply in 30 days and no update to the original since February 2026, Calendared is listed under the fork
  provision of [Obsidian's developer policies](https://docs.obsidian.md/community-directory/developer-policies#Forks).
  Concerns are welcome on that issue.
- Modified by [small-spring](https://github.com/small-spring) since 2026-10-28. Every change and its date is in the git history.
  The changes up to 2026-11-02 are also listed in [docs/archive/customizations.md](docs/archive/customizations.md) (Japanese).
- Most of the code is written by Claude (Anthropic's AI) using Claude Code, directed and reviewed by small-spring.
- Licensed under the [GNU General Public License v3.0](LICENSE), same as the original.
- Third-party components bundled in `main.js`: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The emoji search keywords
  are made from [Unicode CLDR](https://cldr.unicode.org/) data ([data/emoji-keywords/](data/emoji-keywords/)).
- Documents for development (Japanese): [docs/README.md](docs/README.md)
