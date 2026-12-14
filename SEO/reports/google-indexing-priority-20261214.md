# Google Search Console 登録・更新対象URL 優先度リスト（2026-12-14）

- サイト: https://www.oyamimamori.jp/
- 作成: 2026-12-14（親みまもり研究所 編集部）
- 基準コミット: `08341c9`（push済み・全記事公開中）／本リストの技術検証は `08341c9` のビルド成果物（dist/）と公開URLに対して実施
- 本リストはローカル管理用。**GSCへの実際の登録申請（URL Inspection → インデックス登録をリクエスト）は運営者が手動で実施**する。Google Indexing API は通常記事には使用しない（求人・ライブ配信用のため）。
- HTTPステータス・canonical・noindex・sitemap掲載は実測値。**GSCのインデックス状況・最終クロール日時は本環境からGSC APIにアクセスできないため「未確認」**。運営者がGSCで確認のこと。

## 区分の定義
- **S**：新規公開・未登録の可能性が高い重要記事 → 最優先でインデックス登録をリクエスト
- **A**：大幅更新した記事・IQ121コンバージョンページ → 更新を反映させるため再クロールをリクエスト
- **B**：内部リンク・SEOを改善した関連ハブ記事 → 必要に応じてリクエスト（優先度中）
- **C**：登録済み・大きな変更なし → **再申請不要**

> 注記：今回の変更（共有ボタン・リアクション・OGP拡張）は全記事共通テンプレートへの追加だが、**本文・更新日は変更していない**ため、これ自体を理由に全記事を再申請対象にはしない（Googleの再クロールに委ねる）。下表のA/Bは本文・内部リンクの実質更新があったものに限定。

---

## S：新規公開・最優先

| 優先 | タイトル | URL | 区分 | 更新理由 | HTTP | canonical | noindex | sitemap | GSC状況 | 最終クロール | 申請要否 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| S1 | ペットの健康記録をアプリで管理するには？通院・ワクチン・写真をIQ121でまとめる使い方 | https://www.oyamimamori.jp/articles/iq121-pet-health-records | 新規(12/11) | 新規How-to記事。ペット健康管理アプリ系の新規検索意図 | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |
| S2 | IQ121の写真・動画アルバム機能｜家族やペットの思い出を残す使い方 | https://www.oyamimamori.jp/articles/iq121-family-photo-album | 新規(12/11) | 新規How-to記事。家族写真整理アプリ系の新規検索意図 | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |
| S3 | 親の預金は大丈夫？米銀破綻と預金保険から考える家族のお金の備え | https://www.oyamimamori.jp/articles/parents-savings-deposit-insurance | 新規(12/13) | 最新記事。預金保険・家族資産の新規検索意図 | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |
| S4 | 実家の着物整理・買取 | https://www.oyamimamori.jp/articles/jikka-kimono-seiri-kaitori | 新規(12/07) | 新規A8案件連動記事。着物買取の新規検索意図 | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |
| S5 | 実家の仏壇供養・処分 | https://www.oyamimamori.jp/articles/jikka-butsudan-kuyo-shobun | 新規(12/07) | 新規A8案件連動記事。仏壇処分の新規検索意図 | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |
| S6 | LINEで送っていい情報・ダメな情報 | https://www.oyamimamori.jp/articles/line-okutte-ii-dame-joho | 新規(12/06) | 新規記事。LINE×家族情報の新規検索意図 | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |
| S7 | 家族を守る耐量子暗号（PQC）入門 | https://www.oyamimamori.jp/articles/post-quantum-cryptography-family-security | 新規(12/06)/更新(12/10) | 新規記事＋本文更新。PQC×家族セキュリティ | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |

## A：大幅更新・IQ121コンバージョンページ

