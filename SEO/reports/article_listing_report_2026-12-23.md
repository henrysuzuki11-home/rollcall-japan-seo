# 親みまもり研究所 記事 Listing / ヘルスチェックレポート — 2026-12-23

対象: https://www.oyamimamori.jp/ ／ `src/content/articles/*.md(x)`（Astro）
> 記事数・構成・アフィリは **2026-12-23 時点のリポジトリ実測**。GSC/GA4/PageSpeed/URL検査は **2026-12-23 に新規取得（本日フェッチ）**。

## 1. 記事数・構成

| 指標 | 12-17 | 12-20 | **12-23** |
|---|---|---|---|
| 公開記事（md/mdx） | 156 | 159 | **160**（md 97 / mdx 63） |
| 下書き（draft:true） | 0 | 0 | **0** |
| title / description 欠落 | 0 | 0 | **0**（全記事あり） |

前回（12-20）比 **+1記事**。差分：**kojin-joho-roei-jikka-bouhan.mdx**（個人情報漏えい後の実家防犯・MANOMA広告掲載・family-security、ba1e154でコミット済み）。IQ121投資家導線（investor.astro ほか、f8c9400）はページ側の変更で記事数には不算入。

### カテゴリー分布（10カテゴリー）
| カテゴリー | 記事数 | 前回比 |
|---|---|---|
| important-info（備える・手続き） | 43 | ― |
| family-communication（家族の連絡・会話） | 35 | ― |
| app-guide（アプリ活用） | 15 | ― |
| **family-security（情報の安全）** | **14** | **+1** |
| family-record（記録・情報整理） | 13 | ― |
| elderly-care（介護・見守り） | 11 | ― |
| disaster（防災） | 11 | ― |
| oya-recipe（親の食事） | 9 | ― |
| safety-check（安否確認） | 5 | ― |
| oyako-anshin（親子の安心） | 4 | ― |

## 2. アフィリエイト／広告の健全性

- A8サービス広告定義（`src/data/a8ServiceAds.ts`）：**広告エントリ 48件（isActive:true 46件／終了処理済み 2件＝pet-memorial・pet-goods）**。全稼働エントリに `disclosure:'PR'` 設定済み。約43カテゴリーに分散。
- **直近の追加（12-20コミット分）**：
  - **MANOMA（ソニー）** — `kojin-joho-roei-jikka-bouhan.mdx` に **インラインテキストリンク1本**（A8計測URL `4BIUFN+20MXCQ+59J2+5Z6WX` 改変なし、`rel="sponsored nofollow noopener"`＋`data-affiliate-*` 計測、first-viewにPR開示）。防犯「セキュリティセット」の着地で記事テーマと一致。「親の見守りセットの申込」とは誤表示していない。初期設定代行時の解約違約金（11,000円税込）を明記。
  - **セコム・ALSOK** — **広告掲載【保留】**（ValueCommerce提携待ち）。公式情報ベースの役割比較のみ、広告コード不掲載。ALSOK「まもるっく」は成果対象外。
  - **ESET（キヤノンITS）**（12-19）— `kazoku-smartphone-security.mdx` にインラインテキストリンク1本（計測URL改変なし・first-view開示・iOS非対応明記）。
- 開示は `AffiliateDisclosure` で一括描画。描画系コンポーネントはすべて広告／PR／アフィリエイト表記を内包。`ArticleLayout` の AFFILIATE_BUDGET=4＝1記事あたり広告最大4枠。`hasAffiliate` の無い記事はIQ121アプリCTAを表示。
- A8広告コード（clickUrl/バナー/1px計測）は改変なしで登録。JobPosting構造化データは不付与。

**判定：開示欠落0・広告量制限あり・掲載記事限定ガードあり・セコム/ALSOKは提携未確認につき保留＝クリーン（指摘なし）。**

## 3. /app 導線（最優先KPI）の状況（GA4・2026-12-23取得）

