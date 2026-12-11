# IQ121 デモアルバム用 AI生成画像 制作指示書（未生成）

作成日: 2026-12-11 ／ 更新: 2026-12-11（ビジュアル全面改善後）
目的: 公開記事「IQ121の写真・動画アルバム機能」「ペットの健康記録をアプリで管理する使い方」で、
実機のライブラリー/アルバム画面を**PIIなしで**見せるためのデモ素材を用意する。

## ビジュアル改善後の実装状況（重要）

ペット記事・アルバム記事・/iq121-japan・/app は、**写真がなくても完成する**ように、
アイコン＋配色ベースのコンポーネント（FeatureGrid / AppShowcase / FeatureSteps）で再設計済み。
本番ページに壊れた画像枠・「準備中」表示は一切なし。下記の写真は**差し替えるだけで質が上がる任意強化素材**。

### 第一優先ヒーロー写真（10〜12枚）
| 公開用webp（想定） | 用途・差し込み先 | 内容 | 比率 |
|---|---|---|---|
| iq121-pet-hero.webp | ペット記事 heroImage 差し替え候補 | 60代後半の日本人女性と柴犬が縁側で寄り添う | 16:9 |
| iq121-family-hero.webp | アルバム記事 heroImage 差し替え候補 | 日本の家族3世代の自然な日常スナップ | 16:9 |
| 以降（柴犬の成長／家族旅行／孫の誕生日／昔の家族写真イメージ／母と娘の家庭料理／高齢夫婦の日常／犬の通院イメージ／ペットのお世話）はアルバムギャラリーのカバー差し替えに使用 | アルバムギャラリーの各カバー | 本文下のアルバム表 A〜E 参照 | 4:3 / 1:1 |

同一の架空家族・同一の柴犬で一貫性を保つこと。自然光・生活感のある実写風。実在人物は不可。

### 推奨保存先（原本はローカル・public直下へは最適化済みのみ）
```
Creative/iq121-demo-albums/
  01_pet_kotaro/ 02_family_travel/ 03_grandchildren/
  04_family_history/ 05_family_recipes/ 06_parents_daily_life/
```
public/images/articles/ には最適化済みwebpのみ配置する。AI生成画像は「利用イメージ／AI生成画像」と明示。

## 現状と重要な前提

- Claude Code（本セッション）には画像生成ツールがないため、**画像は未生成**です。
- 提供された実機スクショ（Screenshots/IMG_0840〜0843）のうち、
  - ✅ **IMG_0841（ペット登録フォーム・空欄）** は個人情報なし → トリミングのうえ
    `public/images/articles/iq121-pet-registration.webp` として採用済み。
  - ⛔ **IMG_0842（アルバム一覧）**：実在の旅行地名・日付入りのアルバム名（例：海外都市名＋具体日付）、
    ファイル数、実人物のサムネイルを含む → **公開不可**。
  - ⛔ **IMG_0843（ライブラリー）**：実在の家族写真・乳児・古い家族写真・具体的な搭乗/空港情報・
    酒類・体重計の数値などを含む → **公開不可**。
  - ⚠️ **IMG_0840（ホーム画面）**：犬猫バナー・人物（レガシー）バナーはブランド/ストック素材。
    Web掲載には利用権限の確認が必要。全スクショ共通で上部に音楽再生（私的）の表示が写り込み。

→ アルバム/ライブラリー画面は、**AI生成した架空のデモ写真をデモアカウントに登録してから撮影**する方針。

## 運営者の作業フロー

1. 下記プロンプトでAI画像を生成（同一の架空家族・同一の犬で一貫性を保つ）。
2. IQ121のデモアカウントに、アルバム別に写真を登録する。
3. アプリ上で「ライブラリー」「アルバム一覧」「アルバム詳細」のスクショを撮影。
4. 上部ステータスバー/Dynamic Islandを避けるか、トリミングで除去。
5. `public/images/articles/` に下記ファイル名でwebp化（幅720〜800px・品質80前後・EXIF除去）。
6. 記事側に `heroImage` 追加または本文へインライン挿入（人間確認後）。
   - 実機で作成していないUIを合成した「架空のUI画像」は作らないこと。
   - 公開時は必要に応じてキャプションに「利用イメージ／AI生成画像」を明記。

## 共通のデモ家族設定（全画像で統一）

