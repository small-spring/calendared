# スクリーンショットの置き場所

使う人に見せる画像を置く。コミュニティの一覧のページに上げる見出し付きの絵（`listing/`）と、画面の各部分の名前を書き込んだ絵（`ui-guide.png`、日本語版は `ui-guide-ja.png`）がある。
ルートの [README.md](../../README.md) は `listing/` の `desktop-1.png`〜`desktop-4.png` と `mobile-1.png`〜`mobile-3.png`、Guide の節の頭で `ui-guide.png` を使う（名前を変えたら README も直す）。
どれも PNG で、個人的なノートの名前や中身が写らないようにする。

## 画面の各部分の名前（ui-guide.png・ui-guide-ja.png）

窓の画面の外に、絵文字のボタン（Sticker button）・Open now・パンくず・ミニカレンダー・カレンダーの名前と働きを書き、細い線で指したもの。
英語版（`ui-guide.png`）はルートの README の Guide の節で使う。日本語版（`ui-guide-ja.png`）は note などに使う。2026-12-09 に作った。

形の決まり（説明画像のデザインの原則と、Apple のユーザガイドなどの実例を調べて決めた）:

- 名前と説明は画面の外に置き、1 行で「名前 説明」と書く。太字は名前だけで、説明は薄い灰色。字は画面の中の字と同じくらい（16px）
- 線は細い灰色で、水平か垂直だけ。画面の部品の上を通さない。先は小さな点。枠や紫の飾りは使わない（画面の中の紫と混ざるため）
- 小さなボタン（絵文字のボタン、Open now）は、ラベルの頭にボタンの 1.5 倍の拡大を付けて、形を見せる
- 書体は IBM Plex Sans（英語版）と IBM Plex Sans JP（日本語版）。名前は SemiBold、説明は Regular。Google Fonts から読む（Figma でも使える）。
  日本語版はページの言葉を `ja` にして、漢字が中国語の字形にならないようにする
- 画面の写真は画像の真ん中に置く。左右（上下）のうちラベルが広く出ている側に合わせ、その外に 48px の余白を取る。画像の大きさは中身で決まる
- 右の Open now は、説明を 2 行目に下ろして幅を詰める（1 行だと右だけ広がり、画面が左に寄るため）
- Open now は「今日」とは限らない（使っている周期のうちいちばん細かいものの今）。日本語は「今へ（Open now）　今日・今週など、今のノートを開く」
- 手で詰めたいときの写しが Figma の「Calendared 説明画像」にある（文字・線・点を 1 つずつ動かせる）。直したら、この HTML にも同じ値を入れる

作り方:

- 下の「撮り直すとき」と同じ準備（英語、プロパティと状態バーを隠す）をした試しの Vault で、見本の今日のノートを開き、
  そのノートのステッカーをいったん外す（絵文字のボタンが、初めて見る人と同じ 😊+ の形で写るように。撮ったら戻す）。
  `require('electron').remote.getCurrentWindow().webContents.capturePage()` で窓全体を撮る（2 倍の PNG）。各部分の位置は、同じときに
  `getBoundingClientRect()` で読む（`.calendared-nav nav`、`.view-actions` の中の「Manage sticker」、`#pnc-container` の中の「Open now」など）
- 撮った画面を [ui-guide.html](ui-guide.html) と同じフォルダに `ui-raw.png` として置き（git には入れない）、`LABELS` の `at` を読んだ値に直す。
  線が部品の上を通らないよう、ラベルを置く側（`side`）を選ぶ。言葉は `TEXT` にある（英語は README の言葉に合わせる）
- Chrome のヘッドレスで、`#en` と `#ja` をそれぞれ撮る。画像の大きさは中身で変わるので、先に `--dump-dom` で `data-size` を読み、それを `--window-size` に渡す
  （書体をネットから読むので、つながっているときに撮る）:

  ```bash
  C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  size=$("$C" --headless=new --allow-file-access-from-files --window-size=2400,1000 --virtual-time-budget=5000 --dump-dom "file://$PWD/ui-guide.html#en" | grep -o 'data-size="[0-9,]*"' | grep -o '[0-9][0-9,]*')
  "$C" --headless=new --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=2 --window-size=$size --virtual-time-budget=5000 --screenshot=$PWD/ui-guide.png "file://$PWD/ui-guide.html#en"
  ```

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
