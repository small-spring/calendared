# Calendared

Open your daily, weekly, monthly, quarterly, and yearly notes from a calendar, and mark any of them with an emoji.

**[Add to Obsidian](https://community.obsidian.md/plugins/calendared)** · Desktop and mobile · Obsidian 1.13.1 or later

<img src="docs/screenshots/listing/desktop-1.png" alt="Every periodic note, calendared: today's note with breadcrumbs and a mini calendar, and a month of stickers in the sidebar calendar">

Calendared is a fork of [Periodic Notes Calendar](https://github.com/luiisca/obsidian-periodic-notes-calendar) by Luis Cadillo,
maintained separately by small-spring. Please report problems here, not to the original project.

## Installation

1. On [Calendared's page](https://community.obsidian.md/plugins/calendared) in the community directory, click
   **Add to Obsidian**. Or in Obsidian, open **Settings → Community plugins → Browse** and search for "Calendared"
   (if asked, turn on community plugins first).
2. Click **Install**, then **Enable**.
3. Click the calendar icon in the ribbon to open the calendar.

Daily and weekly notes are on at first. Turn on other periods, and pick each one's folder and template, in
**Settings → Calendared → Periodic notes**.

## Features

### Calendar

<img src="docs/screenshots/readme/calendar.png" alt="The calendar: a month with week numbers, dots for existing notes, and stickers" width="400">

- Click a day, a week number, the month, or the year to open its note, or to create it. Dots show which notes exist.
- Ctrl/Cmd-click opens it in a new tab. Right-click for more, such as duplicate and delete.
- **Open now**, at the top right and in every note's title bar, goes to the current note.

### Breadcrumbs and mini calendar

<img src="docs/screenshots/readme/breadcrumbs.png" alt="Above a daily note: breadcrumbs from the year down to the day, and the week around it" width="800">

- Above every note. Click a larger period in the breadcrumbs, or a nearby one in the mini calendar, to open its note.
- Turn each off, or show it on phones only. **Compact on desktop** makes it a small box at the top right.

### Stickers

<img src="docs/screenshots/readme/stickers.png" alt="The sticker picker on a monthly note, and stickers on days, weeks, the month, and the year in the calendar" width="700">

- Give any periodic note one emoji, from the button in its title bar or by right-clicking a date. It is saved in a
  property (`sticker` by default).
- Search emoji in English and in languages you add, such as Japanese (いいね → 👍). Each language is downloaded once
  ([Network use](#network-use)).

### Your periods, your way

<img src="docs/screenshots/readme/periods.png" alt="The settings: the five periods, each with a toggle, its format, and its folder" width="600">

- Turn each period on or off, and set its name format, folder, and template ([formats and placeholders](#reference)).
- Weeks start on Saturday, Sunday, or Monday. Week numbers follow ISO 8601.
- Quarters and years can start in any month, for a fiscal year (shown as `2026–27`), and be named after the year they
  start or end.

## Moving from another plugin

Calendared doesn't read the settings of core Daily notes, Periodic Notes, or Calendar. To see the notes you already have:

- Set each period's format and folder to the ones you used. Only notes in that folder (or a folder inside it) count.
- To rename your notes to a new format, set the new format, then follow the notice below it (or use **Migrate notes**
  at the bottom of the settings). You check the list first, and links are updated.
- Periodic Notes' weekly format `gggg-[W]ww` works, but the settings suggest `GGGG-[W]WW` to match the calendar's week
  numbers.
- If core Daily notes stays on, give it the same format and folder. Otherwise each can create its own note for the
  same day.
- Stickers from Periodic Notes Calendar (tags like `#😀` in the note) aren't read.

## Reference

<details>
<summary>Commands</summary>

| Command | What it does |
| --- | --- |
| Open today's / this week's / this month's / this quarter's / this year's note | Open (or create) the current note of that period |
| Open previous / next periodic note | Open the note before or after the open one in its period. Doesn't create notes |
| Toggle calendar interface | Open or close the calendar |
| Manage sticker / Remove sticker | Add, change, or remove the open note's sticker |

No hotkeys are set by default. Add them in **Settings → Hotkeys**.

</details>

<details>
<summary>Note name formats</summary>

The default formats are `YYYY-MM-DD`, `GGGG-[W]WW`, `YYYY-MM`, `YYYY-[Q]Q`, and `YYYY`. These tokens can be used:

| Period | Needed | Also |
| --- | --- | --- |
| Daily | `YYYY` year, `MM` month, `DD` day | `YY`, `M`, `D`, `MMM` (Oct), `MMMM` (October), `ddd` (Mon), `dddd` (Monday) |
| Weekly | `GGGG` ISO week-numbering year, `WW` ISO week | `W` |
| Monthly | `YYYY` year, `MM` month | `YY`, `M`, `MMM`, `MMMM` |
| Quarterly | `YYYY` year, `Q` quarter (1–4) | `YY` |
| Yearly | `YYYY` year | `YY` |

- Text in brackets stays as is (`[W]`). Daily notes can also use ISO week dates: `GGGG-[W]WW-E`.
- A week can span two months or years, so weekly formats can't use `YYYY` or `MM`.
- Notes named in another format don't show up.

</details>

<details>
<summary>Template placeholders</summary>

| Placeholder | Becomes |
| --- | --- |
| `{{title}}`, `{{date}}` | The note's name |
| `{{date:YYYY-MM-DD}}`, `{{title:dddd, MMMM Do YYYY}}` | The first day of the note's period, in any [Moment.js format](https://momentjs.com/docs/#/displaying/format/) (calendar years and quarters) |
| `{{time}}`, `{{currentDate}}` | The time and date now |
| `{{monday}}` … `{{sunday}}` | That day in the note's week |
| `{{date+1d}}`, `{{date-1w}}` | Shifted dates |

</details>

<details>
<summary>Colors and sticker size</summary>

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
