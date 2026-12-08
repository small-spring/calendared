# 調査: 使いたくなる README と、一覧で見つけてもらうには（2026-12-08）

1.0.0 で一覧に載った日に、ルートの README を書き直すために、ほかのプラグインの README と、一覧の検索の仕組みを調べた。
決めたことは [ADR-0060](../adr/0060-readme-as-front-door.md)。調べた日の情報で、あとから更新しない。

## 読んだ README

`raw.githubusercontent.com/<リポジトリ>/HEAD/README.md` を読んだ。数字はだいたいの語数。

| プラグイン | 語数 | 目についたこと |
| --- | --- | --- |
| Dataview | 1,000 | 1 行で考え方（「Vault をデータベースに」）。クエリとその結果の絵を 4 組並べる。半分は開発する人向け |
| Tasks | 600 | 1 行のあと、使い方のサイトへ。絵に説明が付く。入れたあと、最初のタスクとクエリまで案内する |
| Excalidraw | 4,100 | 講座や本の宣伝、注意書きが機能より先に来る。動画のリンクが 50 以上 |
| Notebook Navigator | 7,100 | 強い 1 行と特徴の 1 行。上のほうに「ほかのアプリから来た人へ」。後半は参照の説明書 |
| Periodic Notes | 960 | 絵がない。古い「Coming soon!」が残る。週番号の FAQ はよい |
| Calendar | 1,700 | 最初に画面の絵。FAQ（「点は何？」）と、知られた人の紹介動画 |
| Day Planner | 1,050 | 寄付のボタンが最初に来る |
| Full Calendar | 200 | 解決することを 1 行で言い、絵と使い方のサイトへのリンク |
| Templater | 280 | 短い。安全の注意、ほかの選択肢の一覧、今と前の作者の分担 |
| Heatmap Calendar | 1,430 | 「GitHub の活動のカレンダーのような」とたとえる。使い道の例。更新の記録がまるごと README にある |
| Journals | 1,310 | いちばん近いプラグイン。機能ごとに太字の 1 文と絵 1 枚。Daily notes・Periodic Notes・Calendar から来る人それぞれへの案内 |
| Advanced Canvas | 3,700 | 機能ごとに絵か動く絵（GIF 8 つ） |
| Day Wrap | 460 | うれしいこと（「30 秒で 1 日を閉じる」）、特徴の 1 行、絵、3 手順、コマンドの表 |
| Mneme | 1,170 | 1 行、リンクの列（入れ方・データとプライバシー）、絵、プライバシーの節 |

ほかに Kanban（55 語、引き継ぐ人の募集）、Homepage、Admonition、Iconize（もう手入れしていない）も見た。

## 使いたくなる README に共通していたこと

1. 使う人の言葉で「何がうれしいか」を 1 行で言い、特徴を短く添える
2. すぐに本物の画面の絵を見せる
3. 言うより見せる（機能ごとに太字の 1 文と絵、コードとその結果、説明付きの絵）。動く絵は、動きが大事なときだけ
4. 3 手順ほどの始め方で、最初にうまくいくところまで連れていく
5. ほかのプラグインから来る人を、早いうちに迎える
6. だれもがつまずくところを FAQ で答える
7. 信頼できると示す（プライバシー、手入れの状態、ほかの選択肢）
8. README は入口で、細かい説明は別の場所に置く

## よくある失敗

- プラグインより先に、寄付のボタンや宣伝・注意書きが来る
- 見て使うプラグインなのに絵がない
- README の中に参照の説明書（くり返す表、コマンドの ID、更新の記録、開発の準備）
- 古くなった文（「Coming soon!」）
- 中身のないほめ言葉（「総合的な」「ノートの取り方を変える」）

## 一覧で見つけてもらうには

- 一覧（community.obsidian.md）の検索は Typesense で、探す先は名前・作者・短い説明の 3 つ（`query_by: name,authors,short_desc`）。
  README は検索されない。並びの既定は Popular（評価の順）
- Obsidian の中の検索も、一覧から写した `community-plugins.json` の名前・作者・説明を見る（写し方は [release.md](../guides/release.md) の 7）
- この日の Calendared（短い説明は「Keep your days, weeks, months, quarters, and years calendared. …」）の出方:

  | 探した言葉 | 結果 |
  | --- | --- |
  | daily notes（220 件）、weekly notes、journal、quarterly | 出ない（説明に daily・weekly・quarterly がない） |
  | periodic notes | 32 件の 31 番目 |
  | emoji | 45 件の 45 番目 |
  | sticker、mini calendar、breadcrumbs | いちばん後ろ |
  | calendar | 325 件。上から 54 番目までにない |

- 言葉が入っていれば出るが、並びは評価の順なので、載ったばかりで評価がないと後ろになる
- 一覧のカテゴリは Calendar・Dates・Properties にしてある
- GitHub のリポジトリには説明も topics もない（Obsidian の中の検索には効かないが、Google や GitHub で探す人には効く）
- 一覧のページの README は、GitHub の README を写して少し置いておくもので、この日はまだ前の版だった。
  中の相対のパスの絵は `raw.githubusercontent.com/small-spring/calendared/HEAD/…` から読まれる
