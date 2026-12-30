# 親みまもり研究所 記事 Listing / ヘルスチェックレポート — 2026-12-30

対象: https://www.oyamimamori.jp/ ／ `src/content/articles/*.md(x)`（Astro）
> 記事数・構成・アフィリは **2026-12-30 時点のリポジトリ実測**。GSC/GA4/PageSpeed/URL検査は **2026-12-30 に新規取得（本日フェッチ・直近28日）**。前回＝12-26、前々回＝12-23。

## 1. 記事数・構成

| 指標 | 12-23 | 12-26 | **12-30** |
|---|---|---|---|
| 公開記事（md/mdx） | 160 | 160 | **160**（md 97 / mdx 63） |
| 下書き（draft:true） | 0 | 0 | **0** |
| title / description 欠落 | 0 | 0 | **0**（全記事あり） |

前回（12-26）比 **±0記事**。12-26以降のコミット（0c92c7b / aaf4e9d）は**既存ページの改修（app-guide一覧強化＋情報安全クラスタの内部リンク補強）とレポート**で、記事数には不算入。

### カテゴリー分布（10カテゴリー）
| カテゴリー | 記事数 |
|---|---|
| important-info（備える・手続き） | 43 |
| family-communication（家族の連絡・会話） | 35 |
| app-guide（アプリ活用） | 15 |
| family-security（情報の安全） | 14 |
| family-record（記録・情報整理） | 13 |
| elderly-care（介護・見守り） | 11 |
| disaster（防災） | 11 |
| oya-recipe（親の食事） | 9 |
| safety-check（安否確認） | 5 |
| oyako-anshin（親子の安心） | 4 |

## 2. アフィリエイト／広告の健全性

- A8サービス広告定義（`src/data/a8ServiceAds.ts`）：**広告エントリ 49件（isActive:true 47件／終了処理済み 2件）**。全稼働エントリに `disclosure:'PR'` 設定済み。前回比±0。
- 直近の改修（12-26以降）は**広告追加ではなくSEO導線強化**：
  - **app-guide一覧の強化**（aaf4e9d）— `/categories/app-guide/` に導入文2段＋「タイプ別に選ぶ」注目リンク6本（おすすめ比較／選び方／GPS／カメラ／無料／アプリとサービスの違い）。`consts.ts` の任意フィールド化で**他カテゴリーは不変**。
  - **情報安全クラスタの相互リンク補強**（aaf4e9d）— line-okutte ⇄ line-family ⇄ kojin-joho-roei-jikka-bouhan（防犯）を双方向リンクで接続。
- 開示は各 `AffiliateInlineAd` がカードごとにPRラベル＋開示文を内包して描画＝**開示欠落なし**。`ArticleLayout` の AFFILIATE_BUDGET=4。`hasAffiliate` の無い記事はIQ121／Roll Call アプリCTAを表示。
- A8広告コード（clickUrl/バナー/1px計測）は改変なしで登録。広告の実クリック・成果発生テストは未実施。

**判定：開示欠落0・広告量制限あり・掲載記事限定ガードあり＝クリーン（指摘なし）。**

## 3. /app 導線（最優先KPI）の状況（GA4・2026-12-30取得）

- /app/ ページビュー **17**（前回18）／/categories/app-guide/ **7**（前回4・**増**＝一覧強化の初動効果か）／app_page_cta_click・app_store_click・google_play_click・iq121_ios/android_click **いずれも0**。
- 計測は生存確認済み＝「計測漏れ」ではなく「実際に未クリック」。
- ⚠ **ダウンロード系クリックが12-06から継続して0**。CTAの位置・文言が最大の改善点（未着手）。
- `iq121-japan` は 338imp/3click（CTR約0.9%・表示−44）＝露出大・流入薄が継続。指名クエリ「iq121」277imp/0clickと連動（§4）。FAQ改修は未反映。

## 4. コンテンツの勝ち筋（GSC 直近28日・2026-12-30取得）

- **情報安全（LINE）クラスタがサイト全体を牽引**：`line-okutte-ii-dame-joho` **46click/1,286imp/6.1位**（前回33click/1,016imp→**+13click・表示+270**、CTR3.2→3.6%）。`line-family-important-info-sharing` 13click/370imp。**先週の相互リンク補強が回遊を支えている可能性**。
- **ペット（看取り）クラスタは2番手**：`jikka-pet-nakunattara` 14click/604imp/5.8位。
- サイト全体：impressions **4,621**・clicks **133**（前回12-26取得比で impression +5%・click +5%／4週連続で表示伸長、click も再成長に転じた）。
- **新規インデックス**：`toyota-kikanko-seikatsu-guide`（スタッフ東海・家族の自立支援記事）が 36imp/51.4位で初登場。
- **構造的所見：クリックが再成長。勝ち筋は情報安全クラスタに集中。** 次の伸びは新規記事より“上位ページのCTR改善＋クラスタ集約”に依存。

## 5. 技術SEO・インデックス（2026-12-30取得）

- URL検査：監視13URLのうち **11件 PASS**。**2件が NEUTRAL＝「Crawled - currently not indexed」**：
  - https://www.oyamimamori.jp/articles/dementia-asset-management-family-trust/
  - https://www.oyamimamori.jp/articles/family-trust-cost-flow/
  - → Googleがクロール後にインデックスを見送り。家族信託クラスタの**重複感の解消・内容拡充・内部リンク**でインデックス復帰を狙う（放置すると検索流入外）。
- PageSpeed：CLS全URL **0**。モバイル最重は mimamori-camera-hikaku（LCP 3.28s・perf 88）、記事一覧 /articles/（LCP 3.11s・perf 89）。ヒーロー画像の最適化余地。
- **sitemap**：sitemap-index.xml は warnings/errors 0。**sitemap.xml 単独に error 1**（継続・GSCで内容確認推奨）。
- **GSC再クロール推奨URL（12-26以降に更新）**：
  - https://www.oyamimamori.jp/categories/app-guide/ （一覧強化）
  - https://www.oyamimamori.jp/articles/line-okutte-ii-dame-joho/ （相互リンク追加）
  - https://www.oyamimamori.jp/articles/line-family-important-info-sharing/ （相互リンク追加）
  - https://www.oyamimamori.jp/articles/kojin-joho-roei-jikka-bouhan/ （相互リンク追加）
- **A8広告掲載URL提出対象（公開後・運営者が実施）**：
  - 12-26以降は広告追加なし（提出対象の新規なし）。既掲載分（1stDogCafe＝oya-pet-gift-erabikata/・MANOMA＝kojin-joho-roei-jikka-bouhan/・ESET＝kazoku-smartphone-security/）は提出済みなら再提出不要。

## 6. 次アクション（提案 / 週次レポート連動）
1. **oya-phishing-taisaku のタイトル改修の最終判定** — 215imp/0click/5.4位。SERPスニペット反映を確認し、反映済みでも0clickなら案を作り直す【最優先】。
2. **家族信託2本の未インデックス対応** — 内容拡充・相互リンク・重複整理でインデックス復帰。
3. **安否確認クラスタ集約**（saigai-anpi 39位・anpi-kakunin-app-towa 30位）。
4. **/app CTAの位置・文言見直し**（ダウンロードクリック0・最優先KPI・未着手）。
5. 新規記事の追加は引き続き抑制し、既存上位ページのCTR改善とクラスタ整理を優先。

_注: 本番記事の公開・修正は人間確認後。通常記事にGoogle Indexing APIは使用しない。GSC/GA4/PageSpeedは2026-12-30本日フェッチ。広告の実クリック・成果テストは未実施。push・本番deployは未実施。_
