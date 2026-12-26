# 週次SEOレポート — 2026-12-26

親みまもり研究所 / https://www.oyamimamori.jp/

> データ基準：GSC/GA4/PageSpeed/URL検査は **2026-12-26 に新規取得（本日フェッチ・直近28日＝2026-11-28〜12-26）**。記事数・構成・広告は **2026-12-26 時点のリポジトリ実測**。前回＝12-23取得、前々回＝12-20取得。

## 1. 全体サマリー（直近28日 / GSC・ページ単位集計）

| 指標 | 12-20 | 12-23 | **12-26** | 前回(12-23)比 |
|---|---|---|---|---|
| 表示回数 impressions | 3,797 | 4,141 | **4,416** | +275 / **+7%** |
| クリック数 clicks | 121 | 125 | **127** | +2 / +2% |
| 平均CTR | 3.19% | 3.02% | **2.88%** | **−0.14pt** |
| 平均掲載順位(表示加重) | 13.0 | 12.9 | **13.0** | ほぼ横ばい |
| 表示のあったページ数 | 111 | 114 | **116** | +2 |

- インデックス：URL検査13件すべて **PASS**（Submitted and indexed・INDEXING_ALLOWED・robots ALLOWED・canonical一致・fetch SUCCESSFUL）。sitemap-index は warnings/errors 0。sitemap.xml 側に error 1（下記§7・§10）。
- **所見：表示は3週連続で伸長（12-20比 +16%）だが、クリックの伸びはさらに鈍化しCTRが連続低下**。これは先週と同じ構造的課題＝「上位表示されているのに0clickのページ・クエリ」が依然として多い（§3・§5）。
- **先週コミットしたCTR改善（oya-phishing / kazoku-smartphone-security / teiden のタイトル・メタ改修、iq121-japan FAQ追加／コミット b755d39）は、まだGoogleの再クロール・スニペット反映待ち**。該当ページは本日時点でも0clickのまま（反映には数日〜2週間かかる。効果判定は次回以降）。

## 2. 伸びているクエリ（クリック上位・12-26）
- lineで住所 送っても大丈夫（表記ゆれ2種合算）— 13click / 180imp / 4.0〜4.4位（情報安全クラスタの最大流入源）
- 実家の犬が死んだ 帰省 — 4click / 55imp / 3.5位
- 実家の犬が死んだ — 2click / 48imp / 5.0位
- line 住所 送る — 1click / 28imp / 8.0位

## 3. 改善すべきクエリ（上位表示なのに0click＝CTRの取りこぼし）
**先週からの最大課題が継続。改修済みページは反映待ちで、まだ数値に出ていない。**
- **iq121 — 7.3位 / 304imp / 0click**（指名クエリ最大の取りこぼし。/iq121-japan。先週FAQ追加済みだが反映待ち）
- **親 スマホ スパム 危険 — 4.8位 / 122imp / 0click**（oya-phishing-taisaku。タイトルに「スパム・迷惑メール」を補う改修を b755d39 で実施済み→反映待ち）
- **親 スパム 危険 — 1.5位 / 67imp / 0click**（ほぼ1位なのに0click。同上・反映待ち）
- line 住所 送る 危険 — 6.0位 / 58imp / 0click（line-okutte系に集約余地）
- iq121とは — 4.3位 / 51imp / 0click
- 見守り おすすめアプリ — 17.0位 / 42imp / 0click
- 親 フィッシング — 17.4位 / 33imp / 0click

## 4. 伸びているページ（GSC 直近28日・12-26）
- https://www.oyamimamori.jp/articles/line-okutte-ii-dame-joho/ — **33click / 1,016imp / 6.2位**（情報安全クラスタの筆頭。前回28click/810impから **+5click・表示+206** で継続成長。初の1,000imp超え）
- https://www.oyamimamori.jp/articles/jikka-pet-nakunattara/ — 18click / 618imp / 5.7位（ペット看取りの柱。表示は−33で小休止）
- https://www.oyamimamori.jp/articles/line-family-important-info-sharing/ — 14click / 362imp / 7.1位（表示+30）
- https://www.oyamimamori.jp/articles/mimamori-gps-hikaku/ — 5click / 95imp / 20.8位
- https://www.oyamimamori.jp/articles/kazoku-shashin-nas-backup/ — 4click / 85imp（表示+23）
- https://www.oyamimamori.jp/iq121-japan/ — 3click / 382imp / 6.8位（露出大・CTR低が継続＝0.8%）

## 5. 改善すべきページ（表示多いがクリック少・12-26）
- https://www.oyamimamori.jp/articles/oya-phishing-taisaku/ — **205imp / 0click / 5.3位**（最大の取りこぼしが継続。先週タイトル/メタ改修済み＝b755d39、再クロール待ち。次回で効果判定）
- https://www.oyamimamori.jp/categories/app-guide/ — 91imp / 0click / 21.6位（一覧ページ。導入文・内部リンク強化余地）
- https://www.oyamimamori.jp/articles/kazoku-smartphone-security/ — 78imp / 0click / 9.5位（タイトル再設計済み・反映待ち）
- https://www.oyamimamori.jp/articles/saigai-anpi-kakunin-houhou/ — 77imp / 0click / 33.9位（順位低。見出し・検索意図適合が必要）
- https://www.oyamimamori.jp/articles/anpi-kakunin-app-towa/ — 72imp / 0click / 31.8位
- https://www.oyamimamori.jp/articles/kourei-hitorigurashi-taisaku/ — 68imp / 0click / 54.0位（順位が大きく低い。見出し・本文の再設計が必要）
- https://www.oyamimamori.jp/articles/teiden-tsushin-shougai-renraku/ — 49imp / 0click / 13.7位（先週11.4位→13.7位にやや後退。タイトル強化は実施済み・反映待ち）
- https://www.oyamimamori.jp/articles/mimamori-app-osusume-hikaku-2026/ — 43imp / 0click / 40.7位