- 60代後半の日本人夫婦 / 40代の娘 / 娘の家族と孫（未就学〜小学校低学年） / 柴犬（名前の設定: コタロウ）
- 一般的な日本の住宅・生活環境。過度な高級感は避ける。自然な生活写真。
- 実在の有名人は生成しない。ロゴ・ウォーターマーク・不自然な指/顔/文字を排除。
- アスペクト比: 原則 4:3 または 1:1（アプリのサムネイル表示に合わせる）。動画枠は 16:9 も可。

## アルバム構成と枚数（合計20〜24枚目安）

### A. 愛犬・コタロウの成長記録（5枚）
| ファイル名 | 内容 | 比率 |
|---|---|---|
| demo-kotaro-puppy.jpg | 柴犬の子犬が畳の部屋でくつろぐ | 1:1 |
| demo-kotaro-park.jpg | 公園で散歩する柴犬（リード付き・飼い主の手元のみ） | 4:3 |
| demo-kotaro-home.jpg | ソファ横で眠る柴犬 | 4:3 |
| demo-kotaro-birthday.jpg | 犬用ケーキと柴犬（誕生日イメージ・人物は手元程度） | 1:1 |
| demo-kotaro-senior.jpg | 穏やかな表情のシニア期の柴犬 | 4:3 |

### B. 家族旅行・温泉イメージ（5枚）
| ファイル名 | 内容 | 比率 |
|---|---|---|
| demo-trip-family.jpg | 架空の家族の記念写真（顔は自然・特定の実在地名を出さない） | 4:3 |
| demo-trip-scenery.jpg | 日本の山と湖の観光地風景（人物なし） | 4:3 |
| demo-trip-meal.jpg | 旅館の和食膳 | 1:1 |
| demo-trip-ryokan.jpg | 和室の旅館の室内 | 4:3 |
| demo-trip-generations.jpg | 祖父母・娘家族・孫が並ぶ後ろ姿 | 4:3 |

### C. 孫の成長記録（4枚）
| ファイル名 | 内容 | 比率 |
|---|---|---|
| demo-grandchild-birthday.jpg | 誕生日ケーキと小さな子ども（顔は自然） | 1:1 |
| demo-grandchild-entrance.jpg | 入学式イメージ（ランドセル・桜・後ろ姿） | 4:3 |
| demo-grandchild-meal.jpg | 家族の食卓を囲む様子 | 4:3 |
| demo-grandchild-grandparents.jpg | 祖父母と孫が手をつなぐ（手元中心） | 1:1 |

### D. 実家の思い出（4枚）
| ファイル名 | 内容 | 比率 |
|---|---|---|
| demo-jikka-oldphoto.jpg | 昔の家族写真をイメージした色あせた風合いの一枚 | 4:3 |
| demo-jikka-parents-young.jpg | 若い頃の夫婦のレトロ写真イメージ | 4:3 |
| demo-jikka-garden.jpg | 日本家屋の庭 | 4:3 |
| demo-jikka-gathering.jpg | 居間での家族の集まり（後ろ姿中心） | 4:3 |

### E. 母の料理・家族の食卓（4〜6枚）
| ファイル名 | 内容 | 比率 |
|---|---|---|
| demo-recipe-homecooking.jpg | 家庭的な和食の皿 | 1:1 |
| demo-recipe-osechi.jpg | お正月のおせち・食卓 | 4:3 |
| demo-recipe-cooking.jpg | 台所で料理する年配女性の手元 | 4:3 |
| demo-recipe-table.jpg | 家族団らんの食卓（後ろ姿・手元中心） | 4:3 |

## 公開用webp（撮影後に作成する想定ファイル名）

| webp名 | 用途 |
|---|---|
| iq121-photo-library-demo.webp | ライブラリー画面（デモ写真で埋めた一覧） |
| iq121-photo-album-demo.webp | アルバム一覧（架空のアルバム名） |
| iq121-pet-family-usecase.webp | ペット成長アルバムの詳細 |
| iq121-family-travel-usecase.webp | 家族旅行アルバムの詳細 |

※ ペット登録フォーム `iq121-pet-registration.webp` は実機スクショから作成済み・採用済み。

## 生成プロンプト例（共通スタイル）

> Photorealistic, natural everyday Japanese family life, warm soft daylight, candid home-snapshot feel,
> ordinary middle-class Japanese home, no logos, no text, no watermark, realistic hands and faces,
> consistent same shiba inu dog named reference across images. Avoid luxury/staged advertising look.

各アルバムの「内容」列を上記スタイルに続けて指定し、同一の犬・同一の家族構成を保つこと。
