# 親みまもり研究所 記事 Listing / ヘルスチェックレポート — 2026-12-26

対象: https://www.oyamimamori.jp/ ／ `src/content/articles/*.md(x)`（Astro）
> 記事数・構成・アフィリは **2026-12-26 時点のリポジトリ実測**。GSC/GA4/PageSpeed/URL検査は **2026-12-26 に新規取得（本日フェッチ・直近28日）**。前回＝12-23、前々回＝12-20。

## 1. 記事数・構成

| 指標 | 12-20 | 12-23 | **12-26** |
|---|---|---|---|
| 公開記事（md/mdx） | 159 | 160 | **160**（md 97 / mdx 63） |
| 下書き（draft:true） | 0 | 0 | **0** |
| title / description 欠落 | 0 | 0 | **0**（全記事あり） |

前回（12-23）比 **±0記事**（記事の新規追加なし）。12-23以降のコミット（087267b / b755d39 / 65128c3）はいずれも**既存記事の改修・広告追加・レポート生成**で、記事数には不算入。

### カテゴリー分布（10カテゴリー）
| カテゴリー | 記事数 | 前回比 |
|---|---|---|
| important-info（備える・手続き） | 43 | ― |
| family-communication（家族の連絡・会話） | 35 | ― |
| app-guide（アプリ活用） | 15 | ― |
| family-security（情報の安全） | 14 | ― |
| family-record（記録・情報整理） | 13 | ― |
| elderly-care（介護・見守り） | 11 | ― |
| disaster（防災） | 11 | ― |
| oya-recipe（親の食事） | 9 | ― |
| safety-check（安否確認） | 5 | ― |
| oyako-anshin（親子の安心） | 4 | ― |

## 2. アフィリエイト／広告の健全性

- A8サービス広告定義（`src/data/a8ServiceAds.ts`）：**広告エントリ 49件（isActive:true 47件／終了処理済み 2件）**。全稼働エントリに `disclosure:'PR'` 設定済み。
- **直近の追加（12-23以降のコミット分）**：
  - **1stDogCafe（ファーストドッグカフェ）**（087267b）— `oya-pet-gift-erabikata.mdx`「ペット用品を贈る」節に **犬用品向けインラインテキストリンク1本**（既存ONEKOSAMA＝猫/犬猫汎用とは別枠・別文脈）。A8計測URL `4BIXKO+A9Q87U+602M+5YZ75` 改変なし、`rel="nofollow sponsored noopener"`＋`data-affiliate-*`計測、PR開示あり。**成果対象外店舗（The BIG店/OUTLET店/大型犬専用）への誘導なし**（dist内に該当語0件）。提供バナーは画像内容未検証のため**不使用**（テキストリンク採用で人物画像リスク回避）。送料・価格・在庫は「公式サイトの最新情報をご確認ください（2026-12-24確認）」と非断定。
  - **CTR改修**（b755d39）— oya-phishing-taisaku / kazoku-smartphone-security / teiden-tsushin-shougai-renraku のタイトル・ディスクリプション、iq121-japan の FAQ（2問追加）。広告ではなくSEO改修。
- 開示は各 `AffiliateInlineAd` が **カードごとにPRラベル＋開示文を内包**して描画（記事冒頭に別途 AffiliateDisclosure を置かない記事でも、広告直前に必ずPR表示あり＝開示欠落なし）。`ArticleLayout` の AFFILIATE_BUDGET=4＝1記事あたり広告最大4枠。`hasAffiliate` の無い記事はIQ121／Roll Call アプリCTAを表示。
- A8広告コード（clickUrl/バナー/1px計測）は改変なしで登録。JobPosting等の不正な構造化データは不付与。広告の実クリック・成果発生テストは未実施。

**判定：開示欠落0・広告量制限あり・掲載記事限定ガードあり・1stDogCafeは成果対象外店舗への誘導なし＝クリーン（指摘なし）。**

## 3. /app 導線（最優先KPI）の状況（GA4・2026-12-26取得）

- /app/ ページビュー **18**（前回17）／/categories/app-guide/ **4**（前回10・減）／app_page_cta_click・app_store_click・google_play_click・iq121_ios_click・iq121_android_click **いずれも0**。
- 計測拡張（b755d39）で全コンバージョンイベントを捕捉対象にしたうえで28日**発火0**＝「計測漏れ」ではなく「実際に未クリック」と確認済み。
- ⚠ **ページは見られているがダウンロード系クリックが依然0**（12-06から継続・未解消）。CTAの位置・文言が最大の改善点。
- `iq121-japan` は 382imp/3click（CTR約0.8%）＝露出大・流入薄が継続。指名クエリ「iq121」304imp/0clickと連動（§4）。先週FAQを追加済み・反映待ち。

