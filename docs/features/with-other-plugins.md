# ほかのプラグインと一緒に使う

Calendared は周期ノートの入口に絞っていて、予定・タスク・集計などは作らない（[todo.md](../todo.md) の「見送ったこと」）。
そのかわり、よく使われるプラグインと組み合わせて動くことを確かめ、ここに組み合わせ方を書く。
どれを選んだかと、ほかの候補は [research/2026-12-09-calendar-plugins-by-feature.md](../research/2026-12-09-calendar-plugins-by-feature.md)。

確かめた日と版: 2026-12-09、Obsidian 1.15.1（Mac）、試しの Vault。Calendared の設定は、日のノートが `Daily` フォルダ・`YYYY-MM-DD`、
週のノートが `Weekly` フォルダ・`GGGG-[W]WW`、週は日曜始まり。

| プラグイン | 版 | 組み合わせてできること | 結果 | コアのデイリーノートの設定 |
| --- | --- | --- | --- | --- |
| Templater | 2.27.0 | ノートを作ったときにテンプレートの中のコードを動かす | 動く | 要らない |
| ICS Calendar | 1.15.3 | Google カレンダーなどの予定を、日のノートを作ったときに書き込む | 動く（Templater と一緒に） | 要らない |
| 〃（Import events のコマンド） | 〃 | 開いている日のノートに、あとから予定を書き込む | 動く | 書式をそろえる |
| Tasks | 8.7.0 | 日・週のノートに、その期間が期日のタスクを出す | 動く | 要らない |
| Dataview | 0.5.68 | 週のノートに、その週の日のノートを並べる | 動く | 要らない |
| Day Planner | 0.35.1 | 日のノートの時刻つきのタスクを、時間割の画面に出す | 動く | 書式をそろえる（フォルダも、そろえるか一番上に） |
| Rollover Daily Todos | 1.2.0 | 今日のノートを作ったときに、前の日の未完了を持ってくる | 動く | 書式とフォルダをそろえる |

「コアのデイリーノートの設定」は、コアプラグイン「デイリーノート」の書式・フォルダを、Calendared の日のノートと同じにしておく必要があるか。
Calendared はコアの設定を読まないが（[ADR-0027](../adr/0027-no-core-daily-notes-settings.md)）、日のノートを探すのにコアの設定を読むプラグインがある。
そろえるとき、コアのデイリーノートはオンのままにする。Calendared の設定画面に、同じ日のノートが 2 つできうるというごく弱い知らせが出るが、
書式とフォルダが同じなら同じノートを指すので害はない。

## 1. テンプレートの中で日付を使う（共通）

Calendared のテンプレートの `{{date}}` などは、ほかのプラグインより先に、そのノートの日付（期間の最初の日）に置き換わる
（[overview.md](overview.md) の「テンプレート」）。ほかのプラグインのクエリやコードに日付を渡すのに使える。

- `{{date:YYYY-MM-DD}}`: ノートの日付（週のノートなら週の最初の日）
- `{{date+6d:YYYY-MM-DD}}`・`{{date-1d:YYYY-MM-DD}}`: ずらした日付

ファイル名から日付を読む書き方（Templater の `tp.file.title` を `moment` で読むなど）より確かで、名前の書式を変えても直さなくてよい。

## 2. Templater

ノートを作ったとき、テンプレートの中の `<% %>` を動かす。

- 設定: Templater の「Trigger Templater on new file creation」をオンにする。Calendared の周期のサブページの Template に、ふつうにテンプレートを指定する
  （Templater の「Template matching mode」は None でよい）
- 動く理由: Calendared は、テンプレートの中身を入れたファイルを Obsidian のふつうの方法で作る。Templater は新しいファイルができると、
  0.3 秒待ってから中身の `<% %>` を動かす
- 気をつけること
  - 「Trigger Templater on new file creation」は、Templater 2.27.0 では **端末ごとの設定**（同期されない）。スマホなど、端末ごとにオンにする
  - Templater の Template folder の中にできたファイルでは動かない（テンプレートそのものを書き換えないため）。周期ノートのフォルダを
    テンプレートのフォルダの中に置かない

## 3. ICS Calendar（Google カレンダーの予定を日のノートに）

Google カレンダーの「iCal 形式の非公開アドレス」を ICS に入れておき、日のノートを作ったときに、その日の予定を書き込む。

日のテンプレート（Templater も入れて、上の設定をする）:

```
## 予定
<%*
const events = await app.plugins.getPlugin('ics').getEvents("{{date:YYYY-MM-DD}}");
events.sort((a, b) => a.utime - b.utime).forEach((e) => { tR += `- ${e.time} ${e.summary}\n`; });
%>
```

- 確かめたこと: カレンダーで 2027-01-11 を押してノートを作ると、日本の祝日のカレンダーから「成人の日」が入った
- ICS の「Import events」のコマンドは、開いているノートの名前を **コアのデイリーノートの書式** で読んで日付を決める。
  書式が違うと「Unable to get valid date from filename」で止まる（フォルダは違っても動いた）
- 祝日のように「予定なし（空き時間）」で入っている予定は、ICS の既定では外される。出すには、そのカレンダーの設定で
  transparent の予定を出すようにする
- 非公開アドレスは、知っている人がだれでも予定を読める秘密の値。ICS の設定（Vault の `.obsidian` の中）に入るので、Vault を人と共有するときは気をつける

## 4. Tasks（期日のタスクを日・週のノートに）

日のテンプレート:

````
```tasks
not done
due on {{date:YYYY-MM-DD}}
```
````

週のテンプレート:

````
```tasks
not done
due after {{date-1d:YYYY-MM-DD}}
due before {{date+7d:YYYY-MM-DD}}
```
````

- 確かめたこと: ほかのノートに書いた期日つきのタスクが、日のノートではその日のもの、週のノートではその週（日曜〜土曜）のものだけ出た
- 週の範囲は Calendared の週の始まりに合う（`{{date}}` が週の最初の日になるため）。月・四半期・年のノートでも、`{{date}}` と
  ずらし方を変えれば同じように書ける

## 5. Dataview（週のノートにその週の日のノートを並べる）

週のテンプレート:

````
```dataview
LIST FROM "Daily" WHERE file.day >= date({{date:YYYY-MM-DD}}) AND file.day <= date({{date+6d:YYYY-MM-DD}}) SORT file.day
```
````

- `"Daily"` は Calendared の日のノートのフォルダに読み替える
- `file.day` は、Dataview がファイル名の `YYYY-MM-DD` などから読む日付。日のノートの書式が日付として読めない形だと空になる

## 6. Day Planner（時間割の画面）

日のノートに `- [ ] 10:00 - 11:00 打ち合わせ` のように書くと、Day Planner の Timeline に出る。

- 日のノートを探すのにコアのデイリーノートの設定を読む。書式が違うと、今日のノートの予定が出なかった
- フォルダは、コアが一番上（空）のままでも出た（一番上から下のフォルダまで探すため）。別のフォルダを指していると出ないはずなので、そろえておく
- ICS で書き込んだ `- 00:00 成人の日` のような行も、時刻つきの予定として出る

## 7. Rollover Daily Todos（未完了の持ち越し）

今日の日のノートを作ったとき、前の日のノートの未完了（`- [ ]`）を書き足す。

- コアのデイリーノートの書式とフォルダが Calendared と違うと、何も起きなかった。そろえると、Calendared のコマンドで作った今日のノートに持ってきた
- Templater と一緒でも、テンプレートの中身と持ってきた未完了の両方が入った
- 前の日のノートは変わらなかった（設定は既定のまま）