| 優先 | タイトル | URL | 区分 | 更新理由 | HTTP | canonical | noindex | sitemap | GSC状況 | 最終クロール | 申請要否 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A1 | IQ121 Japan（機能紹介・料金・DL） | https://www.oyamimamori.jp/iq121-japan | 大幅更新 | 「IQ121でできること」6機能カード追加・各機能記事への導線追加（88fccc5/f5608d5） | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |
| A2 | アプリ紹介（/app） | https://www.oyamimamori.jp/app | 大幅更新 | ファーストビューにストアCTA・「IQ121を使う理由」3カード追加（8682449/f5608d5） | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | **要** |
| A3 | IQ121のレシピ機能 | https://www.oyamimamori.jp/articles/iq121-recipe-kinou | コンバージョン | IQ121機能記事（family-record）。新規2記事と相互導線 | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | 任意 |

## B：内部リンク・SEO改善ハブ

| 優先 | タイトル | URL | 区分 | 更新理由 | HTTP | canonical | noindex | sitemap | GSC状況 | 最終クロール | 申請要否 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| B1 | ペットの情報を家族で共有する方法 | https://www.oyamimamori.jp/articles/oya-pet-kazoku-joho-kyoyu | 内部リンク改善 | 新規S1へ相互リンク追加（88fccc5） | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | 任意 |
| B2 | ペットの写真・思い出の残し方 | https://www.oyamimamori.jp/articles/oya-pet-shashin-omoide | 内部リンク改善 | 新規S2へ相互リンク追加（88fccc5） | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | 任意 |
| B3 | 家族の写真・動画をNASでバックアップ | https://www.oyamimamori.jp/articles/kazoku-shashin-nas-backup | 内部リンク改善 | 新規S2へリンク追加（88fccc5）＋11/27にA8広告追加 | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | 任意 |
| B4 | 親が亡くなった後にやること | https://www.oyamimamori.jp/articles/oya-nakunatta-ato-yarukoto | 内部リンク改善 | クラスタ内部リンク強化（8682449） | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | 任意 |
| B5 | 実家じまいの最初のステップ | https://www.oyamimamori.jp/articles/jikka-jimai-first-steps | 内部リンク改善 | 着物・仏壇記事へリンク追加（8682449） | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | 任意 |
| B6 | 実家の家の不用品片付け | https://www.oyamimamori.jp/articles/oya-ie-huyouhin-katazuke | 内部リンク改善 | 着物・仏壇記事へリンク追加（8682449） | 200 | 一致 | なし | 掲載 | 未確認 | 未確認 | 任意 |

## C：登録済み・変更なし（再申請不要）

- https://www.oyamimamori.jp/articles/kazoku-shashin-douga-anzen-kyoyu （写真共有の安全性・今回実質変更なし）
- https://www.oyamimamori.jp/articles/mimamori-shukatsu-app-hikaku （見守り/終活アプリ比較・今回実質変更なし）
- 上記S/A/B以外の既存記事（全156記事中、今回本文変更のないもの）はすべてC扱い。**共有ボタン・OGP拡張はテンプレート追加のみで本文・更新日を変更していないため、再申請しない**（Googleの通常再クロールに委ねる）。

---

## 補足・未確認事項
- **GSCインデックス状況・最終クロール日時は「未確認」**。本環境からGSC（Search Console）APIへアクセスできないため、実際のカバレッジ（インデックス済み/未登録/除外）は運営者がGSCで確認のこと。SEO/data の最新GSCエクスポートは `gsc_page_queries_2026-12-11.csv`（ページ×クエリのクリック/表示のみで、カバレッジ情報は含まない）。
- sitemap: `https://www.oyamimamori.jp/sitemap-index.xml` → `sitemap-0.xml`（175 URL）に上記S/A/Bすべて掲載済み。robots.txt にも sitemap 記載あり。
- 末尾スラッシュ: 公開URLは `/articles/<slug>/`（末尾スラッシュ）、canonicalは `https://www.oyamimamori.jp/articles/<slug>`（スラッシュなし）。サイト全体で一貫（Astro既定）。301で正規化される設計のため問題なし。
- 申請手順（運営者）: GSC → URL検査 → 対象URLを入力 → 「インデックス登録をリクエスト」。S区分を最優先、次にA。B/Cは原則不要。
