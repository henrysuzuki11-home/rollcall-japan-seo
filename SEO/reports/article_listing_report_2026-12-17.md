# 親みまもり研究所 記事 Listing / ヘルスチェックレポート — 2026-12-17

対象: https://www.oyamimamori.jp/ ／ `src/content/articles/*.md(x)`（Astro）
> 記事数・構成・アフィリは **2026-12-17 時点のリポジトリ実測**。GSC/GA4 数値は **最新取得分 2026-12-11**。

## 1. 記事数・構成

| 指標 | 値 |
|---|---|
| 公開記事（md/mdx） | **156**（md 95 / mdx 61） |
| 下書き（draft:true） | 0 |
| title / description 欠落 | 0（全記事あり） |

前回（2026-12-06）比 **+10記事**。主な追加：ペット健康記録 / 家族写真アルバム（IQ121機能ビジュアル版）、実家じまい・家具・着物・仏壇クラスタ、金融・セキュリティ（預金保険・PQC・サイバー攻撃・フィッシング）、寝具見直し、成人した子の就職・自立、トヨタ期間工ガイド 等。

### カテゴリー分布（10カテゴリー）
| カテゴリー | 記事数 |
|---|---|
| important-info（備える・手続き） | 42 |
| family-communication（家族の連絡・会話） | 35 |
| app-guide（アプリ活用） | 15 |
| family-record（記録・情報整理） | 13 |
| family-security（情報の安全） | 12 |
| disaster（防災） | 11 |
| elderly-care（介護・見守り） | 10 |
| oya-recipe（親の食事） | 9 |
| safety-check（安否確認） | 5 |
| oyako-anshin（親子の安心） | 4 |

## 2. アフィリエイト／広告の健全性

- A8サービス広告定義（`src/data/a8ServiceAds.ts`）：**稼働中 21案件（approved / isActive:true）**、**終了処理済み 2案件**（pet-memorial 2026-10-03、pet-goods 2026-10-20）。全稼働案件に `disclosure:'PR'` 設定済み。
- **今回の新規追加**：VELLESA（マットレス・寝具／commit 7934422）、スタッフ東海〈トヨタ期間従業員〉（career-self + career-agent／commit e82c59f）。いずれも `placementArticles` で掲載記事を限定（無関係記事に広告を出さないガード）。
- 開示は `AffiliateDisclosure` で一括描画。描画系（AffiliateServiceGrid／A8SeasonalAffiliateGrid／ValueCommerceAdGrid／AffiliateServiceCard／AffiliateSidebar／AffiliateInlineAd）はすべて広告／PR／アフィリエイト表記を内包。
- `ArticleLayout` の AFFILIATE_BUDGET=4＝1記事あたり広告最大4枠。`hasAffiliate` が無い記事はIQ121アプリCTAを表示。
- A8広告コード（clickUrl/バナー/1px計測）は改変なしで登録。JobPosting構造化データは不付与（求人募集ページと誤認させない）。

**判定：開示欠落0・広告量制限あり・掲載記事限定ガードあり＝クリーン（指摘なし）。**

## 3. /app 導線（最優先KPI）の状況（GA4・2026-12-11取得）

- /app/ ページビュー **8**／/categories/app-guide/ **10**／app_page_cta_click・app_store_click・google_play_click **いずれも0**。
- ⚠ **ページは見られているがダウンロード系クリックが0**（前回12-06から継続）。CTAの位置・文言が最大の改善点。
- `iq121-japan` は 348imp/3click（CTR0.9%）と露出大・流入薄＝導線強化余地。

## 4. コンテンツの勝ち筋（GSC 直近28日・2026-12-11取得）

- **ペット（看取り）クラスタが突出**：`jikka-pet-nakunattara` 18click/499imp（6.6位）、「実家の犬が死んだ 帰省」4.4位・「実家の猫が死んだ」4.0位。
- **LINE/情報安全**：`line-family-important-info-sharing` 8click/246imp（7.2位）、「lineでパスワード送る危険」8.7位。
- **GPS見守り比較**：`mimamori-gps-hikaku` 5click/127imp（22.2位）＝TOP10化の余地大。
- **トップページ**：16click/29imp（CTR55%）＝指名・ブランド流入が堅調。

## 5. 技術SEO・インデックス（2026-12-11取得）

- URL検査14件すべて PASS（Submitted and indexed・INDEXING_ALLOWED）。sitemap-index.xml 警告0/エラー0。
- PageSpeed：CLS全URL 0。モバイルで最も重いのは **記事一覧 /articles/（LCP≈3.6s）**＝要確認。個別記事は良好。
- 12-11以降に追加した新規記事（ペット健康記録・写真アルバム・自立/期間工 等）の実測は **次回フェッチ後**。GSC登録優先リストは別紙 `google-indexing-priority-20261215*.md` を参照。

## 6. 次アクション（提案 / 週次レポート連動）
1. **/app CTAの位置・文言見直し**（PVはあるがクリック0の是正＝最優先KPI）。
2. ペット看取りクラスタの拡充＋相互内部リンク（最大の伸び筋を面で確保）。
3. GPS見守り（22位）・一人暮らし（46位）など 11〜46位ページのタイトル/見出し/FAQ再設計でTOP10へ。
4. 新規クラスタ（自立・期間工・金融セキュリティ）の相互内部リンク整備と、次回フェッチでの効果計測。

_注: 本番記事の公開・修正は人間確認後。通常記事にGoogle Indexing APIは使用しない。GSC/GA4は2026-12-11取得が最新。_
