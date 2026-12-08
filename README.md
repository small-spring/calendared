# Calendared

Open your daily, weekly, monthly, quarterly, and yearly notes from a calendar, and mark any of them with an emoji.

**[Add to Obsidian](https://community.obsidian.md/plugins/calendared)** · Desktop and mobile · Obsidian 1.13.1 or later

<img src="docs/screenshots/listing/desktop-1.png" alt="Every periodic note, calendared: today's note with breadcrumbs and a mini calendar, and a month of stickers in the sidebar calendar">

## Features

- **[Calendar](#the-calendar)**: Click a day, week, month, or year to open its note. Dots show which notes exist.
- **[Breadcrumbs and mini calendar](#breadcrumbs-and-mini-calendar)**: Above every note. Go from a day to its week,
  month, quarter, or year in one click.
- **[Stickers](#stickers)**: One emoji for any periodic note, saved as a property. Search emoji in your language.
- **[Your periods, your way](#note-names-and-weeks)**: Turn each period on or off, with its own name format, folder,
  and [template](#templates). Weeks start on Saturday, Sunday, or Monday.
  [Quarters and years](#fiscal-quarters-and-years) can start in any month.
- **Open now**: One button to the current note.

<p>
  <img src="docs/screenshots/listing/desktop-2.png" alt="Emoji for any period: the sticker picker on a monthly note" width="49%">
  <img src="docs/screenshots/listing/desktop-3.png" alt="Day to year, one click away: breadcrumbs and the mini calendar" width="49%">
</p>

Calendared is a fork of [Periodic Notes Calendar](https://github.com/luiisca/obsidian-periodic-notes-calendar) by Luis Cadillo,
maintained separately by small-spring. Please report problems here, not to the original project.

## Coming from another plugin

Calendared has its own settings. It doesn't read those of core Daily notes, Periodic Notes, or Calendar. To see the
notes you already have:

- Set each period's format and folder to the ones you used. Only notes in that folder (or a folder inside it) count.
- Formats use the same tokens as core Daily notes and Periodic Notes. A weekly format with locale weeks, like
  Periodic Notes' `gggg-[W]ww`, works, but the settings suggest `GGGG-[W]WW` to match the calendar's ISO week numbers.
- If core Daily notes stays on, give it the same format and folder (some plugins, such as Day Planner, read its
  settings). Otherwise each can create its own note for the same day.
- Stickers from Periodic Notes Calendar (tags like `#😀` in the note) aren't read. Calendared keeps them in a property.

## Getting started

1. In Obsidian, open **Settings → Community plugins → Browse**, search for "Calendared", and install and enable it
   (the first time, turn off **Restricted mode**).
2. In **Settings → Calendared → Periodic notes**, turn on the periods you use (daily and weekly are on at first).
   Click one to set its format, folder, and template. Create the folder in Obsidian first.
3. Open the calendar from the calendar icon in the ribbon, and click a date to open or create its note.
4. Click the sticker button (😊+) in a note's tab title bar to give it an emoji.

## Guide

### The calendar

- Click a date, a week number, the month, or the year to open its note, or to create it (you are asked first unless
  **Confirm before creating notes** is off). Ctrl/Cmd-click opens it in a new tab.
- Right-click a date to open it in a new tab or to the right, duplicate, delete, create, or set its sticker.
- Hover a date with Ctrl/Cmd held to preview it (set in the core plugin **Page preview**, source "Calendared").
- The calendar follows the open note and highlights it (and its week, with weekly notes on).
  **Open now** at the top right goes back to now. It is also in every note's tab title bar.
- With days and weeks both off, it shows months or years.
- **Calendar language** sets the month and weekday names here and above notes. Note names keep Obsidian's language.

### Breadcrumbs and mini calendar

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

### Stickers

- A note has at most one sticker, in a property (`sticker` by default, set by **Sticker property**). Writing
  `sticker: 🎉` yourself works too. `tags`, `aliases`, and `cssclasses` can't be used.
- Add one from the sticker button, the command **Manage sticker**, or by right-clicking a date. Remove it with the
  picker's trash button or **Remove sticker**.
- Stickers show on the calendar, its month and year titles, and the mini calendar.
- Emoji search is in English, plus up to 20 languages you add under **Emoji search languages**
  (Japanese: いいね → 👍). Each is downloaded once ([Network use](#network-use)).
- After changing **Sticker property**, the settings offer to move the stickers to the new property.

### Commands and hotkeys

| Command | What it does |
| --- | --- |
| Open today's / this week's / this month's / this quarter's / this year's note | Open (or create) the current note of that period |
| Open previous / next periodic note | Open the note before or after the open one in its period. Doesn't create notes |
| Toggle calendar interface | Open or close the calendar |
| Manage sticker / Remove sticker | Add, change, or remove the open note's sticker |

No hotkeys are set by default. For example, in **Settings → Hotkeys**: Cmd/Ctrl+D for today's note, Cmd/Ctrl+← / → for
the previous / next note (this replaces moving to the line's start / end in the editor), Cmd/Ctrl+M for this month's note.

### Note names and weeks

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

### Fiscal quarters and years

**Starts in**, on the Quarterly notes and Yearly notes pages, sets the month each starts in (separately).

- With May, Q1 is May to July, and May 2026 to April 2027 is one year, shown as `2026–27`.
- **Year in names** picks the year it starts (`2026`) or ends (`2027`). Starting in May and named after the end,
  `[FY]YYYY-[Q]Q` names February to April 2027 `FY2027-Q4`.
- Changing the month doesn't rename existing notes. Daily and monthly notes keep the calendar year.

### Templates

Pick a template file for each period (moving or renaming it in Obsidian updates the setting). If the file is gone, new
notes start empty with a notice. These placeholders are replaced when a note is created:

| Placeholder | Becomes |
| --- | --- |
| `{{title}}`, `{{date}}` | The note's name. With a format, the first day of its period |
| `{{time}}`, `{{currentDate}}` | The time and date now |
| `{{monday}}` … `{{sunday}}` | That day in the note's week |
| `{{date+1d}}`, `{{date-1w}}` | Shifted dates |
| `{{date:YYYY-MM-DD}}`, `{{title:dddd, MMMM Do YYYY}}` | Any [Moment.js format](https://momentjs.com/docs/#/displaying/format/) (calendar years and quarters) |

### Colors and sticker size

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

## Network use

Calendared goes online only when you add a language under **Emoji search languages**. It downloads that language's
keywords from this repository, through jsDelivr (`cdn.jsdelivr.net`) or GitHub (`raw.githubusercontent.com`), and keeps
them in the plugin's folder. Only the language is sent.

If the download fails (for example, a network blocks both), clone this repository and run
`npm run emoji-language -- ja "/path/to/your/vault"` (with your language; needs [Node.js](https://nodejs.org/)), then restart Obsidian.

## Credits and license

- Based on [Periodic Notes Calendar](https://github.com/luiisca/obsidian-periodic-notes-calendar) v1.2.1 by
  Luis Cadillo ([luiisca](https://github.com/luiisca)), the original author and a contributor to Calendared. Thank you.
- Permission to list Calendared in the Obsidian community directory was asked of the original author on 2026-11-04 in
  [luiisca/obsidian-periodic-notes-calendar#93](https://github.com/luiisca/obsidian-periodic-notes-calendar/issues/93).
  There was no reply within 30 days, and the original had not been updated since February 2026, so Calendared is submitted
  under the fork provision of [Obsidian's developer policies](https://docs.obsidian.md/community-directory/developer-policies#Forks).
  Any concerns are welcome on that issue.
- Modified by [small-spring](https://github.com/small-spring) since 2026-10-28. Every change and its date is in the git history.
  The changes up to 2026-11-02 are also listed in [docs/archive/customizations.md](docs/archive/customizations.md) (Japanese).
- Most of the code is written by Claude (Anthropic's AI) using Claude Code, directed and reviewed by small-spring.
- Licensed under the [GNU General Public License v3.0](LICENSE), same as the original.
- Third-party components bundled in `main.js`: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The emoji search keywords
  are made from [Unicode CLDR](https://cldr.unicode.org/) data ([data/emoji-keywords/](data/emoji-keywords/)).
- Documents for development (Japanese): [docs/README.md](docs/README.md)
