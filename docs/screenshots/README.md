# スクリーンショットの置き場所

使う人に見せる画像を置く。コミュニティの一覧のページに上げる見出し付きの絵（`listing/`）と、そこから切り出した
ルートの [README.md](../../README.md) の機能ごとの絵（`readme/`）がある。README は冒頭で `listing/desktop-1.png` も使う
（名前を変えたら README も直す）。どれも PNG で、個人的なノートの名前や中身が写らないようにする。

## 一覧に上げるもの（listing/）

一覧の管理画面（Edit listing）の「Screenshots」と「Mobile screenshots」に、手で上げる。一覧のページでは、見る画面の幅で出し分けられる
（PC の幅では Screenshots、スマホの幅では Mobile screenshots）。PC の幅では横に流れる帯に 2 枚ずつ見えるので、最初の 2 枚がいちばん大事。
なぜ見出し付きの絵にしたかは [ADR-0059](../adr/0059-listing-screenshots-with-headlines.md)。

| ファイル | 見出し | 中身 |
| --- | --- | --- |
| `desktop-1.png` | Every periodic note, **calendared.** | 窓全体。今日のノートと、ステッカーでいっぱいの月 |
| `desktop-2.png` | **Emoji** for any period. | 月のノートでステッカーを選ぶところ。カレンダーに日・週・月・年のステッカー |
| `desktop-3.png` | Day to year, **one click** away. | パンくずとミニカレンダーを大きく |
| `desktop-4.png` | Daily to yearly, **your way.** | 設定の、周期ごとのオン・オフ |
| `desktop-5.png` | On your **phone**, too. | スマホの画面 2 つ |
| `mobile-1.png` | Every periodic note, **calendared.** | スマホのカレンダー |
| `mobile-2.png` | Day to year, **one click** away. | スマホのノートの上のパンくず |
| `mobile-3.png` | Emoji in **your language.** | ステッカーの画面で「猫」と探したところ |

- 大きさ: 一覧のおすすめは PC が 1200×800（3:2）、スマホが 900×1600（9:16）、5 MB まで、それぞれ 5 枚まで。
  PC は細かく見えるよう倍の 2400×1600 にした
- 見出し: 短く、正確に（例: ステッカーは日だけでなくどの周期にも付くので「any period」）。下に説明の 1 行は付けない。
  大事な言葉（太字のところ）を紫（`#7b5cf0`）にする
- 作り方: 撮った画面（下の「撮り直すとき」）を、[listing-slides.mjs](listing-slides.mjs) が見出しと組み合わせる。
  HTML で組んで、Mac の Chrome をヘッドレスで動かして PNG にする。切り出す場所と倍率はスクリプトの中にある

  ```bash
  node docs/screenshots/listing-slides.mjs <撮った画面のフォルダ>
  ```

## README の機能ごとの絵（readme/）

README の Features で、機能ごとの小見出しの下に 1 枚ずつ見せる。一覧の絵から、見出しと背景を除いて切り出したもの（大きさはそのまま）。
一覧の絵を作り直したら、続けて [readme-images.mjs](readme-images.mjs) を実行する（切り出す場所はスクリプトの中。
listing-slides.mjs と同じく Chrome を使い、別の Chrome を使うなら `CHROME` に入れる）。

```bash
node docs/screenshots/readme-images.mjs
```

| ファイル | 切り出し元 | 中身 |
| --- | --- | --- |
| `calendar.png` | `desktop-1.png` | カレンダーのペイン |
| `breadcrumbs.png` | `desktop-3.png` | 見出しバーと、パンくずとミニカレンダー |
| `stickers.png` | `desktop-2.png` | 月のノートのステッカーの画面と、ステッカーの付いたカレンダー（タブの行を除く） |
| `periods.png` | `desktop-4.png` | 設定の Periodic notes（周期ごとの行） |

Open now は小さなボタンだけなので、節を分けずに Calendar の節に書いている（カレンダーの絵の右上にボタンが写っている）。

## 撮り直すとき

2026-12-08 にはこうした（それより前の、README だけに載せていた画像は、この日に消した）。

- 試しの Vault の設定（`.obsidian/plugins/calendared/data.json`、`app.json`、`appearance.json`）を、作業用のフォルダに写して控える
- 見本ノート: [sample-notes.mjs](sample-notes.mjs) で、英語の見本ノート（2026 年 12 月。日のノートにステッカーを十個ほど、
  週・月・四半期・年のノートにも）を `Daily/` などに作り、設定のフォルダをそこに向ける。今日のノートは、チェックリスト・短い日記・
  先の日のノートへのリンクにして、内容で窓の高さがだいたい埋まるようにした。
  2026-12-08 の見本ノートは試しの Vault に残してあり、設定もそこを向いている（スクリプトは、ある見本ノートを上書きしない）
- 英語にする: 設定の Calendar language を English にする。Obsidian の表示言語は全部の Vault で共通の 1 つ
  （`localStorage` の `language`）で、窓を開いたときに読まれる。`localStorage.setItem('language','en')` のあと、試しの Vault の窓だけ
  `obsidian command vault=<試しの Vault> id=app:reload` で開き直し、すぐ `'ja'` に戻すと、ほかの Vault を変えずにその窓だけ英語になる
  （試しの Vault の窓は、2026-12-08 から英語のまま）。ステッカーの画面の言葉は、開くたびに `language` を読むので、
  `'en'` にしてプラグインを読み直し（`obsidian plugin:reload`）、画面を開いてから `'ja'` に戻す
- ステッカーの画面の「Frequently used」は、ふだん使った絵文字が出る。これも全部の Vault で共通（`localStorage` の `emoji-mart.frequently`）。
  楽しい絵文字に入れ替えるなら、もとの値を控えてから入れ替え、窓を開き直す（絵文字の部品は窓を開いたときに一度だけ読む）。撮ったら戻す
- 写らないようにするもの: 「文書内のプロパティ」を隠し（`app.vault.setConfig('propertiesInDocument','hidden')`）、ノートは読み取り表示にする。
  試しの Vault に元からあるノートと状態バーは、CSS スニペットで隠す:

  ```css
  .nav-files-container .tree-item:has(> .tree-item-self:is([data-path="templates"], [data-path$=".md"]:not([data-path*="/"]))) { display: none; }
  .status-bar { display: none; }
  ```

  設定の画面は、コアの Daily notes が入っていると注意書きが出るので、撮るあいだだけ切り、プラグインを読み直してから開く
- 窓: 横長（1238×800）にし、左のサイドバーを 250、右を 400 の幅にした（`app.workspace.leftSplit.setSize(250)` など）。
  ステッカーの画面は、`obsidian command id=calendared:manage-sticker` で開き、`#sticker-picker` の `style.left`・`style.top` で
  ノートの空いたところへ動かした（カレンダーが隠れないように）
- スマホ: `obsidian dev:mobile on`（窓が開き直される）のあと、窓を 450×800 にする（`require('electron').remote.getCurrentWindow().setSize(450,800)`）。
  撮ると 900×1600 になる。カレンダーは `app.workspace.revealLeaf` で右から出す
- 撮る: `obsidian dev:screenshot` で窓全体を撮る。設定の画面は別の窓なので、`capturePage()` で撮る（[development.md](../guides/development.md) の
  「Obsidian で確かめる」）。テーマを変えた直後は描き変わりの途中が写ることがあるので、1〜2 秒待ってから撮る
- 撮り終えたら、ほかの Vault にも効くもの（`language`、`emoji-mart.frequently`）が戻っているかを確かめる。
  試しの Vault の設定（プロパティの表示、スニペット、コアの Daily notes、窓の大きさ）も戻す