## 6. /app 導線の状況（GA4 app_funnel・2026-12-26取得）
- /app/ ページビュー（集計期間内合計）: **18**（前回17）
- /categories/app-guide/ ページビュー: **4**（前回10・減）
- app_page_cta_click / app_store_click / google_play_click / iq121_ios_click / iq121_android_click: **いずれも0**（計測拡張済み fetch_ga4_api.py=b755d39 で全コンバージョンイベントを捕捉するようにしたが、28日で発火実績0＝「計測漏れ」ではなく「実際にクリックされていない」ことを確認済み）。
- ⚠ **ページは見られているがダウンロード系クリックが依然0**（12-06から継続・未解消）。**CTAの位置・文言の見直しが最優先KPI**。
- GA4全体イベント（28日）: page_view 663・session_start 355・first_visit 267・form_start 14・click 13・scroll 69。

## 7. PageSpeed 改善点（2026-12-26取得）
- CLS は全URLで **0**（レイアウトシフトなし）。best practices / SEO スコアはほぼ満点。
- トップ /（モバイル）は **LCP 0.99s・perf 99**、/app/（モバイル）**LCP 0.91s・perf 100**、記事一覧 /articles/ は **LCP 2.86s・perf 96** と良好。
- モバイルで最も重いのは **parents-house-disaster-supplies-checklist（LCP 2.54s・perf 94）** と **dementia-asset-management-family-trust（LCP 2.62s・perf 97）**。先週モバイル最重だった furusato-tax-with-parents は **LCP 2.48s・perf 98** まで改善（前回3.54s）。
- 全体に先週より数値が良化。致命的な遅延ページはなし。

## 8. 今週の重点アクション（CTR改善にフォーカス）
1. **先週のタイトル/メタ改修の効果判定を待つ** — oya-phishing-taisaku・kazoku-smartphone-security・teiden・iq121-japan FAQ は b755d39 で反映済み。Googleの再クロール後にCTRが動くかを次回レポートで確認。**追加の文言いじりは反映を見てから**。
2. **categories/app-guide の一覧ページ強化** — 91imp/0click/21.6位。導入文の追加と、配下の勝ち筋記事（line-okutte系・anpi系）への内部リンクでクリック誘導。
3. **/app CTAの位置・文言見直し【最優先KPI】** — PVはあるがダウンロードクリック0（計測は生存確認済み）。ストアバッジをファーストビューに置くなど導線設計の是正。
4. **kourei-hitorigurashi-taisaku（54位）・saigai-anpi-kakunin-houhou（34位）** — 順位が低く表示だけ多い。検索意図に合わせた見出し再設計が必要（反映待ち群とは別枠の低順位改善）。
5. 「lineで住所」系の表記ゆれ群 → line-okutte-ii-dame-joho / line-family への内部リンク集約を継続。情報安全クラスタは1,016impに到達し、面で押さえられつつある。

## 9. 今週改善すべき既存記事（5本）
- https://www.oyamimamori.jp/categories/app-guide/ — 91imp/0click/21.6位。一覧の導入文＋内部リンク強化（新規）
- https://www.oyamimamori.jp/articles/kourei-hitorigurashi-taisaku/ — 68imp/0click/54位。見出し・本文の検索意図適合
- https://www.oyamimamori.jp/articles/saigai-anpi-kakunin-houhou/ — 77imp/0click/34位。見出し再設計
- https://www.oyamimamori.jp/articles/anpi-kakunin-app-towa/ — 72imp/0click/32位。安否確認クラスタの集約・内部リンク
- https://www.oyamimamori.jp/iq121-japan/ — 指名355imp/0click。FAQ改修の反映を確認しつつ、/app導線を上部へ

## 10. 注意点
- 本番記事の公開・修正は必ず人間確認後（このレポートは提案＋実測のみ）。push・本番deployは未実施。
- 本レポートの数値は **2026-12-26 本日フェッチ**。前回比は12-23取得、前々回比は12-20取得との比較。
- 通常記事に Google Indexing API は使わない（規約違反のため）。
- **sitemap.xml に error 1**（sitemap-index 側は 0）。sitemap-index.xml が正本として機能していれば実害は小さいが、GSCのサイトマップ画面で内容を一度確認推奨（単独の sitemap.xml が旧式/重複登録の可能性）。
- 今週の構造的所見：**表示（露出）は3週連続で伸長、課題は依然CTR（クリック率）。** 先週のCTR改修はGoogle反映待ちで数値未反映。**効果が出るまでは追加改修を急がず反映を待ち、並行して app-guide一覧・低順位ページ・/app導線を進めるのが最適**。
