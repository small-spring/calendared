---
id: 0058
title: "一覧の Attribution では、元の作者を「Former」（前の貢献者）にする"
status: 採用
date: 2026-12-08
area: 公開
implemented: true
aliases:
  - ADR-0058
---
# ADR-0058 一覧の Attribution では、元の作者を「Former」（前の貢献者）にする

- **背景**: コミュニティの一覧の Attribution（貢献者のクレジット）に、元の作者（luiisca）を貢献者として足した。
  すると、Calendared のページの「Sponsor」に元の作者の Ko-fi が出た。Obsidian の文書（「Set up and claim」の「Add funding links」）では、
  プロフィールの寄付のリンクは、その人のすべてのプラグインのページに出る。押すと元の作者の Ko-fi に行くので、
  Calendared を応援するつもりの人が元の作者に送ってしまうし、元の作者が手入れしているようにも見える。
  一方、開発者ポリシーのフォークの決まりは「元の作者を、新しいプロジェクトの貢献者として明記する」ことを求めている
- **検討した案**
  - A. そのまま（元の作者を今の貢献者にしておく）
  - B. Attribution から元の作者を消す
  - C. Attribution で元の作者を「Former」（前の貢献者）にする
  - D. 自分の寄付のリンクを足す
- **決定**: C
- **理由**
  - C なら、一覧に元の作者の名前が「Former」として残り、クレジットを保てる。そのうえで Sponsor の欄が消えた
    （文書には書かれていない。2026-12-08 に一覧のページで確かめた）
  - B でもクレジットは README の Credits、一覧の説明文、GitHub の貢献者の一覧に残るが、一覧の Attribution から名前が消える
  - D では元の作者のリンクは消えず、並んで出るだけ
  - 「前の貢献者」は事実にも合う。元のコードを書いた人で、Calendared の手入れはしていない
- **結果**
  - 一覧の作者の欄は、Author が small-spring、Former が luiisca になった。Sponsor の欄はない
  - 自分の寄付のリンクを一覧に出すなら、プロフィールの「Funding links」に足す（「Website」「Social accounts」に入れると、
    作者の欄にふつうのリンクとして出るだけで、Sponsor の欄には出ない）
  - 元の作者から [#93](https://github.com/luiisca/obsidian-periodic-notes-calendar/issues/93) に返事が来たら、内容に合わせて見直す