- /app/ ページビュー **17**（前回16）／/categories/app-guide/ **10**（前回10）／app_page_cta_click・app_store_click・google_play_click **いずれも0**。
- ⚠ **ページは見られているがダウンロード系クリックが依然0**（12-06から継続・未解消）。CTAの位置・文言が最大の改善点。
- `iq121-japan` は 383imp/3click（CTR約0.8%・前回5click→3clickに後退）＝露出大・流入薄が悪化。指名クエリ「iq121」299imp/0clickと連動（§4）。

## 4. コンテンツの勝ち筋（GSC 直近28日・2026-12-23取得）

- **情報安全（LINE）クラスタが首位を固める**：`line-okutte-ii-dame-joho` **28click/810imp/6.3位**（前回22click/626imp→表示+184・click+6で継続成長）、`line-family-important-info-sharing` 17click/332imp。
- **ペット（看取り）クラスタが引き続き突出**：`jikka-pet-nakunattara` 20click/651imp/5.7位、「実家の犬が死んだ 帰省」3.5位・「実家の猫が死んだ」4.5位。
- **トップページ**：28click/57imp＝指名・ブランド流入が堅調。
- サイト全体：impressions **4,141**・clicks **125**（前回12-20取得比で impression +9%・click +3%／12-11比では impression +74%・click +102%）。
- **構造的所見：表示は伸び続けているがクリックの伸びが鈍化。次の成長は新規記事より“上位表示ページのCTR改善”に依存**（§下記・週次§8と連動）。

## 5. 技術SEO・インデックス（2026-12-23取得）

- URL検査13件すべて PASS（Submitted and indexed・INDEXING_ALLOWED・robots ALLOWED・canonical一致・fetch SUCCESSFUL）。sitemap 2本とも送信/状態確認OK。
- PageSpeed：CLS全URL **0**。トップ / は LCP 2.72s・perf 92、記事一覧 /articles/ は LCP 2.78s・perf 96。モバイル最重は **furusato-tax-with-parents（LCP 3.54s・perf 87）**＝ヒーロー画像要確認。/about/ ほかは LCP 0.90s・perf 100。
- **GSC再クロール推奨URL（12-20以降に更新・新規）**：
  - https://www.oyamimamori.jp/articles/kojin-joho-roei-jikka-bouhan/ （新規公開・MANOMA掲載）
  - https://www.oyamimamori.jp/iq121-japan/investor/ （投資家導線を大幅改修）
  - https://www.oyamimamori.jp/iq121-japan/ （投資家カード更新）
  - https://www.oyamimamori.jp/about/ （事業・投資家の方の行を追加）
- **A8広告掲載URL提出対象（公開後・運営者が実施）**：
  - MANOMA（programId s00000024563001）: https://www.oyamimamori.jp/articles/kojin-joho-roei-jikka-bouhan/
  - ESET: https://www.oyamimamori.jp/articles/kazoku-smartphone-security/
  - セコム・ALSOK／旧MANOMA見守りセットは掲載保留のため提出なし。

## 6. 次アクション（提案 / 週次レポート連動）
1. **oya-phishing-taisaku のタイトル/メタ改修【最優先】** — 193imp/0click/5.2位。「スパム・迷惑メール・SMS」を補い「親 スパム 危険」(1.5位/64imp/0click)・「親 スマホ スパム 危険」(4.8位/126imp/0click) の検索意図に一致させる。
2. **/iq121-japan のタイトル/説明文** — 指名「iq121」「iq121とは」で合計350imp/0click。CTR化の余地が最も大きい。
3. **/app CTAの位置・文言見直し** — PVはあるがダウンロードクリック0の是正（最優先KPI・継続課題）。
4. teiden-tsushin-shougai-renraku（11.4位）をタイトル強化でTOP10化。
5. 新規記事の追加は抑制し、**上位表示ページのスニペット最適化を優先**（露出→クリック転換フェーズ）。

_注: 本番記事の公開・修正は人間確認後。通常記事にGoogle Indexing APIは使用しない。GSC/GA4/PageSpeedは2026-12-23本日フェッチ。push・本番deployは未実施。_
