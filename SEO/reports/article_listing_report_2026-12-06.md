# 親みまもり研究所 記事 Listing / ヘルスチェックレポート — 2026-12-06

対象: https://www.oyamimamori.jp/ ／ `src/content/articles/*.md(x)`（Astro）

## 1. 記事数・構成

| 指標 | 値 |
|---|---|
| 公開記事（md/mdx） | 146（md 92 / mdx 54） |
| 下書き（draft:true） | 0 |
| title / description 欠落 | 0（全記事あり） |

### カテゴリー分布（10カテゴリー）
| カテゴリー | 記事数 |
|---|---|
| important-info（備える・手続き） | 37 |
| family-communication（家族の連絡・会話） | 34 |
| app-guide（アプリ活用） | 15 |
| family-record（記録・情報整理） | 11 |
| disaster（防災） | 11 |
| family-security（情報の安全） | 10 |
| elderly-care（介護・見守り） | 10 |
| oya-recipe（親の食事） | 9 |
| safety-check（安否確認） | 5 |
| oyako-anshin（親子の安心） | 4 |

## 2. アフィリエイト／広告の健全性

- アフィリ要素（frontmatterの `affiliateServices` / `a8SeasonalAds` / `valueCommerceAds`、または本文の各広告コンポーネント）を持つ記事に対し、**開示は `AffiliateDisclosure` コンポーネントで一括描画**。描画系コンポーネント（AffiliateServiceGrid／A8SeasonalAffiliateGrid／ValueCommerceAdGrid／AffiliateServiceCard／AffiliateSidebar）はすべて **広告／PR／アフィリエイト表記を内包**。
- **開示欠落：0**（アフィリを載せる記事はすべて開示あり）。
- `ArticleLayout` は **AFFILIATE_BUDGET=4**＝1記事あたり広告を最大4枠に制限（広告過多を防ぎ信頼性を優先）。`hasAffiliate` が無い記事はIQ121アプリCTAを表示する設計。

**判定：開示コンプラ・広告量ともにクリーン（指摘なし）。**

## 3. /app 導線（最優先KPI）の状況

- /app ページビュー **16**／app_page_cta_click **0**／app_store_click **0**／google_play_click **0**。
- ⚠ **ページは見られているがダウンロード系クリックが0**。CTAの位置・文言が最大の改善点（週次レポートも指摘）。
- `iq121-japan` は 322imp/2click と露出が大きいわりに流入が薄い＝導線強化余地。

## 4. コンテンツの勝ち筋（GSC 直近28日）

- **ペット（看取り）クラスタが突出**：`jikka-pet-nakunattara` 18click/433imp、「実家の犬が死んだ 帰省」5.2位・「実家の猫が死んだ」2.8位。
- **LINE/情報安全**：`line-family-important-info-sharing` 9click/224imp、「lineでパスワード送る危険」9.0位。
- **GPS見守り比較**：`mimamori-gps-hikaku` 4click/103imp、「gps 見守り 高齢者」7.0位。

## 5. 次アクション（提案 / 週次レポート連動）
1. ペット看取りクラスタの拡充＋相互内部リンク（最大の伸び筋）。
2. **/app CTAの位置・文言見直し**（PVはあるがクリック0の是正＝最優先KPI）。
3. LINE安全クラスタ・GPS見守りクラスタの関連記事拡充でTOP5定着。
4. CTR低迷ページ（smartphone-lost-family-preparation 79imp/1click、categories/app-guide 65imp/1click）のタイトル/導入/CTA改善。

_注: 本番記事の公開・修正は人間確認後。通常記事にGoogle Indexing APIは使用しない。_
