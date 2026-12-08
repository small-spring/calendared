# リリースの手順

新しい版を出して、コミュニティの一覧（[community.obsidian.md](https://community.obsidian.md/plugins/calendared)）に届けるまで。
2026-12-08 に 1.0.0 で一覧に載ったときの手続きの記録は [archive/publishing.md](../archive/publishing.md)。

## 流れ

1. **版の番号を決める**: 直しだけなら `1.0.1`、機能を足したら `1.1.0` のように上げる（`x.y.z` の形。`v` を付けない）
2. **版の番号を書き換える**:

   ```bash
   npm version 1.0.1 --no-git-tag-version
   ```

   `package.json` と `package-lock.json` が変わる。`manifest.json` の `version` は手で同じにする
   - `manifest.json` の `minAppVersion` を上げるなら、先に `versions.json` を作る（[todo.md](../todo.md) の「いつか」の「リリース」）
3. **ルートの README を確かめる**: 今の機能と合っているか。通信する・Vault の外のファイルを扱うなどの機能を足したら、README に書く
   （開発者ポリシーが、使う人に知らせるよう求めている）
4. **確かめてコミットし、push する**: `npm test`・`npm run build` を通し、`custom` に push する
5. **タグを push する**: `manifest.json` の `version` と同じ名前のタグを 1 つだけ送る。
   `git push --tags` は使わない（元の版のタグ `upstream/…` まで送ってしまうため）

   ```bash
   git tag 1.0.1
   git push origin 1.0.1
   ```

   ワークフロー（`.github/workflows/main.yml`）が、テスト・ビルド・読み込み確認をして、`main.js`・`styles.css` の来歴の証明
   （attestation）を付け、`main.js`・`manifest.json`・`styles.css` を載せた Release の下書きを作る
6. **Release を公開する**: GitHub で下書きを開き、説明を英語で書いて公開する。説明には、前の版からの使う人から見た変更を書く
   （`git log 1.0.0..` から拾う）
7. **一覧に知らせる**: community.obsidian.md にサインインし、Calendared の管理画面で「Check for new releases」を押す。
   自動の審査が始まるので、結果を見る
   - 公開したあとの初めての更新（1.0.0 の次）では、審査のあとに何が要るか（Publish を押し直すか、ひとりでに一覧が新しい版になるか）を確かめて、ここに書き足す
   - Obsidian のアプリは、一覧そのものではなく、一覧から写される表（`obsidianmd/obsidian-releases` の `community-plugins.json`）を読む。
     この表にないあいだは、アプリの検索に出ず、一覧のページの「Add to Obsidian」を押しても「見つからない」になる
   - 表は、`obsidianmd/obsidian-releases` の GitHub Actions「Mirror community JSON」が写す。予定は毎時 17 分で
     （`.github/workflows/mirror-community-json.yml`）、実際は数分〜十数分遅れて始まる。写す元の表
     （`https://community.obsidian.md/assets/community-plugins.json`）は最大 1 時間キャッシュされるので、一覧に出た直後の回では古い表を写し、
     1 回分遅れることがある。初めて一覧に出たときは約 2 時間かかった（[archive/publishing.md](../archive/publishing.md) の「申請の結果」）
   - 写されたかは、Actions の画面（動いた時刻）か、`community-plugins.json` のコミットの履歴（「chore: Mirror community plugins and themes」）で見る。
     写されたあとは、アプリでコミュニティプラグインの画面を開き直す（出なければ再起動する）

## 審査で見られること

一覧の審査は、Release ごとに自動で次を確かめる（2026-12-08 の時点）。結果は一覧のページの「Scorecard」にも出る。

- **ソースの ESLint**: eslint-plugin-obsidianmd の決まり。`npm run lint` が同じ部品を使うので、手元で同じ指摘が出る。
  審査の側が部品の版を上げたら、こちらも上げてそろえる（2026-12-08 は 0.6.0）
- **CSS**: たとえば `:has` を避けるようにという警告
- **依存パッケージ**: 審査が自分で `npm ci` する。審査の npm は手元より古いことがあるので、`.npmrc` で npm の版を強く縛らない
  （[ADR-0057](../adr/0057-no-engine-strict.md)）
- **ビルドの照合**: 審査がソースから自分でビルドし、Release の `main.js` と 1 バイトずつ同じかを比べる
- **来歴の証明**: Release の `main.js`・`styles.css` が、このリポジトリのワークフローで作られたことの証明（ワークフローが付ける）

残している警告と、その理由は [todo.md](../todo.md) の「いつか」の「リリース」。

## 気をつけること

- **ビルドは、どの機械でも同じ `main.js` になるようにする**（審査のビルドの照合のため）。配る版に、機械ごとに違うもの（絶対パス、日時など）を入れない。
  ソースマップを開発用の版だけで作るのはこのため（[development.md](development.md) の「ビルドと確認」）。
  ビルドの設定を変えたら、まっさらなフォルダにタグを取り出してビルドし、Release のファイルと比べる:

  ```bash
  git clone --branch 1.0.1 https://github.com/small-spring/calendared.git /tmp/calendared-check
  cd /tmp/calendared-check && npm ci && npm run build
  gh release download 1.0.1 -p main.js -D /tmp/calendared-release
  shasum -a 256 dist/main.js /tmp/calendared-release/main.js
  ```

- **タグと `version` が違うとワークフローが止まる**。先に `manifest.json` と `package.json` の `version` を上げてコミットする
- **同じタグを付け替えない**。Release を出したあとに直すことが出たら、版を上げて出し直す（審査や、もう入れた人の手元とずれるため）
- **ワークフローは手でも動かせる**: GitHub の Actions → Release → Run workflow で、「Use workflow from」にタグを選ぶ
  （ブランチを選ぶとタグと `version` が違うので止まる）。タグを push しても動かなかったときに使う
- **Actions は 2 か所で有効にしてある**（2026-12-08）。1 つは Settings → Actions → General の「Actions permissions」で、
  「Allow small-spring, and select non-small-spring, actions and reusable workflows」と「Allow actions created by GitHub」
  （このワークフローは GitHub 製の部品しか使わない）。もう 1 つは、サインインして Actions タブを開くと出る「ワークフローが有効になっていない」
  という知らせからの有効化。後者を済ませるまでは、タグを push しても実行の記録が 0 件のままで、エラーも出なかった
- **`manifest.json` の説明（`description`）を変えるとき**: 250 字以内でピリオドで終え、絵文字を使わず、「This is a plugin」で始めない
- **来歴の証明を自分で確かめるとき**: `gh attestation verify main.js --repo small-spring/calendared`
