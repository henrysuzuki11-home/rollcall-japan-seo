# Google Search Console 登録・更新対象URL（2026-12-15・VELLESA導入分）

- サイト: https://www.oyamimamori.jp/
- 作成: 2026-12-15（親みまもり研究所 編集部）
- 範囲: VELLESA（ベレサ）マットレス A8広告の導入に伴う新規・更新URL
- 技術検証はローカルビルド（dist/）実測。**GSCのインデックス状況・最終クロール日時は本環境からGSC APIにアクセスできないため「未確認」**（運営者がGSCで確認）。
- 実際のインデックス登録リクエストは運営者が手動で実施。Google Indexing APIは使用しない。

## 区分
- **S**：新規公開記事
- **A**：大幅更新した既存記事
- **B**：内部リンクを更新した関連記事

| 優先 | タイトル | URL | 区分 | 更新理由 | HTTP | canonical | noindex | sitemap | GSC状況 | 申請要否 |
|---|---|---|---|---|---|---|---|---|---|---|
| S1 | AIで選ぶマットレスとは？硬さを調整できる寝具の特徴と選び方 | https://www.oyamimamori.jp/articles/ai-mattress-erabikata | 新規(12/15) | AI診断・硬さ調整マットレスの新規検索意図（AI マットレス／硬さ調整／VELLESA M2 M3） | 200 | 一致 | なし | 掲載 | 未確認 | **要** |
| A1 | 高齢の親のマットレス、いつ替える？実家の寝具を見直すポイント | https://www.oyamimamori.jp/articles/oya-mattress-shingu-minaoshi | 大幅更新 | 「硬さを調整できるマットレスという選択肢」セクション＋VELLESA広告・新規記事への内部リンクを追加 | 200 | 一致 | なし | 掲載 | 未確認 | **要** |
| B1 | 実家を片付けた後の部屋づくり | https://www.oyamimamori.jp/articles/jikka-kagu-heyazukuri | 内部リンク改善 | 寝具の導線に新規AIマットレス記事へのリンクを追加 | 200 | 一致 | なし | 掲載 | 未確認 | 任意 |

## 技術SEO確認
- sitemap: `https://www.oyamimamori.jp/sitemap-index.xml` → `sitemap-0.xml`。上記3URLすべて掲載（新規記事を含む）。
- canonical・末尾スラッシュ・noindex・HTTP 200：上表のとおり問題なし。
- 内部リンク：新規記事 ⇄ oya-mattress-shingu-minaoshi は相互リンク。jikka-kagu-heyazukuri → 新規記事の一方向リンク追加。リンク切れなし。
- OGP：新規記事のog:image/twitter:imageは既存許諾済みヒーロー（parents-house-checklist.webp・1200×630系）を使用。寝室専用の画像は未制作（不足素材）。

## コピー用URL（申請はS→Aの順・運営者が手動）
```
https://www.oyamimamori.jp/articles/ai-mattress-erabikata
https://www.oyamimamori.jp/articles/oya-mattress-shingu-minaoshi
```