## 4. コンテンツの勝ち筋（GSC 直近28日・2026-12-26取得）

- **情報安全（LINE）クラスタが首位を固め、初の1,000imp超え**：`line-okutte-ii-dame-joho` **33click/1,016imp/6.2位**（前回28click/810imp→表示+206・click+5で継続成長）、`line-family-important-info-sharing` 14click/362imp。
- **ペット（看取り）クラスタは引き続き2番手**：`jikka-pet-nakunattara` 18click/618imp/5.7位（表示−33で小休止）、「実家の犬が死んだ 帰省」3.5位・「実家の犬が死んだ」5.0位。
- サイト全体：impressions **4,416**・clicks **127**（前回12-23取得比で impression +7%・click +2%／12-20比では impression +16%・click +5%）。
- **構造的所見：表示は3週連続で伸びているがクリックの伸びは一段と鈍化。次の成長は新規記事より“上位表示ページのCTR改善”に依存**（週次§8と連動。先週の改修は反映待ち）。

## 5. 技術SEO・インデックス（2026-12-26取得）

- URL検査13件すべて PASS（Submitted and indexed・INDEXING_ALLOWED・robots ALLOWED・canonical一致・fetch SUCCESSFUL）。トップは 12-25 に最新クロール。
- PageSpeed：CLS全URL **0**。トップ / は LCP 0.99s・perf 99、/app/ は LCP 0.91s・perf 100、記事一覧 /articles/ は LCP 2.86s・perf 96。モバイル最重は parents-house-disaster-supplies-checklist（LCP 2.54s・perf 94）。furusato-tax は 3.54s→2.48s に改善。
- **sitemap**：sitemap-index.xml は warnings/errors 0。**sitemap.xml 単独に error 1**（GSCサイトマップ画面で内容確認を推奨）。
- **GSC再クロール推奨URL（12-23以降に更新）**：
  - https://www.oyamimamori.jp/articles/oya-pet-gift-erabikata/ （1stDogCafe広告追加）
  - https://www.oyamimamori.jp/articles/oya-phishing-taisaku/ （タイトル/メタ改修）
  - https://www.oyamimamori.jp/articles/kazoku-smartphone-security/ （タイトル/メタ改修）
  - https://www.oyamimamori.jp/articles/teiden-tsushin-shougai-renraku/ （タイトル/メタ改修）
  - https://www.oyamimamori.jp/iq121-japan/ （FAQ 2問追加）
- **A8広告掲載URL提出対象（公開後・運営者が実施）**：
  - 1stDogCafe（programId s00000028003001）: https://www.oyamimamori.jp/articles/oya-pet-gift-erabikata/
  - （既掲載分：MANOMA＝kojin-joho-roei-jikka-bouhan/、ESET＝kazoku-smartphone-security/ は提出済み/済みなら再提出不要）
  - セコム・ALSOK／旧MANOMA見守りセットは掲載保留のため提出なし。

## 6. 次アクション（提案 / 週次レポート連動）
1. **先週のCTR改修の効果判定を待つ** — oya-phishing / kazoku-smartphone-security / teiden / iq121-japan FAQ は反映待ち。次回で順位・CTRの変化を確認。
2. **categories/app-guide 一覧ページの強化** — 91imp/0click/21.6位。導入文＋配下の勝ち筋記事への内部リンク。
3. **/app CTAの位置・文言見直し【最優先KPI】** — ダウンロードクリック0の是正（計測は生存確認済み）。
4. kourei-hitorigurashi-taisaku（54位）・saigai-anpi-kakunin-houhou（34位）など低順位・高表示ページの見出し再設計。
5. 新規記事の追加は引き続き抑制し、**上位表示ページのスニペット最適化を優先**（露出→クリック転換フェーズ）。

_注: 本番記事の公開・修正は人間確認後。通常記事にGoogle Indexing APIは使用しない。GSC/GA4/PageSpeedは2026-12-26本日フェッチ。広告の実クリック・成果テストは未実施。push・本番deployは未実施。_
