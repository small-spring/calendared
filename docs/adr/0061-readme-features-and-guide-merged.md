---
id: 0061
title: "README の Features と Guide を 1 つにし、頭の絵を画面の各部分の説明の絵にする"
status: 採用
date: 2026-12-09
area: 公開
implemented: true
aliases:
  - ADR-0061
---
# ADR-0061 README の Features と Guide を 1 つにし、頭の絵を画面の各部分の説明の絵にする

- **背景**: [ADR-0060](0060-readme-as-front-door.md) の並びでは、同じ機能（カレンダー・パンくずとミニカレンダー・ステッカー・周期の設定）を、
  前の Features（絵と 1〜2 行）と後ろの Guide（折りたたみの細かい説明）の 2 か所で書いていた。間に始め方・乗り換え・FAQ が挟まり、
  機能の絵を見て詳しく知りたくなった人は、ずっと下まで探しに行く必要があった。
  また、画面の各部分に名前を書き込んだ絵（`docs/screenshots/ui-guide.png`）を作ったところ、機能がひと目で分かる絵になった。
  一方、README の頭の絵（`listing/desktop-1.png`）は、一覧のページのスクリーンショットの欄にも出るので、一覧では同じ絵が 2 回並んでいた
- **検討した案**
  - A. 今の並びのまま、説明の絵を Guide の頭に置く
  - B. 説明の絵を Features の頭に足す（頭の絵はそのまま）
  - C. 頭の絵を説明の絵に替え、Features と Guide を 1 つにする。機能ごとに「絵 → 1〜2 行 → 細かい説明（折りたたみ）」を並べる
- **決定**: C
- **理由**
  - 機能ごとに 1 か所で読めて、同じことを 2 回書かずに済む（直すとき片方だけ古くなるのを防ぐ）
  - 頭の絵のラベル（Breadcrumbs・Sticker button・Calendar など）が、すぐ下の見出しと対応し、地図と目次になる
  - 一覧のページでは、スクリーンショットの欄で見た目を、README の頭で「どこに何があるか」を見せられ、同じ絵が重ならない
  - 細かい説明は折りたたみのままなので、入れるかを決める人にとって README は長くならない（ADR-0060 の「入口にする」は保つ）
- **結果**
  - README の並び: 1 行と特徴・入れるリンクと乗り換える人への 1 行・説明の絵 → Features（The calendar・Breadcrumbs and mini calendar・
    Stickers・Daily to yearly, your way・On your phone・More。それぞれ絵と 1〜2 行、細かい説明は折りたたみ）→ 使い道の例 → 始め方 →
    乗り換え → FAQ → 通信 → クレジットとライセンス
  - `listing/desktop-1.png` は、一覧のスクリーンショットとしては使い続ける（README では使わない）
  - 始め方は前より下になる。急いで入れたい人には、頭の「Add to Obsidian」のリンクがある
