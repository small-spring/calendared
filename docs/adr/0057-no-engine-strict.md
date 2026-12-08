---
id: 0057
title: "npm の版の決まり（engines）は警告にとどめ、インストールを止めない"
status: 採用
date: 2026-12-08
area: 公開
implemented: true
aliases:
  - ADR-0057
---
# ADR-0057 npm の版の決まり（engines）は警告にとどめ、インストールを止めない

- **背景**: `package.json` の `engines`（Node.js 24 以上、npm 11.19 以上）と `.npmrc` の `engine-strict=true` で、版が古いと
  `npm install` が止まるようにしていた。npm 11.19 を求めるのは、`.npmrc` の `min-release-age`（公開から 14 日たっていない版を入れない）を
  確実に効かせるため。2026-12-08 にコミュニティの一覧へ申請したら、審査のソースの確認が「Source review dependency installation failed」で
  部品を入れられず、部品が要る確認を飛ばされた。手元で npm 10 を使うと、`EBADENGINE` で止まることを確かめた
- **検討した案**
  - A. `engine-strict=true` のまま（審査が部品を入れられないまま）
  - B. `engine-strict` を外し、`engines` は残す（古い版では警告だけ出る）
  - C. `engines` の下限を下げる
- **決定**: B
- **理由**
  - 審査がどの版の npm を使うかはこちらで決められない。止めない形にするしかない
  - C は、`min-release-age` が効かない npm を「動く」と書くことになり、警告も出なくなる。B なら警告は出る
  - 自分の手元と GitHub Actions（`setup-node` の Node.js 24）は npm 11.19 以上なので、`min-release-age` はこれまでどおり効く
- **結果**
  - 古い npm で入れると、`EBADENGINE` の警告が出るだけで入る。そのとき `min-release-age` は効かない
    （[guides/development.md](../guides/development.md) の「はじめに」に、警告が出たら npm を上げると書いた）
  - npm 10 は、npm 11 で作った `package-lock.json` と食い違うとして `npm ci` を断る（`npm install` は通る）。
    審査が `npm ci` を使っていたら、これでもまだ入らないかもしれない。そのときは改めて考える
