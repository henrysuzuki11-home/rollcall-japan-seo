# 親みまもり研究所 記事 Listing / ヘルスチェックレポート — 2026-12-20

対象: https://www.oyamimamori.jp/ ／ `src/content/articles/*.md(x)`（Astro）
> 記事数・構成・アフィリは **2026-12-20 時点のリポジトリ実測**。GSC/GA4/PageSpeed/URL検査は **2026-12-20 に新規取得（本日フェッチ）**。

## 1. 記事数・構成

| 指標 | 値 |
|---|---|
| 公開記事（md/mdx） | **159**（md 97 / mdx 62） |
| 下書き（draft:true） | 0 |
| title / description 欠落 | 0（全記事あり） |

前回（2026-12-17）比 **+3記事**。主な差分：ai-bill-of-rights-family-safety（draft解除で公開）、kazoku-smartphone-security を .md→.mdx 化（ESETセキュリティ掲載のため）、mimamori-camera-hikaku に見守りの役割整理セクション追加。

### カテゴリー分布（10カテゴリー）
| カテゴリー | 記事数 |
|---|---|
| important-info（備える・手続き） | 43 |
| family-communication（家族の連絡・会話） | 35 |
| app-guide（アプリ活用） | 15 |
| family-security（情報の安全） | 13 |
| family-record（記録・情報整理） | 13 |
| elderly-care（介護・見守り） | 11 |
| disaster（防災） | 11 |
| oya-recipe（親の食事） | 9 |
| safety-check（安否確認） | 5 |
| oyako-anshin（親子の安心） | 4 |

## 2. アフィリエイト／広告の健全性

- A8サービス広告定義（`src/data/a8ServiceAds.ts`）：**広告エントリ 48件（isActive:true approved 46件／終了処理済み 2件＝pet-memorial・pet-goods）**。全稼働エントリに `disclosure:'PR'` 設定済み。約43カテゴリーに分散（career／finance／real-estate／reform／inheritance 等）。
- **今回の新規追加（12-19）**：
  - **ESET（キヤノンITS）** — `kazoku-smartphone-security.mdx` に **インラインテキストリンク1本**（A8計測URL `4BIUFN+1MCIU2+1A8Q+15R4NL` 改変なし、`rel="sponsored nofollow noopener"`＋`data-affiliate-*` 計測、first-viewにPR開示）。a8ServiceAds.ts へのバナー登録はせず記事内リンクのみ。成果対象＝新規製品（更新/月額/体験版は対象外）。iOSはウイルス対策非対応を明記、保証表現なし。
  - **MANOMA（ソニー）** — **広告掲載【保留】**。受領A8リンクの着地が防犯「セキュリティセット」で、「親の見守りセット」申込の成果対象該当が未確認のため、CTAを設置せず**広告なしの比較説明のみ**（mimamori-camera-hikaku.mdx）。manoma.jp アフィリリンクは記事内0件（実測）。
- 開示は `AffiliateDisclosure` で一括描画。描画系（AffiliateServiceGrid／A8SeasonalAffiliateGrid／ValueCommerceAdGrid／AffiliateServiceCard／AffiliateSidebar／AffiliateInlineAd）はすべて広告／PR／アフィリエイト表記を内包。
- `ArticleLayout` の AFFILIATE_BUDGET=4＝1記事あたり広告最大4枠。`hasAffiliate` が無い記事はIQ121アプリCTAを表示。
- A8広告コード（clickUrl/バナー/1px計測）は改変なしで登録。JobPosting構造化データは不付与。

**判定：開示欠落0・広告量制限あり・掲載記事限定ガードあり・MANOMAは成果条件未確認につき保留＝クリーン（指摘なし）。**

## 3. /app 導線（最優先KPI）の状況（GA4・2026-12-20取得）

- /app/ ページビュー **16**／/categories/app-guide/ **10**／app_page_cta_click・app_store_click・google_play_click **いずれも0**。
- ⚠ **ページは見られているがダウンロード系クリックが0**（12-06から継続）。CTAの位置・文言が最大の改善点。
- `iq121-japan` は 374imp/5click（CTR約1.3%）と露出大・流入薄＝導線強化余地。

## 4. コンテンツの勝ち筋（GSC 直近28日・2026-12-20取得）

- **情報安全（LINE）クラスタが急伸**：`line-okutte-ii-dame-joho` **22click/626imp** が新トップ、`line-family-important-info-sharing` 17click/320imp、「lineで住所 送っても大丈夫」5.1位。
- **ペット（看取り）クラスタが引き続き突出**：`jikka-pet-nakunattara` 20click/628imp、「実家の犬が死んだ 帰省」3.6位・「実家の猫が死んだ」4.2位。
- **GPS見守り比較**：`mimamori-gps-hikaku` 5click/124imp＝TOP10化の余地大（12-19に比較表/FAQ拡充済み）。
- **トップページ**：28click/46imp（CTR約61%）＝指名・ブランド流入が堅調。
- サイト全体：impressions 3,797・clicks 121（前回12-11取得比で impression +60%・click +95%）。

## 5. 技術SEO・インデックス（2026-12-20取得）

- URL検査13件すべて PASS（Submitted and indexed・INDEXING_ALLOWED・robots ALLOWED・fetch SUCCESSFUL）。sitemap 2本とも送信/状態確認OK。
- PageSpeed：CLS全URL 0。記事一覧 /articles/ は **LCP 2.78s・perf 96** に改善（前回3.6s/85）。モバイル最重は furusato-tax-with-parents（LCP 3.51s）＝ヒーロー画像要確認。個別記事は概ね良好。
- **GSC再クロール推奨URL（12-17以降に更新）**：
  - https://www.oyamimamori.jp/articles/kazoku-smartphone-security/ （.md→.mdx化＋ESET掲載）
  - https://www.oyamimamori.jp/articles/mimamori-camera-hikaku/ （見守り役割整理・MANOMA比較追記）
  - https://www.oyamimamori.jp/articles/mimamori-gps-hikaku/ （比較表/FAQ拡充）
  - https://www.oyamimamori.jp/articles/ai-bill-of-rights-family-safety/ （新規公開）
- **A8広告掲載URL提出対象（公開後・運営者が実施）**：ESET https://www.oyamimamori.jp/articles/kazoku-smartphone-security/ 。MANOMAは掲載保留のため提出なし。
- 参考：kazoku-smartphone-security は本日時点 82imp/0click＝改修（12-19）の効果は次回フェッチで計測。

## 6. 次アクション（提案 / 週次レポート連動）
1. **/app CTAの位置・文言見直し**（PVはあるがクリック0の是正＝最優先KPI）。
2. ペット看取りクラスタの拡充＋相互内部リンク（最大の伸び筋を面で確保）。
3. GPS見守り（22位）・一人暮らし（46位）など 11〜46位ページの効果を次回フェッチで計測、TOP10到達を確認。
4. MANOMA「親の見守りセット」の専用A8素材・成果対象を運営者が確認後、掲載方針を再検討。

_注: 本番記事の公開・修正は人間確認後。通常記事にGoogle Indexing APIは使用しない。GSC/GA4/PageSpeedは2026-12-20本日フェッチ。push・本番deployは未実施。_
