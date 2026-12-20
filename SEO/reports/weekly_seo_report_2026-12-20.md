# 週次SEOレポート — 2026-12-20
親みまもり研究所 / https://www.oyamimamori.jp/

> データ基準：GSC/GA4/PageSpeed は **最新取得分 2026-12-11**（本環境から新規取得不可・12-17 と同一スナップショット）。記事数・構成・広告は **2026-12-20 時点のリポジトリ実測**。

## 1. 全体サマリー（直近28日 / GSC・2026-12-11取得）
- 検索表示回数（impressions）: **2,380**
- クリック数（clicks）: **62**
- 平均CTR: **2.61%**
- 平均掲載順位: **15.2**
- インデックス：URL検査14件すべて PASS（Submitted and indexed）。sitemap-index.xml は警告0/エラー0。

## 2. 伸びているクエリ（クリック上位）
- 実家の犬が死んだ 帰省 — 4click / 58imp / 4.4位
- 実家の猫が死んだ — 2click / 17imp / 4.0位
- 高齢者見守りアプリおすすめ — 1click / 1imp / 20.0位
- 実家の犬が死んだ — 1click / 28imp / 6.0位
- lineで住所 送っても 大丈夫 — 1click / 7imp / 12.3位
- lineで パスワードを送る 危険 — 1click / 19imp / 8.7位

## 3. 改善すべきクエリ（11〜30位 × 表示多い）
- 高齢者 見守り gps — 20.5位 / 2imp → GPS比較記事を 12-19 に比較表/FAQ拡充済み（効果計測は次回フェッチ後）
- 高齢者一人暮らし限界 — 27.0位 / 1imp → 一人暮らし対策記事＋見極め記事（oya-hitorigurashi-genkai-mikiwame）で受け皿設置済み

## 4. 伸びているページ
- https://www.oyamimamori.jp/articles/jikka-pet-nakunattara/ — 18click / 499imp / 6.6位
- https://www.oyamimamori.jp/ — 16click / 29imp / 6.7位
- https://www.oyamimamori.jp/articles/line-family-important-info-sharing/ — 8click / 246imp / 7.2位
- https://www.oyamimamori.jp/articles/mimamori-gps-hikaku/ — 5click / 127imp / 22.2位
- https://www.oyamimamori.jp/iq121-japan/ — 3click / 348imp / 6.5位
- https://www.oyamimamori.jp/articles/homecoming-family-talk/ — 2click / 13imp / 6.8位

## 5. 改善すべきページ（表示多いがクリック少）
- https://www.oyamimamori.jp/articles/smartphone-lost-family-preparation/ — 92imp / 1click / 12.4位（12-17 にタイトル/導入/CTA見直し済み）
- https://www.oyamimamori.jp/articles/kourei-hitorigurashi-taisaku/ — 66imp / 1click / 45.9位（12-17 に見出し再設計済み）
- https://www.oyamimamori.jp/categories/app-guide/ — 71imp / 1click / 25.6位
- https://www.oyamimamori.jp/iq121-japan/ — 348imp / 3click（露出大きいがCTR 0.9%）

## 6. /app 導線の状況（GA4 app_funnel・2026-12-11取得）
- /app/ ページビュー（集計期間内合計）: **8**
- /categories/app-guide/ ページビュー: **10**
- app_page_cta_click / app_store_click / google_play_click: **0**
- ⚠ ページは見られているがダウンロード系クリックが発生していない。**CTAの位置・文言の見直しが最優先KPI**（12-06 以降継続課題）。

## 7. PageSpeed 改善点（2026-12-11取得）
- CLS は全URLで **0**（レイアウトシフトなし）。best practices / SEO スコアはほぼ満点。
- モバイルで最も重いのは **記事一覧 /articles/（LCP ≈ 3.6s・performance 85）**。TBT も 65ms と高め → 一覧ページの画像/初期描画を要確認。
- 個別記事のモバイルLCPは概ね 0.9〜2.6s で良好。大きな問題は検出なし。

## 8. 直近の実施（12-17〜12-20）
1. GPS見守り比較（mimamori-gps-hikaku）に比較表/FAQ拡充 → 「高齢者 見守り gps」のTOP10化を狙う。
2. 見守りの役割整理（mimamori-camera-hikaku）：カメラ・センサー（MANOMA等）＝在宅確認／Roll Call＝安否／IQ121＝情報整理 を明確化。
3. 親のスマホ安全（kazoku-smartphone-security を .md→.mdx 化）：基本対策を主軸にESETを1本だけPR表記付きで掲載。OS別機能差（iOSはウイルス対策非対応）を明記。
4. 新規公開：ai-bill-of-rights-family-safety（draft解除）。

## 9. 今週改善すべき既存記事（候補）
- https://www.oyamimamori.jp/categories/app-guide/ — 一覧導入文/内部リンク強化（25.6位・CTR低）
- https://www.oyamimamori.jp/iq121-japan/ — 露出大・CTR0.9%。機能理解→/appへの導線を明確化（最優先KPIと連動）
- ペット看取りクラスタ（jikka-pet-nakunattara 等）の相互内部リンク強化で最大の伸び筋を面で確保
- 金融・セキュリティクラスタ（kazoku-smartphone-security／PQC／サイバー攻撃）の相互内部リンク整備

## 10. 注意点
- 本番記事の公開・修正は必ず人間確認後（このレポートは提案＋実測のみ）。push・本番deployは未実施。
- GSC/GA4 の最新取得は 2026-12-11。12-11以降に追加/改修した記事の実測は次回フェッチ後。
- 通常記事に Google Indexing API は使わない（規約違反のため）。GSC再クロール対象は Listing レポート §5 参照。
