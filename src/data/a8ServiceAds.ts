// =====================================================================
// A8.net サービス系広告（季節・ギフト系や実家整理系とは別枠）
//
// 方針：
//  - 専門相談などの「選択肢の一つ」として、記事内容に関連する記事にのみ静かに紹介する。
//  - 広告主提供のPR文は転載しない（表示文は当サイトの自作コピー）。
//  - 広告主名・サービス名をSEOタイトル/H1で狙わない。リスティング出稿もしない。
//  - 事業提携・協業ではなく、A8.netで承認された通常のアフィリエイト広告として扱う。
//  - 成果条件・報酬額は内部管理情報（Ops参照）。公開記事本文には記載しない。
//  - ASPのURL・計測パラメータは一切変更しない。
// =====================================================================

export type A8ServiceApprovalStatus = 'approved' | 'pending' | 'paused' | 'ended';

export interface A8ServiceAd {
  id: string;
  network: 'a8';
  advertiserName: string;
  programName: string;
  programId: string;
  /** A8計測リンク（変更しない） */
  clickUrl: string;
  /** A8提供バナー（変更しない） */
  imageUrl: string;
  /** 成果計測ピクセル（広告1表示につき1つだけ出力） */
  trackingPixelUrl: string;
  imageWidth: number;
  imageHeight: number;
  category: string;
  isActive: boolean;
  approvalStatus: A8ServiceApprovalStatus;
  /** 終了日（管理用・公開しない） */
  endedAt?: string;
  /** 停止/終了の理由コード（管理用・公開しない） */
  reason?: string;
  disclosure: 'PR';
  // --- 表示用（当サイトの自作コピー） ---
  title: string;
  description: string;
  cta: string;
  imageAlt: string;
  /** 掲載を許可する記事slug（無関係な記事に出さないためのガード） */
  placementArticles: string[];
  notes: string[];
}

// ---------------------------------------------------------------------
// 【2026-07-23 家族信託プログラム 提携解除】
//   広告主から提携解除の通知を受領したため、広告を即時停止。
//   クリックURL・バナー画像URL・成果計測ピクセルURLは、誤って再描画されることが
//   ないよう、このソース（＝公開ビルドの入力）から完全に除去した。
//   契約・識別子などの履歴は Ops/affiliate-listing-report-20260724.md に記録。
//   掲載していた記事は、広告に依存しない一般解説記事として内容を維持している。
// ---------------------------------------------------------------------
export const A8_SERVICE_ADS: Record<string, A8ServiceAd> = {
  // R4CAREER（株式会社R4CAREER）。東海三県（愛知・岐阜・三重）特化の転職支援・無料転職相談。
  //   A8 s00000024258001。バナー 300×250。
  //   ★位置づけ：「親の近くへUターンして働きたい」子世代向けの東海版記事に置く地域特化エージェント。
  //     一般的な転職アフィリエイトにしない。関西版(kansai-consul)と同様の地域クラスターの一記事。
  //   ★公式(2026-10-21 r4career.co.jp)確認：東海三県特化の人材紹介（正社員中心）、転職支援は無料、
  //     WEBまたは電話の登録面談、名古屋拠点、ISO27001。書類合格率43.7%の記載あり（掲載時は確認日・
  //     出典付きで控えめに。断定・煽りにしない）。
  //   ★地域限定（最重要）：勤務希望地が愛知・岐阜・三重の人が対象。全国対応と書かず、対象外地域の
  //     読者を誤誘導しない（CTA付近に地域を明示）。成果=WEB申込後30日以内の無料相談完了。電話申込は
  //     成果対象外＝電話誘導しない。対象目安は25〜45歳（成果条件。公式に年齢明記はないため断定しない）。
  //   ★人物画像は使用しない（A8提供バナーのみ）。転職・内定を保証する表現は禁止。
  'r4career-tokai': {
    id: 'r4career-tokai', network: 'a8', advertiserName: 'R4CAREER',
    programName: 'r4career', programId: 's00000024258001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC6B4+57JL3U+576C+5ZEMP',
    imageUrl: 'https://www22.a8.net/svt/bgt?aid=260908528315&wid=002&eno=01&mid=s00000024258001005000&mc=1',
    trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BC6B4+57JL3U+576C+5ZEMP',
    imageWidth: 300, imageHeight: 250, category: 'career-agent', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '東海（愛知・岐阜・三重）の転職を相談するという選択肢',
    description: '愛知・岐阜・三重の東海三県に特化した転職支援サービスの一つです。親の近くへUターンして働きたいときに、地域の求人探しや無料の転職相談に使えます。対象は勤務希望地が東海三県の方（目安25〜45歳）。相談はWEBから申し込めます。転職・内定を保証するものではありません。',
    cta: '東海（愛知・岐阜・三重）の転職相談を確認する', imageAlt: '東海三県特化の転職支援サービス R4CAREER の広告',
    placementArticles: ['oya-chikaku-tokai-uturn-tenshoku'],
    notes: [
      '東海三県（愛知・岐阜・三重）地域限定。全国対応と書かず、対象外地域の読者を誤誘導しない（CTA付近に地域明示）。対象目安25〜45歳は成果条件（公式に年齢明記なし＝断定しない）。',
      '成果=WEB申込後30日以内の無料相談完了。電話申込は成果対象外＝電話誘導しない。人物画像は使わない（提供バナーのみ）。書類合格率43.7%は公式記載だが確認日・出典付きで控えめに。転職・内定の保証表現は禁止。',
    ],
  },
  // ワンルーム投資診断（不動産投資の無料診断・面談）。A8 s00000027565001。バナー 300×250。
  //   ★位置づけ：親の老後を機に「自分の資産形成」を考える子世代向け記事の中で、資産形成の選択肢
  //     （預貯金・NISA・iDeCo・保険・不動産など）の一つ＝不動産投資を"具体的に検討し対象条件に該当する人"
  //     向けの無料診断・面談。親にワンルーム投資を勧める／高齢の親への投資勧誘には絶対に結び付けない。
  //     資産形成の販売記事にせず、複数の選択肢を中立に示す記事の一部として置く。
  //   ★成果対象（面談）条件：26〜54歳／昨年度含め年収600万円以上／現職勤続2年以上／上場企業(グループ)の
  //     役員・正社員・公務員・専門職／金融機関の融資対象または現金購入可／30分以上かつ複数回面談可／
  //     過去に同社の個別面談・セミナー・資料請求なし／1世帯1回／対面またはビデオ通話。PR文の「年収500万円
  //     以上が対象となりやすい」は成果条件ではない（混同しない）。CTAで対象条件を明示し、対象外の大量送客を避ける。
  //   ★金融YMYL：ワンルーム投資なら老後安心／必ず節税／年金・生命保険代わり／手間なく儲かる／安定収入／
  //     元本割れしない／価格は上がる／家賃保証 等の断定は禁止。空室・修繕・管理費・金利・融資・価格下落・
  //     流動性・税務のリスクに中立的に触れる。PR文を本文へ転載しない。「強引な営業なし」等は広告主の説明として
  //     のみ扱い編集部が保証しない。ガーデン(FP相談)とは同一記事で並べずCVを奪い合わせない（内部リンクで棲み分け）。
  'oneroom-toushi-shindan': {
    id: 'oneroom-toushi-shindan', network: 'a8', advertiserName: 'ワンルーム投資診断',
    programName: 'oneroom-toushi-shindan', programId: 's00000027565001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BEE10+AINQAI+5WOY+5YZ75',
    imageUrl: 'https://www29.a8.net/svt/bgt?aid=261011844636&wid=002&eno=01&mid=s00000027565001003000&mc=1',
    trackingPixelUrl: 'https://www15.a8.net/0.gif?a8mat=4BEE10+AINQAI+5WOY+5YZ75',
    imageWidth: 300, imageHeight: 250, category: 'real-estate-invest', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '不動産投資を具体的に検討する人向けの無料診断・面談',
    description: '資産形成の選択肢の一つとして不動産投資（ワンルーム等）を具体的に検討する方向けの、無料診断・面談サービスです。対象の目安は、26〜54歳・勤続2年以上・年収600万円以上で、上場企業(グループ)の正社員や公務員・専門職など融資対象になりうる方。向き・不向きやリスクを確認したうえで検討してください。',
    cta: '不動産投資の無料診断・面談の内容を確認する', imageAlt: '不動産投資の無料診断・面談サービスの広告',
    placementArticles: ['jibun-shisan-keisei-sentakushi'],
    notes: [
      '子世代の資産形成の選択肢の一つとして配置。親へのワンルーム投資勧誘・高齢者への投資勧誘には結び付けない。販売記事にしない。',
      '対象条件（26〜54歳/年収600万以上/勤続2年以上/上場企業・公務員等/融資対象）をCTA付近に明示し対象外の大量送客を避ける。PR文「年収500万以上」を成果条件と混同しない。',
      '老後安心/必ず節税/年金・保険代わり/手間なく儲かる/元本割れしない/価格上がる/家賃保証 等の断定禁止。空室・修繕・金利・価格下落・流動性・税務のリスクを中立記載。ガーデン(FP相談)と同一記事で並べない。',
    ],
  },
  // 貯蓄の無料相談サイト「ガーデン」（株式会社Global8）。A8 s00000020819010。バナー 300×250。
  //   ★位置づけ：親の老後資金・年金・生活費・介護費を家族で確認する記事の中で「専門家に無料で
  //     相談する」選択肢。FP相談ランキング/一般金融アフィリエイトにしない。
  //   ★公式(2026-10-06 hokengarden.com/nenkin2)確認：正式名「貯蓄の無料相談サイト ガーデン」、
  //     相談無料、FPが訪問またはオンラインで対応、全国エリア対応、テーマ=年金/老後資金/NISA/貯蓄/
  //     家計見直し。A8成果条件は「対面無料相談実施」。訪問=対面の一形態だが、成果条件を読者に
  //     押し付けない（相談方法は公式で確認、に寄せる）。
  //   ★YMYL厳守：中立/独立系/厳選/強引な勧誘なし/営業一切なし 等は公式で確認できず＝使わない。
  //     特定金融商品の購入推奨・収益保証・「NISAなら増える」「○万円あれば絶対安心」「相談すれば
  //     解決」「プロだから安心」等は禁止。家族が親の資産を勝手に動かす説明もしない。
  'garden-fp-soudan': {
    id: 'garden-fp-soudan', network: 'a8', advertiserName: '貯蓄の無料相談サイト ガーデン',
    programName: 'garden', programId: 's00000020819010',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BEA4X+16V93U+4GN2+1NKF2P',
    imageUrl: 'https://www28.a8.net/svt/bgt?aid=261006801072&wid=002&eno=01&mid=s00000020819010005000&mc=1',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BEA4X+16V93U+4GN2+1NKF2P',
    imageWidth: 300, imageHeight: 250, category: 'money-consult', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '貯蓄・年金の無料相談（FPに相談するという選択肢）',
    description: '「貯蓄の無料相談サイト ガーデン」は、老後資金・年金・貯蓄・家計の見直しについて、FP（ファイナンシャルプランナー）に無料で相談できるサービスの一つです。FPの訪問またはオンラインで対応、全国エリア対応（2026年10月6日公式確認）。相談方法や対応内容は公式サイトの最新情報をご確認ください。',
    cta: '貯蓄・年金の無料相談の内容を確認する', imageAlt: '貯蓄・年金の無料相談サイト ガーデン の広告',
    placementArticles: ['oya-rougo-shikin-kakunin'],
    notes: [
      'YMYL。中立/独立系/厳選/強引な勧誘なし/営業一切なし は公式未確認のため使わない。特定商品の購入推奨・収益保証・「増える/絶対安心/相談すれば解決/プロだから安心」等の断定禁止。公的制度は年金機構・金融庁・厚労省の一次情報を優先。',
      '成果条件=WEB申込→90日以内の対面無料相談実施。訪問=対面の一形態だが、サービスは訪問/オンライン対応。成果条件を読者に押し付けず「相談方法は公式で確認」に寄せる。LP掲載名「貯蓄の無料相談サイト ガーデン」を本文に明記。',
    ],
  },
  // 不用品回収の一括見積もり「ぽいみつ」（株式会社ロイド）。A8 s00000027740001。バナー 300×250。
  //   ★位置づけ：親の家の不用品の片付け方（自治体/売却/自力/専門業者/一括見積もり）を公平に説明
  //     する記事の中で「複数業者へまとめて見積もり依頼できる」選択肢。ぽいみつ利用を目的化しない。
  //   ★公式(2026-10-06 poimitsu.com)確認：対応エリアの不用品回収業者へ一括で無料見積もり依頼、
  //     全国対応、扱い=不用品回収/遺品整理/生前整理/空き家片付け等、運営=株式会社ロイド。
  //   ★申込後、対応業者から電話・メールで連絡が来る＝「WEB完結/電話なし/営業電話なし」は書かない。
  //     「最安/必ず安くなる/一番安い業者が見つかる」も書かない（確認可能な事実=まとめて見積もり依頼）。
  //     実際の回収費用は業者により異なる旨を添える。
  'poimitsu-ikkatsu': {
    id: 'poimitsu-ikkatsu', network: 'a8', advertiserName: 'ぽいみつ',
    programName: 'poimitsu', programId: 's00000027740001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BEA4X+M12XM+5Y1K+5ZEMP',
    imageUrl: 'https://www20.a8.net/svt/bgt?aid=261006801037&wid=002&eno=01&mid=s00000027740001005000&mc=1',
    trackingPixelUrl: 'https://www10.a8.net/0.gif?a8mat=4BEA4X+M12XM+5Y1K+5ZEMP',
    imageWidth: 300, imageHeight: 250, category: 'cleanup-service', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '不用品回収の一括見積もり（まとめて依頼できる選択肢）',
    description: '対応エリアの不用品回収業者へ、まとめて無料で見積もりを依頼できるサービスの一つです。実家の不用品・粗大ごみ・遺品整理などの片付けで、業者に依頼する場合の選択肢に。見積もり依頼は無料・全国対応（2026年10月6日公式確認）。申込後、対応業者から電話・メールで連絡が来ます。実際の回収費用は業者により異なります。',
    cta: '不用品回収の一括見積もりを確認する', imageAlt: '不用品回収の一括見積もりサービス ぽいみつ の広告',
    placementArticles: ['oya-ie-huyouhin-katazuke'],
    notes: [
      '申込後に業者から電話・メール連絡あり＝「WEB完結/電話なし/営業電話なし」禁止。「最安/必ず安くなる/一番安い」禁止＝「複数業者へまとめて見積もり依頼できる」まで。回収費用は業者により異なる旨を添える。',
      '自治体処分・売却/譲渡・自力・専門業者・一括見積もりを公平に並べ、ぽいみつ利用を目的化しない。同記事に整理系広告を詰め込みすぎない。',
    ],
  },
  // 駅探メンバーPass（株式会社駅探）。A8 s00000027650001。バナー 300×250。
  //   ★位置づけ：元気な親とのおでかけ・外食・レジャーで使える優待割引の選択肢として、親との旅行・
  //     体験記事に軽く1つだけ置く。専用の「クーポンおすすめ」記事は作らない。
  //   ★公式(2026-10-06 member.ekitan.com/pass/benefit)確認：レジャー施設/日帰り温泉/映画/グルメ/
  //     レンタカー等の優待割引、月額330円（12ヶ月コース）、2週間無料お試し、140万件超の特典、解約は
  //     Webで24時間。有料会員サービス（成果=無料お試し後の有料コース移行）。
  //   ★数字・料金・無料期間は変動情報のため確認日を明記。No.1/最安/断定は使わない。クリック時と
  //     登録時でデバイス/ブラウザが異なると成果計上されない場合がある（内部メモ・本文には書かない）。
  'ekitan-member-pass': {
    id: 'ekitan-member-pass', network: 'a8', advertiserName: '駅探メンバーPass',
    programName: 'ekitan-pass', programId: 's00000027650001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BEA4X+1ELVYY+5XCK+5ZMCH',
    imageUrl: 'https://www26.a8.net/svt/bgt?aid=261006801085&wid=002&eno=01&mid=s00000027650001006000&mc=1',
    trackingPixelUrl: 'https://www11.a8.net/0.gif?a8mat=4BEA4X+1ELVYY+5XCK+5ZMCH',
    imageWidth: 300, imageHeight: 250, category: 'outing-coupon', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: 'おでかけ・外食で使える優待割引サービス',
    description: 'レジャー施設・日帰り温泉・映画・グルメなどの優待割引が使える会員制サービスの一つです。親とのおでかけや外食の費用を抑える選択肢に。月額330円（12ヶ月コース）、2週間の無料お試しあり、140万件を超える特典（2026年10月6日公式確認）。料金・無料期間・特典内容は変わることがあるため公式サイトでご確認ください。',
    cta: '優待割引の内容を確認する', imageAlt: 'おでかけ・外食の優待割引サービス 駅探メンバーPass の広告',
    placementArticles: ['oyakoukou-ryokou-taiken'],
    notes: [
      '有料会員サービス（成果=無料お試し後の有料コース移行）。月額/無料期間/件数は変動のため確認日を明記。No.1/最安/断定は使わない。親孝行旅行記事に体験予約(agoda)と目的が異なる優待として軽く1つだけ置く。',
    ],
  },
  // れいたす（れいたす株式会社）。青森県産の産地直送グルメ通販。A8 s00000027832001。バナー 300×250。
  //   ★位置づけ：「離れて暮らす親への食べ物ギフト（お取り寄せ・産直）」の選択肢。青森グルメ紹介や
  //     お取り寄せランキングにしない。ニシダや=漬物/消えもの、ラボカフェ=コーヒーと棲み分け、
  //     本案件は「産直の生鮮・冷凍を親に贈る」文脈。
  //   ★公式(2026-09-27 reitasu.jp)確認：ほたて・本マグロ・青森サーモン・りんご・黒にんにく・蟹・
  //     鯖缶・干し芋・嶽きみ等、青森県産中心。冷凍配送。送料・のし等ギフト対応は公式で要確認。
  //     価格は変動するため記事に固定掲載せず「公式で確認（確認日付き）」に寄せる。
  //   ★健康表現の禁止：黒にんにく等について血圧・免疫・疲労回復・病気予防・高齢者におすすめ 等の
  //     健康効能を独自に付加しない。食品として紹介する（健康食品的訴求はしない）。「新鮮/高品質/
  //     厳選/最高級/健康に良い」を編集部の客観評価として断定しない。
  //   ★人物画像NG：公式サイトの人物画像を取得・転載しない。A8提供バナーの範囲で使用。
  //   ★成果：WEB注文＋30日以内入金。LINE経由注文は成果対象外だが、成果目的でユーザーの選択肢を
  //     不自然に歪める表現はしない（LINEを不当に避けさせない）。断定禁止。
  'reitasu-sanchoku': {
    id: 'reitasu-sanchoku', network: 'a8', advertiserName: 'れいたす',
    programName: 'reitasu', programId: 's00000027832001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCL3X+9IXPZU+5YR4+5YZ75',
    imageUrl: 'https://www24.a8.net/svt/bgt?aid=260927709576&wid=002&eno=01&mid=s00000027832001003000&mc=1',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BCL3X+9IXPZU+5YR4+5YZ75',
    imageWidth: 300, imageHeight: 250, category: 'food-gift', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '青森の産地直送グルメ（親への食べ物ギフト）',
    description: '青森県産のほたて・まぐろ・サーモン・りんご・黒にんにくなどを産地直送で扱う通販の一つです。離れて暮らす親への食べ物ギフトや、敬老の日・お歳暮・年末年始の贈り物の選択肢に。商品・価格・送料・配送条件は公式サイトの最新情報をご確認ください（2026年9月27日確認）。',
    cta: '青森の産地直送商品を確認する', imageAlt: '青森の産地直送グルメ通販 れいたす の広告',
    placementArticles: ['oya-tabemono-gift-erabikata'],
    notes: [
      '親への食べ物ギフト（産直・お取り寄せ）文脈の選択肢。青森グルメ紹介/ランキングにしない。黒にんにく等の健康効能は付けない（食品として紹介）。人物画像は公式から転載しない。',
      '成果はWEB注文＋30日以内入金。LINE経由は対象外だが選択肢を歪めない。「新鮮/高品質/厳選/最高級/健康に良い/絶対美味しい」等の断定禁止。価格・送料は変動のため公式確認へ。',
    ],
  },
  // ペット火葬 ハピネス（株式会社プログレス）。A8 s00000027069001。バナー 300×250。
  //   ★位置づけ：「実家のペットが亡くなったら」の恒久記事における、全国の多くの地域に対応する
  //     火葬サービスの選択肢。おすすめ1位/最安/一番安心 等のランキングにしない。
  //   ★公式(2026-09-28 petkasou-happiness.com)確認：合同/個別/個別プレミアム/自宅セレモニー、
  //     返骨あり（分骨・霊園埋葬可）、24時間365日受付（電話/メール/LINE）、最短即日対応、
  //     犬猫ほか多数の動物。料金は合同7,700円〜・個別13,200円〜・個別プレミアム16,500円〜・
  //     自宅セレモニー29,700円〜（税込）、超過体重追加請求なし。全員ペット葬儀士・自社火葬車。
  //   ★地域：多くの都道府県に対応するが「許認可等で対応できない地域も一部」と公式に記載。全国一律
  //     と書かず「まず対応地域を公式で確認」に寄せる。A8成果対象外地域（青森・岩手・秋田・山形・
  //     福島・群馬・山梨・和歌山・山口・徳島・香川・高知・島根・鳥取・大分・宮崎・長崎・沖縄）あり。
  //   ★禁止：Google口コミ4.7等をAggregateRating/星評価として掲載しない。女性スタッフ在籍はA8 PR文に
  //     あるが公式未確認のため書かない。ペットロスに配慮し罪悪感・恐怖を煽るCTAにしない。価格・口コミ・
  //     対応地域・時間は変動情報のため掲載時は確認日を明記。成果は新規のWEB/電話の見積もり完了。
  'happiness-pet-kaso': {
    id: 'happiness-pet-kaso', network: 'a8', advertiserName: 'ペット火葬 ハピネス',
    programName: 'happiness-petkasou', programId: 's00000027069001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCJJT+DCGUQI+5SV6+5YZ75',
    imageUrl: 'https://www24.a8.net/svt/bgt?aid=260925689807&wid=002&eno=01&mid=s00000027069001003000&mc=1',
    trackingPixelUrl: 'https://www10.a8.net/0.gif?a8mat=4BCJJT+DCGUQI+5SV6+5YZ75',
    imageWidth: 300, imageHeight: 250, category: 'pet-memorial', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '全国の多くの地域に対応するペット火葬・訪問火葬の選択肢',
    description: '犬・猫などのペットの合同火葬・個別火葬・訪問（自宅）での火葬に対応し、返骨もできるサービスの一つです。24時間受付。全国の多くの地域に対応していますが、対応できない地域も一部あるため、まず対応地域を公式サイトでご確認ください。料金はプランにより異なります（合同火葬は税込7,700円〜、2026年9月28日確認）。',
    cta: '対応地域と火葬プランを確認する', imageAlt: 'ペットの火葬・訪問火葬サービス ペット火葬ハピネス の広告',
    placementArticles: ['jikka-pet-nakunattara'],
    notes: [
      '全国の多くの地域に対応だが「対応できない地域も一部」と公式に記載＝全国一律と書かず「まず対応地域を確認」導線。A8成果対象外地域（青森・岩手・秋田・山形・福島・群馬・山梨・和歌山・山口・徳島・香川・高知・島根・鳥取・大分・宮崎・長崎・沖縄）あり。',
      'Google口コミ4.7はAggregateRating/星評価に使わない。女性スタッフ在籍は公式未確認のため書かない。ペットロス配慮で罪悪感・恐怖を煽らない中立CTA。価格・口コミ・地域は変動のため確認日を明記。成果は新規WEB/電話の見積もり完了。',
    ],
  },
  // おみおくりペット火葬（GRANCIEL株式会社）。A8 s00000026781002。バナー 300×250。
  //   ★位置づけ：「実家のペットが亡くなったら／離れて暮らす家族の見送り準備」という恒久的な
  //     情報記事の中の、対象地域の読者向け選択肢の一つ。単独の火葬業者おすすめ記事にしない。
  //   ★地域限定（最重要）：全国対応と書かない。公式(2026-09-25 omiokuri-pet.co.jp/lp)確認では
  //     対応は静岡県・愛知県の一部地域のみ。A8成果対象地域は「静岡県西部・中部／愛知県中部・東部」。
  //     サービス対応地域とA8成果対象地域を混同しない。地域外読者に問い合わせを促さない。
  //   ★公式確認(2026-09-25)：訪問火葬＋合同火葬/個別火葬、体重40kgまで、24時間電話対応。料金は
  //     プラン・体重で変動するため記事に固定掲載せず「公式で確認」に寄せる（古い料金の固定化を避ける）。
  //   ★成果条件：新規の電話問い合わせ＋葬儀日程調整完了。単なる電話発信で成果になると書かない。
  //     死・不安を煽らない（今すぐ準備しないと後悔/突然死んだら大変/最も安心/唯一/すぐ電話すべき 等
  //     の断定は、広告主PR文にあっても転載しない）。「電話するだけで無料」等も書かない。
  //   ★提携終了日：A8管理画面表示 2026-10-03。終了後は isActive:false / approvalStatus:'ended' に
  //     切替え、clickUrl等を空にする（記事本体は広告非依存で存続する構成）。
  'omiokuri-pet-kaso': {
    id: 'omiokuri-pet-kaso', network: 'a8', advertiserName: 'おみおくりペット火葬',
    programName: 'omiokuri-pet', programId: 's00000026781002',
    // 2026-10-03 提携終了。誤って再描画されないよう clickUrl・imageUrl・trackingPixelUrl を空にする。
    clickUrl: '',
    imageUrl: '',
    trackingPixelUrl: '',
    imageWidth: 300, imageHeight: 250, category: 'pet-memorial', isActive: false, approvalStatus: 'ended', endedAt: '2026-10-03', reason: 'program_ended',
    title: '静岡・愛知の一部地域のペット火葬・訪問火葬の選択肢',
    description: '犬・猫などのペットの訪問火葬・合同火葬・個別火葬に対応するサービスの一つです。対応は静岡県・愛知県の一部地域に限られ、全国対応ではありません。対応地域・プラン・料金・受付方法は公式サイトの最新情報をご確認ください（2026年9月25日確認）。',
    cta: '対応地域・サービス内容を確認する', imageAlt: 'ペットの訪問火葬・火葬サービス おみおくりペット火葬 の広告',
    placementArticles: ['jikka-pet-nakunattara'],
    notes: [
      '静岡・愛知の一部地域限定＝全国対応と書かない。地域外読者に問い合わせを促さない。サービス対応地域(公式)とA8成果対象地域(静岡西部・中部/愛知中部・東部)を混同しない。',
      '成果条件：新規の電話問い合わせ＋葬儀日程調整完了。単なる電話発信で成果になると書かない。死・不安を煽らない断定禁止。料金は変動のため固定掲載せず公式確認へ。',
      '提携終了日：A8管理画面表示 2026-10-03。2026-10-06 に終了処理を実施（isActive:false / approvalStatus:"ended" / endedAt / clickUrl等を空に）。記事 jikka-pet-nakunattara はハピネス（継続）と本文で広告非依存に存続。周辺文は汎用化済みのため、おみおくりカードが非表示でも破綻しない。',
    ],
  },
  // ONEKOSAMA OINUSAMA（犬猫用品の通販）。A8 s00000015995003。バナー 336×280。
  //   ★位置づけ：「ペット好きの親／親と暮らす犬・猫」への贈り物・ペット用品の選択肢。単独の
  //     ペットEC紹介にせず、既存の「親への贈り物」文脈に接続する。
  //   ★公式(2026-09-25 oneko-sama.com)確認：キャットタワー/猫トイレ/猫砂/ペットウェア(犬服・猫服・
  //     着物・袴・浴衣)/キャリー・抱っこ紐/ペットバギー/ハーネス・リード/寝具・マット/おもちゃ/
  //     防災グッズ/空調ペット服 等を確認。健康効能の宣伝はしない（用品の区分・用途の事実のみ）。
  //   ★成果：WEB注文後30日以内の入金確認。定期便猫砂は2回目以上の継続が必要。LINE経由注文は成果
  //     対象外＝LINEへ誘導する独自CTAを作らない。断定（絶対喜ばれる/最高 等）禁止。価格・在庫・
  //     ラインナップは変動するため公式で確認に寄せる。
  'onekosama-pet': {
    id: 'onekosama-pet', network: 'a8', advertiserName: 'ONEKOSAMA OINUSAMA',
    programName: 'onekosama-oinusama', programId: 's00000015995003',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCJJT+DE95JU+3FF2+HWPVL',
    imageUrl: 'https://www20.a8.net/svt/bgt?aid=260925689810&wid=002&eno=01&mid=s00000015995003008000&mc=1',
    trackingPixelUrl: 'https://www14.a8.net/0.gif?a8mat=4BCJJT+DE95JU+3FF2+HWPVL',
    imageWidth: 336, imageHeight: 280, category: 'pet-goods', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '犬・猫と暮らす家族へのペット用品の選択肢',
    description: 'キャットタワー・猫トイレ・ペットウェア（犬服・猫服・着物）・キャリー・ペットベッド・防災グッズなど、犬猫用品を扱う通販の一つです。ペット好きの親や、親と暮らす犬・猫への贈り物の選択肢に。取扱商品・価格・在庫は公式サイトの最新情報をご確認ください（2026年9月25日確認）。',
    cta: 'ペット用品・ペットグッズを見る', imageAlt: '犬猫用品の通販 ONEKOSAMA OINUSAMA の広告',
    placementArticles: ['oya-pet-gift-erabikata'],
    notes: ['ペット好きの親への贈り物文脈の主CV。ランキング化しない。健康効能は書かない（用品の用途・区分の事実のみ）。', '成果はWEB注文＋30日以内入金。定期便猫砂は2回目以上継続が条件。LINE経由は対象外＝LINE誘導しない。断定禁止。'],
  },

  // 1stDogCafe（ファーストドッグカフェ）。A8 s00000028003001。犬用品・ドッグウェア・アウトドアグッズの通販。
  //   ★位置づけ：oya-pet-gift-erabikata の「ペット用品を贈る」節で、犬用品を探す読者向けの控えめな紹介。
  //     猫用品の ONEKOSAMA（onekosama-pet）とは別枠。混同しない。亡くした直後の読者向け記事には出さない。
  //   ★公開情報（2026-12-24 検索で確認）：犬用・飼い主用のドッグ＆アウトドアグッズ、ドッグウェア、ドッグ
  //     フード等を扱う犬専門の通販。取扱ブランド多数。本エントリは成果対象の本店への計測リンクのみを使用。
  //   ★成果対象外（最重要）：「The BIG店 大型犬専用」「OUTLET店」での購入は成果対象外。両店へ誘導せず、
  //     大型犬専用店での購入を勧める訴求もしない。本リンク（4BIXKO）は成果対象の本店リンク。
  //   ★人物画像は使用しない＝提供バナー（bgt）は使わず、本店 ejp のテキストリンクのみ（計測URL改変なし）。
  //     送料無料・クーポン・価格・在庫は掲載時点のみで恒久条件として断定しない。実購入・実使用の創作レビュー禁止。
  //   ★成果条件・報酬は内部管理情報（Ops参照）。本人申込/ポイント等の可否はA8条件に従う。
  '1stdogcafe-pet': {
    id: '1stdogcafe-pet', network: 'a8', advertiserName: '1stDogCafe（ファーストドッグカフェ）',
    programName: '1stdogcafe', programId: 's00000028003001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIXKO+A9Q87U+602M+5YZ75',
    imageUrl: '', trackingPixelUrl: '',
    imageWidth: 0, imageHeight: 0, category: 'pet-goods', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '犬と暮らす家族への犬用品の選択肢',
    description: 'ドッグウェアや犬用のアウトドアグッズなど、犬用品を扱う犬専門の通販の一つです。犬と暮らす親や、親の愛犬への贈り物の選択肢に。取扱商品・価格・送料・在庫は公式サイトの最新情報をご確認ください（2026年12月24日確認）。',
    cta: '犬用品・ドッグウェアを見る', imageAlt: '',
    placementArticles: ['oya-pet-gift-erabikata'],
    notes: ['犬用品を探す読者向けの控えめな紹介。猫用品の onekosama-pet とは別枠。ランキング化しない。', '成果対象外：The BIG店（大型犬専用）・OUTLET店。両店へ誘導せず大型犬専用店での購入を勧めない。本リンクは本店（4BIXKO）。', '人物画像不使用＝バナー不使用のテキストリンク。送料無料/クーポン/価格/在庫は恒久条件として断定しない。創作レビュー禁止。'],
  },
  // Takashirt（タカシャツ／株式会社高旗）。A8 プログラム番号 26-0421（s00000027462001）。
  //   ★2026-10-20 18:00 にA8プログラム終了（成果報酬が発生しないため撤去）。既存の終了処理パターンに
  //     準拠し、isActive:false / approvalStatus:'ended' / endedAt を設定、clickUrl・imageUrl・
  //     trackingPixelUrl を空にして再描画不可にした。掲載記事（oya-pet-gift-erabikata・
  //     oya-pet-shashin-omoide）からは広告コンポーネントとTakashirt言及を撤去済み。記事本体は
  //     広告非依存の一般情報として存続。再開する場合はA8で新規提携し直すこと。
  'takashirt-pet': {
    id: 'takashirt-pet', network: 'a8', advertiserName: 'Takashirt',
    programName: 'takashirt', programId: 's00000027462001',
    clickUrl: '',
    imageUrl: '',
    trackingPixelUrl: '',
    imageWidth: 0, imageHeight: 0, category: 'pet-goods', isActive: false, approvalStatus: 'ended', endedAt: '2026-10-20', reason: 'program_ended',
    disclosure: 'PR',
    title: '',
    description: '',
    cta: '', imageAlt: '',
    placementArticles: [],
    notes: ['2026-10-20 18:00 A8プログラム終了（26-0421）。広告コードを削除し描画不可に。掲載記事からも撤去済み。'],
  },
  // Qualial（クオリアル／萩原株式会社）。ベッド・収納・テーブル・ソファ・ラグ等の家具・インテリア通販。
  //   A8 s00000027728001。バナー 300×250（wid=003）。遷移先は px.a8.net 経由（改変しない）。
  //   ★位置づけ：韓国インテリア通販として量産しない。「親の住環境×実家整理×片付け後の家具見直し
  //     ×暮らしやすい部屋づくり」文脈で紹介。
  //   ★役割分担：BLUEBOX=マットレスそのもの、Qualial=ベッド/収納/テーブル/ソファ/ラグ等を含む
  //     住環境の家具全般。睡眠・マットレス記事はBLUEBOX主CV、実家整理・家具・部屋づくり記事はQualial主CV。
  //     住宅そのものの工事はRe:est。
  //   ★禁止：高齢者向け家具/介護用家具/転倒防止家具 と事実確認なく表現しない（高齢者向け専用品では
  //     ない）。安全性は「一般論」と「商品仕様」を明確に分離。断定表現を使わない。LINE経由注文は成果
  //     対象外＝LINEへ誘導する独自CTAを作らない。PR文は転載しない。
  'qualial-furniture': {
    id: 'qualial-furniture', network: 'a8', advertiserName: 'Qualial',
    programName: 'qualial', programId: 's00000027728001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCFNL+51L9TU+5XY8+5YZ75',
    imageUrl: 'https://www22.a8.net/svt/bgt?aid=260920641305&wid=003&eno=01&mid=s00000027728001003000&mc=1',
    trackingPixelUrl: 'https://www11.a8.net/0.gif?a8mat=4BCFNL+51L9TU+5XY8+5YZ75',
    imageWidth: 300, imageHeight: 250, category: 'furniture-interior', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '親の部屋を整えるときの家具選びの選択肢',
    description: 'ベッド・収納・テーブル・ソファ・ラグなど、部屋づくりに使える家具・インテリアを扱う通販の一つです。実家を片付けたあと、親が暮らしやすい部屋へ整える際の家具選びの選択肢に。サイズ・素材・価格は公式サイトの最新情報をご確認ください。',
    cta: '家具・収納・インテリアを見る', imageAlt: '家具・インテリア通販 Qualial の広告',
    placementArticles: ['jikka-kagu-heyazukuri'],
    notes: ['家具・部屋づくり文脈の主CV（BLUEBOX=マットレス、Re:est=住宅工事と棲み分け）。高齢者向け専用/介護用/転倒防止家具と誤認させない。', '成果はWEB注文＋入金確認。LINE経由は対象外のためLINE誘導しない。安全性は一般論と商品仕様を分離。断定禁止。'],
  },
  // POSIWILLエージェント紹介（自分に合う転職エージェントを探す）。A8 s00000025557003。バナー 300×250。
  //   ★主用途＝STEP2「転職したいが、どのエージェントに相談すればいいか分からない」段階。
  //     キャリアカ(STEP1自己分析)→POSIWILL(STEP2エージェント選び)→キャリナビ(STEP3キャリア相談)
  //     →sXars(STEP4コンサル)の順。1ページに4案件を広告一覧のように並べない（Primary1＋Secondary
  //     最大1）。POSIWILL=「誰に相談するか」を探す、キャリナビ=「自分のキャリアをどうするか」を相談。
  //   ★対象：正社員転職希望者。学生・50歳以上・フリーランスのみ希望は成果対象外＝シニア中心記事に
  //     主CTAとして設置しない。想定読者年齢が合う記事にのみ掲載。
  //   ★禁止：おすすめNo.1/一番信頼できる/絶対に失敗しない 等の断定。親の不安を利用して転職を煽らない。
  //     「自分に合うエージェントを探す選択肢の一つ」として紹介。PR文は転載しない。
  'posiwill-agent': {
    id: 'posiwill-agent', network: 'a8', advertiserName: 'POSIWILLエージェント紹介',
    programName: 'posiwill-agent', programId: 's00000025557003',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC735+EPVTY2+5H76+HVNAP',
    imageUrl: 'https://www21.a8.net/svt/bgt?aid=260909537890&wid=002&eno=01&mid=s00000025557003003000&mc=1',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BC735+EPVTY2+5H76+HVNAP',
    imageWidth: 300, imageHeight: 250, category: 'career-agent', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '自分に合う転職エージェントを探すという選択肢',
    description: '「転職したいけれど、どのエージェントに相談すればいいか分からない」ときに、自分に合う転職エージェント選びを相談できるサービスの一つです。無料相談があります。対象は正社員転職を考える方（学生や、フリーランスのみ希望の方は対象外の場合があります）。内容・対象は公式サイトでご確認ください。',
    cta: '自分に合う転職エージェントを探す', imageAlt: '転職エージェント紹介サービスの広告',
    placementArticles: ['tenshoku-agent-erabikata'],
    notes: ['STEP2（エージェント選びに迷う段階）の主用途。対象は正社員転職希望者、学生・50歳以上・フリーランスのみ希望は対象外＝シニア中心記事に主CTAを置かない。', '「No.1/一番信頼/絶対失敗しない」等の断定禁止。親の不安を利用して煽らない。1ページに4案件を並べない。'],
  },
  // Kimochi｜オンライン心理カウンセリング（rementalグループ）。A8 s00000026504001。バナー 400×209。
  //   ★位置づけ：高齢の親に受けさせる訴求ではなく「親を支える側（子世代）の心の負担」への選択肢。
  //   ★最重要（メンタルヘルス／YMYL）：治る/うつが改善/受ければ解決/精神的に弱い人向け 等は禁止。
  //     読者を精神疾患と推測しない。自己診断を促さない。恐怖・不安を煽ってCTAを押させない。
  //     ★医療機関の代替として表示しない。緊急時（自傷・自殺念慮等）はアフィリエイトCTAでなく
  //     公的緊急相談・医療につなぐ設計を優先する（記事側で明記）。
  //   ★公式(2026-09-18 kimochi-mental.com)確認：オンラインカウンセリング／「国家資格(公認心理師)を
  //     持ったカウンセラーだけが在籍」／月額プラン制。医療機関でない旨は公式ページに明示がないため
  //     記事側で「医療機関の代替ではない」と明記。PR文は転載しない。
  //   導線：負担→自分で整理→家族・友人に話す→自治体/地域包括支援センター等の公的相談→専門家→
  //     オンラインで相談できる民間サービス→Kimochi の順序を基本に、静かに置く。
  'kimochi-counseling': {
    id: 'kimochi-counseling', network: 'a8', advertiserName: 'Kimochi オンライン心理カウンセリング',
    programName: 'kimochi', programId: 's00000026504001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCDBJ+78RWII+5OI8+631SX',
    imageUrl: 'https://www25.a8.net/svt/bgt?aid=260917615438&wid=002&eno=01&mid=s00000026504001022000&mc=1',
    trackingPixelUrl: 'https://www15.a8.net/0.gif?a8mat=4BCDBJ+78RWII+5OI8+631SX',
    imageWidth: 400, imageHeight: 209, category: 'mental-care', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '心が疲れたときに相談できる選択肢',
    description: 'オンラインで公認心理師に相談できる、心のケアのサービスの一つです。月額プラン制で、スマホ・PCから利用できます。医療機関ではなく、治療を目的とするものではありません。料金・プラン・対象は公式サイトの最新情報をご確認ください。',
    cta: 'オンライン心理相談の内容を確認する', imageAlt: 'オンライン心理カウンセリングサービスの広告',
    placementArticles: ['oya-shinpai-tsukareta-kokoro'],
    notes: ['メンタルヘルス。治る/改善/解決の断定・精神疾患の推測・自己診断誘導・不安を煽るCTAは禁止。医療機関の代替として表示しない。', '緊急時は公的緊急相談・医療を優先する導線を記事に置く。公式で確認できた事実（公認心理師/オンライン/月額プラン）のみ記載。'],
  },
  // キャリアカ｜AIキャリアサービス（自己分析・キャリア整理の入口）。A8 s00000008977002。対象18〜44歳。
  //   ★成果150円。単独記事は作らず、既存の自己投資/キャリア導線に「STEP1（転職を決める前の自己
  //     分析）」として静かに置く。★150円へのクリックを増やすために、キャリナビ(11,000)・sXars
  //     (25,000)への導線を弱めないこと（キャリナビ記事ではキャリナビが主CV、キャリアカは前段の
  //     テキストリンク）。断定（必ず転職成功 等）禁止。
  //   段階分け：STEP1 キャリアカ(自己分析)→STEP2 キャリナビ(相談)→STEP3 sXars(コンサル転職)。
  'careerca-ai': {
    id: 'careerca-ai', network: 'a8', advertiserName: 'キャリアカ',
    programName: 'careerca', programId: 's00000008977002',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCDBJ+6QBGRE+1X9M+C6YGX',
    imageUrl: 'https://www22.a8.net/svt/bgt?aid=260917615407&wid=002&eno=01&mid=s00000008977002048000&mc=1',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BCDBJ+6QBGRE+1X9M+C6YGX',
    imageWidth: 300, imageHeight: 250, category: 'career-self', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '転職を決める前の自己分析・キャリア整理',
    description: 'AIを使って自己分析やキャリアの整理ができるサービスの一つです。転職するか決めていない段階の「まず自分を知る」入口として。対象は18〜44歳、プロフィール登録から始められます。内容・対象は公式サイトでご確認ください。',
    cta: '自己分析・キャリア整理の内容を見る', imageAlt: 'AIキャリア自己分析サービスの広告',
    placementArticles: ['oya-chikaku-uturn-tenshoku'],
    notes: ['STEP1（転職を決める前の自己分析）の入口として静かに置く。キャリナビ/sXarsへの導線を弱めない。', '成果150円。「必ず転職成功/誰でも」等の断定禁止。対象18〜44歳。'],
  },
  // ネイティブキャンプ留学（大人の自己投資・親子/三世代の海外滞在＋学び）。A8 s00000014758002。
  //   成果は正式見積完了。学生向け留学に寄せず「40〜60代の学び直し／親子・三世代の海外体験」文脈。
  //   断定（必ず話せる/絶対安心 等）禁止。国・費用・期間は公式で確認。
  'nativecamp-ryugaku': {
    id: 'nativecamp-ryugaku', network: 'a8', advertiserName: 'ネイティブキャンプ留学',
    programName: 'nativecamp-ryugaku', programId: 's00000014758002',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCDBJ+6UHHZU+35VG+BXB8X',
    imageUrl: 'https://www26.a8.net/svt/bgt?aid=260917615414&wid=002&eno=01&mid=s00000014758002003000&mc=1',
    trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BCDBJ+6UHHZU+35VG+BXB8X',
    imageWidth: 300, imageHeight: 250, category: 'study-abroad', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '語学留学（大人・親子）の相談・見積もり',
    description: '語学留学の相談・見積もりができるサービスの一つです。40代・50代からの学び直しや、親子・三世代での海外滞在＋学びの選択肢に。対象国・費用・期間は公式サイトの最新情報をご確認ください。',
    cta: '語学留学の内容・見積もりを確認する', imageAlt: '語学留学の相談・見積もりサービスの広告',
    placementArticles: ['otona-oyako-ryugaku'],
    notes: ['成果は正式見積完了。学生向けに寄せず大人の自己投資・親子/三世代の海外体験文脈で紹介。', '「必ず話せる/絶対安心」等の断定禁止。費用・期間・国は公式で確認。'],
  },
  // BeBe オンラインストア（こども服・ギフト）。A8 s00000027677001。孫・子どもへの贈り物文脈。
  //   「おすすめ子ども服ランキング」化しない。断定（絶対喜ばれる 等）禁止。サイズ・価格は公式で確認。
  'bebe-store': {
    id: 'bebe-store', network: 'a8', advertiserName: 'BeBe オンラインストア',
    programName: 'bebe', programId: 's00000027677001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCDBJ+6HZEAI+5XK2+5YZ75',
    imageUrl: 'https://www20.a8.net/svt/bgt?aid=260917615393&wid=002&eno=01&mid=s00000027677001003000&mc=1',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BCDBJ+6HZEAI+5XK2+5YZ75',
    imageWidth: 300, imageHeight: 250, category: 'kids-gift', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '孫・子どもへのこども服・ギフト',
    description: 'こども服やキッズ向けアイテムを扱うオンラインストアの一つです。出産祝い・誕生日・帰省時の贈り物の選択肢に。サイズ・在庫・価格は公式サイトの最新情報をご確認ください。',
    cta: 'こども服・ギフトの商品を見る', imageAlt: 'こども服・ギフトのオンラインストアの広告',
    placementArticles: ['mago-present-mono-taiken'],
    notes: ['孫・子どもへの贈り物文脈で紹介（ランキング化しない）。', '「絶対喜ばれる」等の断定禁止。サイズ・価格は公式で確認。'],
  },
  // CampusTop（6〜12歳向け英語）。A8 s00000020929005。孫への「体験・学び」を贈る文脈。
  //   無料カウンセリングが成果。断定（必ず話せる 等）禁止。対象年齢・料金は公式で確認。
  'campustop-kids': {
    id: 'campustop-kids', network: 'a8', advertiserName: 'CampusTop',
    programName: 'campustop', programId: 's00000020929005',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCDBJ+75SQHM+4HHM+TSBE9',
    imageUrl: 'https://www24.a8.net/svt/bgt?aid=260917615433&wid=002&eno=01&mid=s00000020929005003000&mc=1',
    trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BCDBJ+75SQHM+4HHM+TSBE9',
    imageWidth: 300, imageHeight: 250, category: 'kids-english', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '小学生の英語・学びを贈るという選択肢',
    description: '6〜12歳向けの英語学習サービスの一つです。孫や子どもへ「体験・学び」を贈る選択肢として。対象年齢・料金・内容は公式サイトの最新情報をご確認ください。無料カウンセリングがあります。',
    cta: '小学生向け英語プログラムの内容を見る', imageAlt: '小学生向け英語学習サービスの広告',
    placementArticles: ['mago-present-mono-taiken'],
    notes: ['対象6〜12歳。孫への体験・学びを贈る文脈で紹介。成果は無料カウンセリング。', '「必ず話せる/誰でも上達」等の断定禁止。対象年齢・料金は公式で確認。'],
  },
  // RIZAPゴルフ（趣味・自己投資／体験ギフト）。A8 s00000001671069。定年後の趣味・親子で楽しむ文脈。
  //   ★本人申込は成果対象外＝セルフバック的訴求をしない。バナー 1200×628。断定禁止。
  'rizap-golf': {
    id: 'rizap-golf', network: 'a8', advertiserName: 'RIZAPゴルフ',
    programName: 'rizap-golf', programId: 's00000001671069',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCDBJ+70FU1M+CW6+BF1O1T',
    imageUrl: 'https://www26.a8.net/svt/bgt?aid=260917615424&wid=002&eno=01&mid=s00000001671069040000&mc=1',
    trackingPixelUrl: 'https://www11.a8.net/0.gif?a8mat=4BCDBJ+70FU1M+CW6+BF1O1T',
    imageWidth: 1200, imageHeight: 628, category: 'hobby', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: 'ゴルフを習うという趣味・自己投資',
    description: 'マンツーマンでゴルフを学べるスクールの一つです。定年後の趣味や、親子で楽しむきっかけ、体験型ギフトの選択肢に。料金・店舗・体験内容は公式サイトの最新情報をご確認ください。',
    cta: 'ゴルフレッスンの内容を確認する', imageAlt: 'マンツーマンのゴルフスクールの広告',
    placementArticles: ['parent-golf-memory'],
    notes: ['本人申込は成果対象外のためセルフバック訴求をしない。趣味・親子・体験ギフト文脈で紹介。', '「必ず上達/絶対失敗しない」等の断定禁止。料金・店舗は公式で確認。'],
  },
  // 京つけもの ニシダや（食べ物・消えものギフト）。A8 s00000021775001。親への食べ物ギフト文脈。
  //   健康効果を訴求しない（贈り物・食を楽しむ切り口）。断定禁止。商品・価格は公式で確認。
  'nishidaya-tsukemono': {
    id: 'nishidaya-tsukemono', network: 'a8', advertiserName: '京つけもの ニシダや',
    programName: 'nishidaya', programId: 's00000021775001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCDBJ+7B5MXM+4O0M+609HT',
    imageUrl: 'https://www22.a8.net/svt/bgt?aid=260917615442&wid=002&eno=01&mid=s00000021775001009000&mc=1',
    trackingPixelUrl: 'https://www19.a8.net/0.gif?a8mat=4BCDBJ+7B5MXM+4O0M+609HT',
    imageWidth: 300, imageHeight: 250, category: 'food-gift', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '京つけもの（親への食べ物ギフト）',
    description: '京都の漬物を扱う通販の一つです。離れて暮らす親への食べ物・消えものギフトや、敬老の日・帰省の手土産、ご飯のお供の選択肢に。商品・価格は公式サイトの最新情報をご確認ください。',
    cta: '京つけものの商品を見る', imageAlt: '京つけもの通販の広告',
    placementArticles: ['homecoming-local-food-family'],
    notes: ['健康効果を訴求せず、贈り物・食を楽しむ切り口で紹介。', '「絶対美味しい/必ず喜ばれる」等の断定禁止。商品・価格は公式で確認。'],
  },
  // ナノラル 薬用ホワイト＆プロテクト（薬用オーラルケア・医薬部外品）。A8 s00000027814002。
  //   ★健康・医療の断定禁止（治る/必ず改善/口臭がなくなる/高齢者に最適 等）。PR文の転載禁止。
  //   医薬部外品の効能は公式確認の範囲に限定。毎日の歯みがき用品の見直し文脈で紹介。バナー 300×250。
  'nanoral-oral': {
    id: 'nanoral-oral', network: 'a8', advertiserName: 'ナノラル 薬用ホワイト＆プロテクト',
    programName: 'nanoral', programId: 's00000027814002',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCDBJ+6OJ5Y2+5YM4+BXB8X',
    imageUrl: 'https://www21.a8.net/svt/bgt?aid=260917615404&wid=002&eno=01&mid=s00000027814002003000&mc=1',
    trackingPixelUrl: 'https://www14.a8.net/0.gif?a8mat=4BCDBJ+6OJ5Y2+5YM4+BXB8X',
    imageWidth: 300, imageHeight: 250, category: 'oral-care', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '薬用オーラルケア用品という選択肢',
    description: '薬用ハミガキ（医薬部外品）のオーラルケア製品の一つです。毎日の歯みがき用品を見直すときの選択肢に。成分・使い方・効能や価格は公式サイトの最新情報をご確認ください。',
    cta: 'オーラルケア用品の詳細を確認する', imageAlt: '薬用オーラルケア用品の広告',
    placementArticles: ['oya-oral-care-minaoshi'],
    notes: ['健康・医療効果の断定禁止（治る/必ず改善/口臭がなくなる/高齢者に最適 等）。効能は公式確認の範囲に限定。', 'PR文の転載をしない。毎日の歯みがき用品の見直し文脈で紹介。'],
  },
  // BLUEBOX Z1 コイシ マットレス（Hong Kong Jianing Limited）。A8 s00000027770001。
  //   親の寝室・寝具環境を見直す文脈で紹介。対象商品は「Z1 コイシ」のみ（他BLUEBOX商品へ
  //   誤誘導しない）。バナー 300×250。遷移先は px.a8.net 経由で
  //   https://blueboxsleep.jp/products/マットレス-z1-コイシ-強サポートモデル 配下（改変しない）。
  //   ★最重要（薬機法配慮）：健康・医療効果を断定しない。腰痛が改善/肩こりが治る/睡眠の質が
  //     改善/腰を守る/姿勢矯正/病気を防ぐ/健康になる 等は禁止。製品構造の説明に留める
  //     （腰まわりを支える設計／身体のラインに沿いやすい素材／圧力が一部に集中しにくい設計／
  //     硬めの寝心地を好む人向け 等）。「高齢者におすすめ」と一括りにしない。
  //   ★100日トライアル：無条件返品/必ず無料返品と断定しない。対象条件・返品手順・最低利用
  //     期間・返送料・地域・商品状態は公式で確認する旨を記載。未許可クーポンは掲載しない。
  //   ★人物画像の使用禁止（独自画像なし＝A8配信バナーのみ。DL/スクショ/転載しない）。
  //   ★公式(2026-09-14)確認：3ゾーン静音ポケットコイル/5層構造(TENCELカバー・メモリーフォーム・
  //     高密度フォーム・ポケットコイル・エッジフォーム)/TENCEL30%配合の洗えるカバー(360度
  //     ジッパー)/10cm幅エッジサポート/100日お試し(送料無料と案内)/5年保証+25年コイル保証/
  //     やや硬め/シングル〜クイーン。価格は変動のため非掲載。
  //   役割分担：BLUEBOX=寝具、Re:est=住宅全体のリフォーム、ALGO Chair=自分の仕事環境、
  //   藤巻百貨店=上質ギフト。寝室記事でRe:estと同時に強く売らない（住宅全体はRe:estへ内部リンク）。
  'bluebox-z1': {
    id: 'bluebox-z1',
    network: 'a8',
    advertiserName: 'BLUEBOX Z1 コイシ',
    programName: 'bluebox-z1-koishi',
    programId: 's00000027770001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCAZF+FHV85E+5Y9W+601S1',
    imageUrl: 'https://www25.a8.net/svt/bgt?aid=260914587937&wid=003&eno=01&mid=s00000027770001008000&mc=1',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BCAZF+FHV85E+5Y9W+601S1',
    imageWidth: 300,
    imageHeight: 250,
    category: 'bedding',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '実家の寝具・マットレスを見直す選択肢',
    description:
      '3ゾーンのポケットコイルに、メモリーフォームやTENCEL配合の洗えるカバーを組み合わせた、やや硬めの寝心地のマットレス（Z1 コイシ）です。取り外して洗えるカバーや10cm幅のエッジサポート、100日間のお試し制度があります。サイズ・硬さ・お試し／保証の条件は公式サイトの最新情報をご確認ください。',
    cta: 'Z1 コイシの仕様・サイズ・トライアル条件を見る',
    imageAlt: 'マットレス BLUEBOX Z1 コイシ の広告',
    placementArticles: ['oya-mattress-shingu-minaoshi'],
    notes: [
      '対象商品はZ1 コイシのみ。成果は決済完了確認（100日お試し中の返品は対象外）。健康・医療効果の断定禁止。人物画像は使用しない。',
      '100日トライアル・保証は「無条件/必ず無料」と断定せず公式で条件確認する旨を記載。高齢者を一括りにせず、本人の寝心地の好み・立ち上がりやすさも確認する旨を書く。',
    ],
  },
  // VELLESA（ベレサ／株式会社インテリアオフィスワン・ニッケグループ）。A8 s00000003772006。
  //   バナー 300×250（wid=003）。提携 2026-12-15。遷移先は px.a8.net 経由（改変しない）。
  //   ★位置づけ：BLUEBOX（やや硬めのポケットコイル・そのものの寝心地）とは設計思想が異なる
  //     「部位ごとに硬さブロックを組み替えられる18ゾーン＋AI診断＋スマート計測」型の選択肢。
  //     マットレス記事（oya-mattress-shingu-minaoshi）とAI/スマート寝具記事（ai-mattress-erabikata）に
  //     静かに置く。BLUEBOXと同一記事で「どちらが上」と優劣を断定しない（競合への根拠なき優位性は禁止）。
  //   ★最重要（薬機法・景表法配慮）：健康・医療効果を断定しない。不眠改善/不眠症の治療/腰痛が治る/
  //     肩こりが改善/睡眠の質が必ず向上/認知症予防/健康寿命が延びる/医療機器と誤認させる表現/効果の
  //     断定/根拠のないNo.1/実際に使っていない体験談・レビュー は禁止。製品構造・機能の事実に留める。
  //   ★ブランド名は「VELLESA(ベレサ)」で統一。製品名は「M3 3層マットレス」「M2 2層三つ折りマットレス」。
  //     M3=3層・通常形状・シングル/セミダブル/ダブル、M2=2層・三つ折り・シングルのみ。仕様差を混同しない。
  //   ★150日間返金保証を「完全にリスクなし」と書かない。クーポン(VELLESA23)は本文で積極掲載しない。
  //     広告主PR文は転載しない。表示文は当サイトの自作コピー。人物画像は使わない（提供バナーのみ）。
  //   ★成果：WEB注文後30日以内の入金確認＋150日間の返品保証期間経過後に返品がないこと。本人申込NG・
  //     ポイントNG・リスティングNG・商品リンク審査あり・再訪問90日・ITP7日（内部管理。本文に書かない）。
  //   ★公式(2026-12-15 vellesa.jp)確認：18ゾーン×3硬度ブロック=約1,700万通りの配置、AI診断（身長・体重・
  //     寝姿勢から約3分・無料・登録不要で配置提案）、洗える3層（竹繊維カバー=洗濯OK/吸汗パッド=洗濯OK/
  //     肌弾性エアクッション=水洗OK/ウレタンブロック=洗濯不可）、睡眠センサー＋体重体組成計を同梱（新発売
  //     特典・計15,880円相当）、AIネルコンシェルジュ、信州大学 先進繊維・感性工学科の技術指導、送料無料
  //     （沖縄・離島を除く。沖縄はマットレス1枚1万円等）、12回分割手数料無料（ペイディ）、10年品質保証
  //     （センサー・体組成計は1年／P1ピローは保証・トライアル対象外）。価格は変動のため確認日付きで扱う。
  'vellesa': {
    id: 'vellesa',
    network: 'a8',
    advertiserName: 'VELLESA（ベレサ）',
    programName: 'vellesa',
    programId: 's00000003772006',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIK83+2YKNLU+T3S+ZQV5T',
    imageUrl: 'https://www26.a8.net/svt/bgt?aid=261206499179&wid=003&eno=01&mid=s00000003772006004000&mc=1',
    trackingPixelUrl: 'https://www19.a8.net/0.gif?a8mat=4BIK83+2YKNLU+T3S+ZQV5T',
    imageWidth: 300,
    imageHeight: 250,
    category: 'bedding',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '部位ごとに硬さを調整できる18ゾーンのマットレス',
    description:
      '頭・肩・腰・脚などの部位ごとに硬さブロックを組み替えられる、18ゾーン設計のマットレス（M3 3層／M2 2層三つ折り）です。身長・体重・寝姿勢からAIが配置を提案する診断や、カバー・パッド・エアクッションを洗える構造が特長です。150日間の返品保証と10年品質保証があります（睡眠センサー・体重体組成計は1年保証、P1ピローは保証・返品保証の対象外）。サイズ・価格・返品や保証の条件は公式サイトの最新情報をご確認ください（2026年12月15日確認）。',
    cta: 'VELLESA（ベレサ）の仕様・サイズ・返品保証を確認する',
    imageAlt: 'マットレス VELLESA（ベレサ）の広告',
    placementArticles: ['oya-mattress-shingu-minaoshi', 'ai-mattress-erabikata'],
    notes: [
      '健康・医療効果の断定禁止（不眠改善/不眠症の治療/腰痛が治る/肩こり改善/睡眠の質が必ず向上/認知症予防/健康寿命が延びる/医療機器誤認/効果断定/根拠なきNo.1/未使用の体験談）。製品構造・機能の事実に留める。広告主PR文は転載しない。',
      'M3=3層・通常形状（シングル/セミダブル/ダブル）、M2=2層・三つ折り（シングルのみ）。仕様差を混同しない。150日返金保証を「完全にリスクなし」と書かない。クーポンVELLESA23は本文で積極掲載しない。人物画像は使わない（提供バナーのみ）。',
      '成果=WEB注文後30日以内の入金確認＋150日返品保証期間経過後に返品なし。本人申込NG・ポイントNG・リスティングNG・商品リンク審査あり・再訪問90日・ITP7日（内部管理。本文に書かない）。BLUEBOXと同一記事で優劣を断定しない。',
      '公式(2026-12-15 vellesa.jp)確認：18ゾーン×3硬度=約1,700万通り、AI診断(無料・登録不要)、洗える3層(ウレタンブロックは洗濯不可)、睡眠センサー＋体重体組成計を同梱(新発売特典・計15,880円相当)、信州大学 先進繊維・感性工学科の技術指導、送料無料(沖縄・離島除く)、12回分割手数料無料(ペイディ)、10年保証(センサー等は1年)。価格は変動のため確認日付きで。',
    ],
  },
  // スタッフ東海（株式会社スタッフ東海）。トヨタ自動車の期間工・期間従業員募集。A8 s00000026996001。
  //   バナー 300×250（wid=003）。提携 2026-12-15。遷移先は px.a8.net 経由（改変しない）。
  //   ★位置づけ：親みまもり研究所は求人サイトではない。「成人した子どもの就職・自立を親が支える／
  //     寮付きの仕事という選択肢」という生活課題の記事にのみ静かに置く。見守り・相続・ペット・終活等の
  //     無関係記事には出さない（placementArticlesでガード）。複数の就職方法の一つとして紹介する。
  //   ★雇用主＝トヨタ自動車。スタッフ東海＝人材会社（有料職業紹介 許可23-ユ-300652／労働者派遣）で、
  //     役割は応募サポート（履歴書添削・面接対策・入社後フォロー）。直接応募(t-kikan.jp)と経由応募を区別。
  //   ★最重要（職業安定法・男女雇用機会均等法・景表法配慮）：年齢・性別・国籍による応募制限や広告の
  //     出し分け・応募者選別は実装しない。A8成果条件の男女別年齢・外国籍条件は内部管理情報であり、
  //     正式な応募資格として転載しない。公式応募資格のみ記載：3ヵ月勤務可能な満18歳以上／工場での
  //     立作業・ライン作業で連続2交替制に従事できる方（t-kikan.jp 2026-12-15確認・性別要件なし）。
  //   ★禁止表現：必ず採用される/必ず正社員になれる/誰でも高収入/絶対に貯金できる/無条件で手当が
  //     もらえる/根拠のない待遇保証/虚偽の体験談/差別的な応募制限。実際に勤務していない人物の体験談・
  //     口コミを生成しない。広告主の媒体向けPR文・報酬額(通常25,000/CP30,000円)・確定率・EPCは転載しない。
  //     30,000円キャンペーン報酬を「求職者が受け取れる特典」として表示しない。JobPosting構造化データ不可。
  //   ★IQ121/Roll Callとの関係：就職・採用・給与管理を支援するサービスであるかのような表現は禁止。
  //     スタッフ東海・トヨタ自動車とIQ121の公式提携を示唆しない。親みまもり研究所を職業紹介事業者・
  //     採用窓口のように表示しない。お問い合わせフォームで求職者情報を収集しない。
  //   ★公式(2026-12-15 t-kikan.jp)確認：月給例1年目 316,580〜353,500円(交替・残業・深夜等含む例)、
  //     基本日給 11,150〜12,450円、満了慰労金・報奨金 6ヵ月39.04万〜35ヵ月57.6万(総額306.48万円・稼働
  //     日数条件あり)、契約=初回3ヵ月・更新制・最長2年11ヵ月(会社判断)、連続2交替制(実働7h35m)、週休2日、
  //     独身寮(1人部屋・寮費無料/光熱費込・寝具貸与)、社会保険完備、社員登用制度あり。LPの「年収例/特別
  //     手当」は人材会社の販促的案内で変動のため本文に数値転記しない(公式で確認を案内)。価格・手当は
  //     支給条件あり・確認日付きで扱う。成果=WEB応募後30日以内に電話/メールで応募内容確認(内部管理)。
  'staff-tokai-toyota': {
    id: 'staff-tokai-toyota',
    network: 'a8',
    advertiserName: 'スタッフ東海（トヨタ自動車 期間従業員募集）',
    programName: 'staff-tokai-toyota',
    programId: 's00000026996001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIK83+3ENCXU+5SAW+5YZ75',
    imageUrl: 'https://www24.a8.net/svt/bgt?aid=261206499206&wid=003&eno=01&mid=s00000026996001003000&mc=1',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BIK83+3ENCXU+5SAW+5YZ75',
    imageWidth: 300,
    imageHeight: 250,
    category: 'recruit-manufacturing',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '寮付きで働くという選択肢（トヨタ自動車の期間従業員）',
    description:
      '人材会社・株式会社スタッフ東海による、トヨタ自動車の期間工・期間従業員の募集です（雇用主はトヨタ自動車）。独身寮（寮費無料・光熱費込）や満了慰労金・報奨金、社会保険、社員登用制度などの待遇が案内されています（いずれも支給・適用に条件あり）。履歴書添削・面接対策・入社後フォローなどの応募サポートが受けられます。仕事内容・給与・契約期間・寮・応募資格などの最新情報は、公式の募集要項でご確認ください（2026年12月15日確認）。',
    cta: 'スタッフ東海のトヨタ期間従業員募集の詳細を見る',
    imageAlt: 'スタッフ東海 トヨタ自動車 期間工・期間従業員募集の広告',
    placementArticles: ['otona-kodomo-shushoku-jiritsu', 'toyota-kikanko-seikatsu-guide'],
    notes: [
      '雇用主＝トヨタ自動車。スタッフ東海＝人材会社（有料職業紹介23-ユ-300652／派遣）で役割は応募サポート。直接応募(t-kikan.jp)と経由応募を区別。複数の就職方法の一つとして紹介し、ハローワーク等の公的相談先も必要に応じて案内。親が本人の意思を無視して応募することを勧めない／不安を煽らない。',
      '年齢・性別・国籍による応募制限・広告出し分け・応募者選別は実装しない。A8成果条件の男女別年齢/外国籍条件は内部管理情報で正式応募資格として転載しない。公式応募資格のみ記載（3ヵ月勤務可能な満18歳以上／立作業・ライン作業で連続2交替制可・性別要件なし）。禁止：必ず採用/必ず正社員/誰でも高収入/絶対に貯金/無条件で手当/待遇保証/虚偽体験談/差別的応募制限。',
      '報酬額(通常25,000/CP30,000円)・確定率(12.16%)・EPC(42.45円)・媒体向けPR文は本文に転載しない。30,000円CPを求職者特典として表示しない。CP期間2026-11-16〜12-31は内部管理（終了日を管理記録）。本人申込NG・ポイントNG・リスティングNG・再訪問90日(初回のみ)・ITP7日・審査あり。JobPosting構造化データ不可。',
      'IQ121/Roll Callは就職・採用・給与管理サービスではない（情報整理・本人同意の安否確認の文脈のみ）。スタッフ東海・トヨタとIQ121の公式提携を示唆しない。親みまもり研究所を職業紹介事業者・採用窓口のように表示しない。お問い合わせフォームで求職者情報を収集しない。',
      '公式(2026-12-15 t-kikan.jp)：月給例1年目 316,580〜353,500円(交替・残業・深夜含む例)、基本日給11,150〜12,450円、満了慰労金・報奨金 総額306.48万円(稼働日数条件あり)、契約=初回3ヵ月・更新制・最長2年11ヵ月、連続2交替制(実働7h35m)、週休2日、独身寮(寮費無料/光熱費込・寝具貸与)、社会保険完備、社員登用制度あり。LPの年収例/特別手当は変動のため本文に数値転記せず公式確認を案内。',
    ],
  },
  // 医師転職ドットコム（株式会社メディウェル）。医師専門の転職支援。A8 s00000009894001。
  //   親の見守り・介護と医師業務の両立、勤務地/勤務条件の見直しの文脈で紹介。バナー 300×250。
  //   遷移先は px.a8.net 経由（改変しない）。
  //   ★対象は「医師（医師免許取得済み）」のみ。歯科医師・獣医師は成果対象外＝送客しない。
  //   ★成果は会員登録＋本人確認（常勤30,000円／非常勤10,000円）。読者に「登録＝成果」と誤解
  //     させない。★報酬額差を理由に常勤転職を勧めるのは絶対禁止。常勤/非常勤は本人の生活・
  //     家族事情・希望を基準に中立に説明する。
  //   ★公式(2026-09-14)＝医師向け転職支援、常勤・非常勤、専任担当による紹介、医師は無料利用可。
  //     会員数/求人数/満足度等の数値は公式に明示なし＝掲載しない（優良誤認/実績数値/ランキング/
  //     比較表現を避ける。A8広告レギュレーション準拠の保守運用）。
  //   ★YMYL：医療行為の助言はしない。制度・労働環境は一次情報（厚労省等）優先、断定しない。
  //   ★禁止：必ず転職できる/必ず年収UP/医師なら誰でも登録/転職すれば介護解決/非常勤なら必ず
  //     両立/他社より絶対優れている。介護離職を勧めず、現職での調整を先に検討する旨を記載。
  //   役割分担：医師転職ドットコム=医師専門。キャリナビ(20〜34歳一般)・sXars(コンサル)とは
  //   検索意図を完全分離し、医師記事に並べて表示しない。1記事1メインCV。
  'ishi-tenshoku': {
    id: 'ishi-tenshoku',
    network: 'a8',
    advertiserName: '医師転職ドットコム',
    programName: 'ishi-tenshoku-dotcom',
    programId: 's00000009894001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BCA7E+9T23A2+24CC+6YRS1',
    imageUrl: 'https://www28.a8.net/svt/bgt?aid=260913578593&wid=002&eno=01&mid=s00000009894001170000&mc=1',
    trackingPixelUrl: 'https://www16.a8.net/0.gif?a8mat=4BCA7E+9T23A2+24CC+6YRS1',
    imageWidth: 300,
    imageHeight: 250,
    category: 'medical-career',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '医師向けの転職・働き方を相談する',
    description:
      'メディウェルが運営する、医師向けの転職支援サービスの一つです。常勤・非常勤の求人を扱い、専任の担当者が相談に対応します。医師は無料で利用できます。対象は医師（医師免許をお持ちの方）です。求人内容・条件は公式サイトでご確認ください。',
    cta: '医師向け求人・転職支援の内容を見る',
    imageAlt: '医師専門の転職支援サービス 医師転職ドットコム の広告',
    placementArticles: ['ishi-oya-kaigo-hatarakikata'],
    notes: [
      '対象は医師のみ（歯科医師・獣医師は対象外）。成果は会員登録＋本人確認（常勤30,000/非常勤10,000）。登録＝成果と誤解させない。報酬額差で常勤を勧めない。',
      '数値実績・ランキング・比較表現は使わない（根拠未確認のため非掲載）。必ず転職/必ず年収UP/誰でも登録 等の断定禁止。医療行為の助言はしない。介護離職を勧めない。',
    ],
  },
  // sXars（株式会社sXars）。大阪・関西を中心としたコンサル転職エージェント。A8 s00000027799001。
  //   親の近くで働きたい／関西でキャリアアップしたい経験者向け。バナー 336×280。
  //   遷移先は px.a8.net 経由で https://lp.sxars.co.jp/ 配下（改変しない）。
  //   成果地点は「申込／予約／問い合わせ」ではなく“実際のキャリア相談の実施”。
  //   ★対象：原則45歳未満（コンサル経験者は年齢不問）／一定のビジネス経験者。希望勤務地は
  //     東京・大阪・名古屋・福岡・札幌（A8成果条件）。ビジネス未経験者を強く送客しない。
  //   ★公式(2026-09-14 lp.sxars.co.jp)＝関西特化・大阪中心のコンサル転職エージェント、経歴の
  //     見せ方支援、無料キャリア相談。年齢は公式未記載のため「対象になりやすい層」として提示。
  //     年収数値例は成果保証と誤認されうるため掲載しない。
  //   ★禁止：必ずコンサル転職できる/必ず年収UP/絶対内定/他社より優れている/誰でも相談可能。
  //   ★介護離職を勧めない（現職の制度・介護休業・勤務地変更・リモートを先に検討する旨を記載）。
  //   役割分担：sXars=経験者のコンサル転職・キャリアアップ（大阪/関西）、キャリナビ=20〜34歳・
  //   幅広い働き方/転職の相談。同一記事で強く横並びにしない（1記事1メインCV）。
  'sxars-consul': {
    id: 'sxars-consul',
    network: 'a8',
    advertiserName: 'sXars コンサル転職',
    programName: 'sxars',
    programId: 's00000027799001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC7V8+EKIXI2+5YHY+61Z81',
    imageUrl: 'https://www20.a8.net/svt/bgt?aid=260910548881&wid=002&eno=01&mid=s00000027799001017000&mc=1',
    trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BC7V8+EKIXI2+5YHY+61Z81',
    imageWidth: 336,
    imageHeight: 280,
    category: 'career-consulting',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: 'コンサル転職・関西でのキャリアを相談する',
    description:
      '大阪・関西を中心に、コンサルティング業界への転職を支援するエージェントの一つです。事業会社での営業・企画・PM・社内SEなどの経験を、コンサル転職でどう伝えるかをサポートします。無料のキャリア相談があります。対象になりやすいのは、一定のビジネス経験がある方（原則45歳未満、コンサル経験者は年齢不問）です。',
    cta: '無料キャリア相談の内容を確認する',
    imageAlt: 'コンサル転職支援サービス sXars の広告',
    placementArticles: ['kansai-consul-tenshoku-oya-chikaku'],
    notes: [
      '成果地点は実際のキャリア相談の実施（申込・予約・問い合わせは成果ではない）。対象は一定のビジネス経験者・原則45歳未満（コンサル経験者は年齢不問）、希望勤務地は東京・大阪・名古屋・福岡・札幌。ビジネス未経験者を強く送客しない。',
      '「必ずコンサル転職/必ず年収UP/絶対内定/誰でも相談可能」等は禁止。年収数値は掲載しない。介護離職を勧めず、現職の制度を先に検討する旨を記載。',
    ],
  },
  // Re:est（ニッカホーム株式会社）。リフォーム見積もりサービス。A8 s00000027321001。
  //   「親が住み続ける実家を安全・快適に保つ」文脈で紹介する。バナー 250×250。
  //   成果地点は WEB申込後30日以内の「本見積書確認完了」または「下見実施」（問い合わせ・
  //   仮見積は成果地点ではない）。★本見積で判定される場合、見積15万円以下は対象外のため、
  //   外壁・屋根・浴室・キッチン・複数箇所など「一定規模以上」のリフォーム検討者を主対象に
  //   する。蛇口交換・数千円の小規模修理向け記事にはメインCTAを置かない。
  //   ★電話問い合わせは成果対象外 → 独自の電話CTAを作らない（WEB申込導線を維持）。
  //   ★禁止：大手だから絶対安心/必ず適正価格/一番安くなる/絶対に失敗しない 等の断定、
  //     料金の安さの断定。バリアフリーは「付ければ転倒しない/安全になる」等の断定をしない。
  //   ★対象エリア外は成果対象外 → 対応エリアは公式で確認する旨を記載（全国と断定しない）。
  //   役割分担：Re:est=住み続ける実家の修繕・リフォーム／ラクウル=相続した不動産の売却／
  //   ミライアス=一般的な不動産売却査定／（将来）外壁塗装の窓口=外壁特化／水の救急隊=緊急水回り。
  'reest-reform': {
    id: 'reest-reform',
    network: 'a8',
    advertiserName: 'Re:est リフォーム見積もり',
    programName: 'reest',
    programId: 's00000027321001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC7V7+7H3YZE+5UT6+60OXD',
    imageUrl: 'https://www25.a8.net/svt/bgt?aid=260910547452&wid=002&eno=01&mid=s00000027321001011000&mc=1',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BC7V7+7H3YZE+5UT6+60OXD',
    imageWidth: 250,
    imageHeight: 250,
    category: 'reform',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '実家のリフォーム見積もりという選択肢',
    description:
      'ニッカホームが運営するリフォーム見積もりサービスの一つです。外壁・屋根・水回りなど、一定規模のリフォーム検討時に、WEBから見積もりの取得を進められます。対応エリア・費用・保証は公式サイトの最新情報をご確認ください。',
    cta: '実家のリフォーム見積もりを確認する',
    imageAlt: 'リフォーム見積もりサービス Re:est の広告',
    placementArticles: ['jikka-reform-kakunin-point'],
    notes: [
      '成果地点はWEB申込後30日以内の本見積書確認完了または下見実施（問い合わせ・仮見積は不可）。本見積15万円以下は対象外のため、一定規模以上の検討者を主対象にする。',
      '電話CTAを作らない（電話問い合わせは対象外）。断定（絶対安心/必ず適正/一番安く/絶対失敗しない）・料金の安さの断定・バリアフリーの効果断定は禁止。対応エリアは公式で確認。',
    ],
  },
  // ラボカフェ（株式会社オークス）。注文後に焙煎するコーヒーの通販。A8 s00000027754001。
  //   親への「消えもの」ギフト（コーヒー）の文脈で紹介する。遷移先は px.a8.net 経由で
  //   https://coffee-labo.co.jp/shop/ 配下（改変しない）。
  //   ★禁止：最高の一杯/必ず自分にぴったり/絶対喜ばれる/誰にでもおすすめ/必ずおいしい/
  //     買わないと損 等の断定。AI診断は「質問への回答をもとに豆選びをサポートする診断機能」
  //     程度に留め、「AIが最適を必ず選ぶ」とは書かない。カフェインの健康効果・悪影響は
  //     断定しない（持病・服薬中は医師等へ確認する旨を本文に記載）。
  //   ★LINE経由注文は成果対象外 → LINEへ誘導する独自CTAを追加しない。
  //   役割分担：ラボカフェ=コーヒー等の消えものギフト、旅行=体験ギフト、RIZAP COOK=
  //   自分の料理スキルへの自己投資。1記事1メインCV。掲載はギフト（消えもの/コーヒー）文脈のみ。
  'labo-cafe': {
    id: 'labo-cafe',
    network: 'a8',
    advertiserName: 'ラボカフェ',
    programName: 'labo-cafe',
    programId: 's00000027754001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC738+8I0UHM+5Y5G+65ME9',
    imageUrl: 'https://www28.a8.net/svt/bgt?aid=260909540514&wid=002&eno=01&mid=s00000027754001034000&mc=1',
    trackingPixelUrl: 'https://www11.a8.net/0.gif?a8mat=4BC738+8I0UHM+5Y5G+65ME9',
    imageWidth: 300,
    imageHeight: 250,
    category: 'gift-coffee',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: 'コーヒー好きの親へのギフトという選択肢',
    description:
      '注文を受けてから焙煎する方式のコーヒー通販の一つです。複数の産地の豆を扱い、焙煎度を選べるほか、質問への回答をもとに豆選びをサポートする診断機能や定期便もあります。ラインナップ・価格・ギフト対応は公式サイトでご確認ください。',
    cta: 'コーヒー豆のラインナップを見る',
    imageAlt: 'コーヒー通販ラボカフェの広告',
    placementArticles: ['oya-coffee-gift-erabikata'],
    notes: [
      '成果はWEB注文＋30日以内の入金確認（定期便は別）。LINE経由注文は対象外のためLINE誘導CTAを追加しない。',
      '「最高の一杯/必ずぴったり/絶対喜ばれる」等の断定禁止。AI診断は「診断機能」程度に留める。カフェインの健康効果・悪影響は断定しない。',
    ],
  },
  // Marvelous One（株式会社悠久）。乳酸菌食品。A8 s00000027704001。
  //
  // 2026-09-11 A8発行コードを受領し有効化（href/img/1px/a8mat/aid/mid は発行値のまま）。
  //   バナーは 467×299。遷移先は px.a8.net 経由で marvelousone.jp 配下（改変しない）。
  //
  // 【薬機法・景表法・健康増進法に配慮】健康食品のため効果を断定しない。免疫力/
  //   アレルギー/便秘/腸内環境改善/病気予防/健康になる/医薬品的効果 等の表現は禁止。
  //   「高齢者におすすめ」「親に飲ませるべき」等の強い訴求もしない。人物画像は使用禁止。
  //
  // 【公式で事実確認済み（2026-09-11 marvelousone.jp）／数値は公式表記のまま・効能化しない】
  //   ・4種の植物由来乳酸菌を使用
  //   ・国産大豆100%（全粒粉）の豆乳培地で国内培養・生産
  //   ・特許第5958985号
  //   ・500ml当たり1兆5000億個以上の生菌数（※製品スペック。健康効果としては書かない）
  //   ・価格は公式ページに明示表示なし → 本文に価格を記載しない
  'marvelous-one': {
    id: 'marvelous-one',
    network: 'a8',
    advertiserName: 'Marvelous One',
    programName: 'marvelous-one',
    programId: 's00000027704001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC8N5+3KN6I+5XRK+5YZ75',
    imageUrl: 'https://www28.a8.net/svt/bgt?aid=260911553006&wid=002&eno=01&mid=s00000027704001003000&mc=1',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BC8N5+3KN6I+5XRK+5YZ75',
    imageWidth: 467,
    imageHeight: 299,
    category: 'fermented-food',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '乳酸菌食品（植物由来乳酸菌）の一例',
    description:
      '4種の植物由来乳酸菌を、国産大豆100%の豆乳培地で国内培養した乳酸菌飲料です（特許第5958985号）。原材料・特徴・価格・購入条件は公式サイトの最新情報をご確認ください。',
    cta: 'Marvelous Oneの商品情報を見る',
    imageAlt: '乳酸菌食品 Marvelous One の広告',
    placementArticles: ['nyusankin-shokuhin-kihon'],
    notes: [
      '2026-09-11 A8広告コード受領・有効化（467×299）。成果はWEB注文後の決済完了。遷移先は marvelousone.jp 配下。',
      '健康効果の断定禁止（免疫/アレルギー/便秘/腸内改善/病気予防 等）。人物画像は使用禁止。価格は公式未表示のため本文に書かない。',
    ],
  },
  // キャリナビ転職（株式会社Assh）。20〜34歳向けのキャリア相談・転職面談。
  //   成果地点は「LINE追加・予約」ではなく“実際の面談実施”（WEB→LINE友だち追加→
  //   面談日程確定→30日以内に面談実施）。★対象年齢20〜34歳。40〜50代向け記事で強い
  //   CTAを出さない（掲載は20〜30代が自然流入する働き方・キャリアの記事に限定）。
  //   ★禁止：必ず年収が上がる/絶対に転職成功/無料だから受けるだけ得/面談で報酬が出る
  //     示唆/特定転職の強制。満足度・年収UP率等の数値は公式根拠を確認できた場合のみ。
  //   スタンスは「家族事情と自分のキャリアの両立」（キャリアを犠牲にする構図にしない）。
  //   役割分担：ALGO Chair Pro=在宅ワーク環境、キャリナビ=働き方・転職・キャリア。
  'carinavi-tenshoku': {
    id: 'carinavi-tenshoku',
    network: 'a8',
    advertiserName: 'キャリナビ転職',
    programName: 'carinavi',
    programId: 's00000027527001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC8N4+G2PDJU+5WEE+5ZEMP',
    imageUrl: 'https://www26.a8.net/svt/bgt?aid=260911552972&wid=002&eno=01&mid=s00000027527001005000&mc=1',
    trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BC8N4+G2PDJU+5WEE+5ZEMP',
    imageWidth: 300,
    imageHeight: 250,
    category: 'career',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '働き方・キャリアを無料で相談する',
    description:
      '家族の事情も含めて、今後の働き方やキャリアを相談できるサービスの一つです（対象は20〜34歳）。転職ありきではなく、まず現状を整理する場としても使えます。相談の進め方は公式サイトでご確認ください。',
    cta: '無料キャリア相談の内容を確認する',
    imageAlt: '20〜34歳向けキャリア相談・転職面談サービスの広告',
    placementArticles: ['oya-chikaku-uturn-tenshoku'],
    notes: [
      '成果地点は実際の面談実施（対象20〜34歳）。LINE追加・予約＝成果ではない旨を誤認させない。40〜50代向け記事で強いCTAを出さない。',
      '「必ず年収が上がる/絶対転職成功/無料だから受けるだけ得」等の断定・示唆をしない。数値は公式根拠を確認できた場合のみ。',
    ],
  },
  // ラクウル（株式会社ネクサスプロパティマネジメント）。相続した不動産（実家・土地・
  // マンション）の売却相談。A8 s00000024144002。href/img/1px/a8mat/aid/mid は発行値のまま。
  //   成果は「WEB問い合わせ＋30日以内に“相続人本人”であることの確認」。したがって
  //   送客文脈は「すでに相続が発生し、相続人本人が売却を検討」に限定する。生前相談・
  //   親が存命中の売却相談を主要CVにしない。
  //   ★禁止：必ず高く/早く売れる、相場より高く買取、一番高く売れる、絶対損しない 等の断定。
  //   役割分担：ラクウル=相続した不動産の売却相談（全国）、ミライアス=一般的な売却査定
  //   （首都圏）、nocos=相続手続きそのもの。同一記事で横並び強掲載しない（1記事1メインCV）。
  //   掲載は「相続した不動産の売却」文脈の記事のみ。
  'rakuuru-souzoku': {
    id: 'rakuuru-souzoku',
    network: 'a8',
    advertiserName: 'ラクウル 相続不動産売却',
    programName: 'rakuuru',
    programId: 's00000024144002',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC4QS+7E4SYI+56AO+BY641',
    imageUrl: 'https://www20.a8.net/svt/bgt?aid=260906500447&wid=002&eno=01&mid=s00000024144002007000&mc=1',
    trackingPixelUrl: 'https://www11.a8.net/0.gif?a8mat=4BC4QS+7E4SYI+56AO+BY641',
    imageWidth: 300,
    imageHeight: 250,
    category: 'souzoku-real-estate',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '相続した不動産の売却を相談する',
    description:
      '相続した実家・土地・マンションの売却を相談できるサービスの一つです。不動産の売買のほか、リフォームや賃貸管理などの関連領域も扱い、士業との連携体制があります。相談内容や進め方は問い合わせ時にご確認ください。',
    cta: '相続した不動産について相談する',
    imageAlt: '相続した不動産の売却相談サービスの広告',
    placementArticles: ['souzoku-jikka-baikyaku-nagare'],
    notes: [
      '成果はWEB問い合わせ＋30日以内の“相続人本人”確認。相続発生後・相続人本人の売却検討に限定し、生前/存命中の相談を主要CVにしない。',
      '「必ず高く/早く売れる」「一番高く」「絶対損しない」等の断定は禁止。広告主PR文を丸写ししない。',
    ],
  },
  // ALGO Chair Pro（株式会社アイル）。在宅ワーク環境への自己投資（エルゴノミクス
  // チェア）の選択肢の一つとして、リモートワーク・在宅勤務・仕事環境改善の文脈の
  // 記事にのみ紹介する。プログラムID s00000027668001。
  //
  // 2026-09-10 A8発行コードを受領し有効化（href/img/1px/a8mat/aid/mid は発行値のまま）。
  //   バナーは 350×240。改変せずA8配信のまま。
  //
  // 【コンプライアンス】健康効果の断定（腰痛改善/肩こりが治る/姿勢矯正 等）禁止。
  //   自己投資はOKだが「生産性が必ず上がる/年収が上がる/人生が変わる」等の断定禁止。
  //   介護を理由に購入を煽らない。数量限定（30台限定 等）は現在有効と確認できない限り
  //   本文に書かない。価格は公式で確認できる場合に価格帯として明示。
  'algo-chair-pro': {
    id: 'algo-chair-pro',
    network: 'a8',
    advertiserName: 'ALGO Chair Pro',
    programName: 'algo-chair-pro',
    programId: 's00000027668001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC7V7+7JHPEI+5XHK+614CX',
    imageUrl: 'https://www26.a8.net/svt/bgt?aid=260910547456&wid=002&eno=01&mid=s00000027668001013000&mc=1',
    trackingPixelUrl: 'https://www19.a8.net/0.gif?a8mat=4BC7V7+7JHPEI+5XHK+614CX',
    imageWidth: 350,
    imageHeight: 240,
    category: 'work-environment',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: 'エルゴノミクスチェアという選択肢',
    description:
      '長時間のデスクワーク向けに、座面・背もたれ・アームレスト・ヘッドレスト・リクライニングなど複数箇所を調整できるエルゴノミクスチェアの一つです。仕様・価格・在庫・キャンペーンは公式サイトの最新情報をご確認ください。',
    cta: 'ALGO Chair Proの仕様を確認する',
    imageAlt: 'エルゴノミクスチェア ALGO Chair Pro の広告',
    placementArticles: ['zaitaku-work-jiko-toushi-chair'],
    notes: [
      '2026-09-10 A8広告コード受領・有効化（350×240）。成果は対象商品のWEB注文＋決済完了。',
      '健康効果の断定・購入煽り・未確認の数量限定表記は禁止。',
    ],
  },
  // ほけんNaviせつやくん（株式会社フィナンシャル・エージェンシー）。生命保険・医療保険・
  // 家計・老後資金などをFP（ファイナンシャルプランナー）に無料相談できるサービス。
  //   成果地点は「申込」ではなく“FPとの初回無料相談完了”（WEB申込→45日以内・対象69歳以下）。
  //   ★禁止：必ず安くなる/必ず得/相談すれば節約できる 等の断定、無料相談で特典がもらえる等の
  //     示唆、成果報酬のユーザー向け示唆、面談意思のない誘導。→ 表示は中立表現に限定。
  //   ★対象69歳以下。70代以上の送客を避けるため、記事は「親をきっかけに自分(40〜60代)も
  //     見直す」層を主要CVに設計する。掲載は家計・保険・老後資金の相談文脈の記事のみ。
  //   役割分担：松井証券=資産形成/NISA、ほけんNavi=家計・保険・老後資金の相談。
  'hoken-navi-setsuyakun': {
    id: 'hoken-navi-setsuyakun',
    network: 'a8',
    advertiserName: 'ほけんNaviせつやくん',
    programName: 'hoken-navi-setsuyakun',
    programId: 's00000027771001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC735+EL4D3U+5YA6+5YZ75',
    imageUrl: 'https://www24.a8.net/svt/bgt?aid=260909537882&wid=002&eno=01&mid=s00000027771001003000&mc=1',
    trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BC735+EL4D3U+5YA6+5YZ75',
    imageWidth: 300,
    imageHeight: 250,
    category: 'insurance-fp',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '保険や家計をFPに相談するという選択肢',
    description:
      '生命保険・医療保険・家計・老後資金などを、ファイナンシャルプランナー（FP）に無料で相談できるサービスの一つです。相談内容によって提案は異なります。対象は69歳以下で、WEBからの申込です。',
    cta: '無料相談の内容を確認する',
    imageAlt: 'FPへの保険・家計の無料相談サービスの広告',
    placementArticles: ['oya-hoken-kakei-fp-soudan'],
    notes: [
      '成果地点はFPとの初回無料相談完了（WEB申込後45日以内・対象69歳以下）。申込＝成果ではない旨を誤認させない。',
      '「必ず安くなる/必ず得/特典がもらえる」等の断定・示唆や、成果報酬のユーザー向け示唆をしない。',
    ],
  },
  // QEEQ 海外レンタカー。海外でのレンタカー比較・予約。成果は海外レンタカーの利用完了。
  //   ★海外利用のみ対象。日本国内レンタカーは対象外のため、国内旅行記事には掲載しない。
  //   ★「AXA安心保険」についての記事掲載・紹介は禁止（本広告の文脈で触れない）。
  //   ★「最安/必ず安い」等は公式に確認できる根拠がない限り断定しない。中立に比較サービスの
  //     一つとして紹介。役割分担：Agoda=現地アクティビティ、QEEQ=海外の移動/レンタカー、
  //     日本旅行=国内旅行全体。掲載は海外旅行の移動文脈の記事のみ。
  'qeeq-rentacar': {
    id: 'qeeq-rentacar',
    network: 'a8',
    advertiserName: 'QEEQ 海外レンタカー',
    programName: 'qeeq-rentacar',
    programId: 's00000027697001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC735+CY6G7U+5XPM+609HT',
    imageUrl: 'https://www23.a8.net/svt/bgt?aid=260909537783&wid=002&eno=01&mid=s00000027697001009000&mc=1',
    trackingPixelUrl: 'https://www15.a8.net/0.gif?a8mat=4BC735+CY6G7U+5XPM+609HT',
    imageWidth: 300,
    imageHeight: 250,
    category: 'travel-rentacar',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '海外レンタカーを比較して選ぶ',
    description:
      '海外でのレンタカーを比較・予約できるサービスの一つです（海外利用が対象です）。車種・料金・保険・条件は予約前に公式サイトの最新情報をご確認ください。',
    cta: '海外レンタカーを比較する',
    imageAlt: '海外レンタカー比較・予約サービスの広告',
    placementArticles: ['oya-kaigai-ryokou-rentacar'],
    notes: [
      '成果は海外レンタカーのWEB予約＋180日以内の利用完了。日本国内・キャンセル・LINE/アプリ経由は対象外。',
      'AXA安心保険には触れない。「最安/必ず安い」等の断定はしない。',
    ],
  },
  // Agoda 遊び・体験予約（AGODA COMPANY PTE LTD）。旅行先での「遊び・体験」
  // （観光ツアー・テーマパーク・美術館・博物館・現地体験・アクティビティ等）の
  // WEB予約が成果対象。成果は予約時ではなく「実際の体験完了」時に発生する。
  //   ★ホテル・航空券・パッケージ・アプリ経由予約は成果対象外。したがって表示・CTAは
  //     「遊び・体験を探す/予約する」に限定し、宿泊・航空券の予約と誤認させない。
  //   ★日本旅行(VC/nta-travel)＝国内旅行計画・宿泊、Agoda＝旅行先の体験・観光、と役割
  //     を分ける。掲載は「旅行先での体験・観光」文脈の記事のみ。
  //   バナーは 640×340。改変せずA8配信のまま。断定（高齢者なら誰でも参加可等）は禁止。
  //   AgodaブランドをURL/デザインに使わない（運営サイトと誤認させない）。
  'agoda-taiken': {
    id: 'agoda-taiken',
    network: 'a8',
    advertiserName: 'Agoda 遊び・体験予約',
    programName: 'agoda-activities',
    programId: 's00000022946005',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC735+F5D3OA+4X1W+TSYJL',
    imageUrl: 'https://www29.a8.net/svt/bgt?aid=260909537916&wid=002&eno=01&mid=s00000022946005006000&mc=1',
    trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BC735+F5D3OA+4X1W+TSYJL',
    imageWidth: 640,
    imageHeight: 340,
    category: 'travel-experience',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '旅行先で親と楽しめる遊び・体験を探す',
    description:
      '観光ツアー・美術館・博物館・現地体験など、旅行先での「遊び・体験」をWEBから事前に予約できるサービスの一つです。所要時間・集合場所・バリアフリー・キャンセル条件などは予約前にご確認ください（ホテル・航空券ではなく、遊び・体験の予約が対象です）。',
    cta: '旅行先で楽しめる体験を探す',
    imageAlt: '旅行先の遊び・体験予約サービスの広告',
    placementArticles: ['oyakoukou-ryokou-taiken'],
    notes: [
      '成果対象は遊び・体験のWEB予約＋実際の体験完了。ホテル・航空券・パッケージ・アプリ経由・キャンセル/未参加は対象外。',
      'CTAは体験予約に限定し、宿泊・航空券の予約と誤認させない。高齢者が「誰でも参加可」等の断定はしない。',
    ],
  },
  // RIZAP COOK（RIZAP株式会社）。マンツーマンの料理レッスン。親の食生活をきっかけに
  // 「自分が家庭料理を作れるようになりたい」家族向けの選択肢の一つとして紹介する。
  //   成果地点は「来店完了」（WEB申込→30日以内の来店）。予約のみ・カウンセリング予約
  //   だけでは成果にならない点を、CTA・本文で誤認させない（「予約で報酬」的表現は禁止）。
  //   否認条件に「会員紹介制度・割引制度の記載/利用」があるため、紹介割引には一切触れない。
  //   バナーは 640×640。改変せずA8配信のまま。断定（必ず上達等）・健康効果の断定は禁止。
  //   料金・店舗・コースは公式の最新情報を確認（古いPR文を丸写ししない）。掲載は料理学習
  //   文脈の記事のみ。
  'rizap-cook': {
    id: 'rizap-cook',
    network: 'a8',
    advertiserName: 'RIZAP COOK',
    programName: 'rizap-cook',
    programId: 's00000001671076',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC6B4+5N0UU2+CW6+CKRXU9',
    imageUrl: 'https://www29.a8.net/svt/bgt?aid=260908528341&wid=002&eno=01&mid=s00000001671076049000&mc=1',
    trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BC6B4+5N0UU2+CW6+CKRXU9',
    imageWidth: 640,
    imageHeight: 640,
    category: 'cooking-lesson',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: 'マンツーマンの料理レッスンという選択肢',
    description:
      '受講者のスキルや目標に合わせ、マンツーマン形式で家庭料理などを学べる料理教室の一つです。各工程を自分で実践するスタイルで、オンラインでの復習サポートが用意されている場合があります。料金・店舗・コース内容は公式サイトの最新情報をご確認ください。',
    cta: 'マンツーマン料理レッスンの内容を確認する',
    imageAlt: 'RIZAP COOK（マンツーマン料理レッスン）の広告',
    placementArticles: ['oya-no-tame-ni-ryouri-kihon'],
    notes: [
      '成果地点は来店完了（WEB申込後30日以内）。予約・カウンセリング予約だけでは成果にならない旨を誤認させない。',
      '会員紹介制度・割引制度には触れない（否認条件）。健康効果の断定・「必ず上達」等の断定表現も使わない。',
    ],
  },
  // 松井証券（証券口座）。金融商品を扱うため、松井証券アフィリエイト広告掲載
  // ガイドライン（2023/11/1版・確認日2026-09-07）に厳密に従う。
  //   禁止：断定的・扇動的表現、「業界No.1/断然有利/絶対儲かる/必勝」等、元本保証との
  //   誤認（元本保証/予想利回り/高利回り等）、リスク記載の著しい過少、初心者でも容易に
  //   利益が得られる印象、成功例のみの紹介、過度な取引誘導、バナーの改変・独自保有、
  //   会社名を含むリスティング購入。必須：広告/PRの明示、十分なリスク記載、日付併記。
  //   → 表示コピーは投資勧誘にならない中立表現に限定し、必ず元本割れリスクに触れる。
  //   掲載は「資産形成/資産管理」文脈の記事のみ（見守り記事等には出さない）。
  'matsui-shoken': {
    id: 'matsui-shoken',
    network: 'a8',
    advertiserName: '松井証券',
    programName: 'matsui-shoken',
    programId: 's00000018318001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC4QS+6D7WOI+3XCC+6GRMP',
    imageUrl: 'https://www28.a8.net/svt/bgt?aid=260906500385&wid=001&eno=01&mid=s00000018318001086000&mc=1',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BC4QS+6D7WOI+3XCC+6GRMP',
    imageWidth: 300,
    imageHeight: 250,
    category: 'finance',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '自分の資産形成を考えるなら（証券口座の選択肢）',
    description:
      'NISAや投資信託・株式などを扱う証券会社の一つです。口座開設・サービス内容・手数料は公式サイトの最新情報をご確認ください。投資には価格変動があり、元本割れとなる可能性があります。',
    cta: '松井証券のサービス内容を確認する',
    imageAlt: '松井証券の証券口座サービスの広告',
    placementArticles: ['oya-shisan-seiri'],
    notes: [
      '成果地点は新規口座開設完了（WEB申込、申込後30日以内の開設完了）。資料請求経由等は成果対象外。成果地点を誤認させる記載をしない。',
      'ガイドライン遵守：断定・比較優良・元本保証誤認・リスク過少を避け、必ずリスクに触れる。',
    ],
  },
  // 松井証券 iDeCo。上記と同じガイドラインに従う。制度（掛金上限・加入年齢・税制）は
  // 改正が予定されており、古いPR文のみを根拠にしない。表示は中立・リスク明記に限定し、
  // 具体的制度数値は本文側で「時点」「公式確認」を明示して扱う。掲載はiDeCo記事のみ。
  'matsui-ideco': {
    id: 'matsui-ideco',
    network: 'a8',
    advertiserName: '松井証券 iDeCo',
    programName: 'matsui-ideco',
    programId: 's00000018318002',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC4QS+6DTCAA+3XCC+BYT9D',
    imageUrl: 'https://www23.a8.net/svt/bgt?aid=260906500386&wid=001&eno=01&mid=s00000018318002010000&mc=1',
    trackingPixelUrl: 'https://www10.a8.net/0.gif?a8mat=4BC4QS+6DTCAA+3XCC+BYT9D',
    imageWidth: 300,
    imageHeight: 250,
    category: 'finance',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: 'iDeCo（私的年金）の選択肢を調べる',
    description:
      'iDeCoは老後資金づくりの制度の一つです。掛金が所得控除の対象になる一方、原則60歳まで引き出せず、運用による元本割れの可能性もあります。制度・手数料・加入条件は公式サイトの最新情報をご確認ください。',
    cta: '松井証券のiDeCoについて確認する',
    imageAlt: '松井証券のiDeCo（個人型確定拠出年金）サービスの広告',
    placementArticles: ['ideco-kihon-oya-to-jibun'],
    notes: [
      '成果地点は新規口座開設申込（WEB経由で手続き完了）。成果地点を誤認させる記載をしない。',
      'iDeCoのメリットとデメリット（60歳まで引き出せない・手数料・元本割れ）を公平に併記する。',
    ],
  },
  // ミライアス「スマート仲介」（ミライアス株式会社）。相続した不動産（マンション・戸建・
  // 土地）の売却を検討する段階での「売却査定」の相談先の一つ。
  // A8で承認済みの通常広告。href/img/計測1px/a8mat/aid/mid/wid/eno/mc は発行値のまま。
  //
  // 【役割分担】相続手続きそのものは nocos、相続した不動産の売却査定はミライアス、と
  // CVを分ける（1記事1メインCV）。売却検討記事にのみ掲載し、手続き記事には出さない。
  // 【対象エリア】東京都・神奈川県・埼玉県・千葉県。エリア外は成果対象外のため、CTA付近に
  // 対象エリアを必ず明示する（本文・note で表示）。対象物件はマンション・戸建・土地。
  // 断定・比較優良（日本初/No.1/必ず高く売れる/他社より高く 等）は根拠確認なしに使わない。
  'miraias-satei': {
    id: 'miraias-satei',
    network: 'a8',
    advertiserName: 'ミライアス スマート仲介',
    programName: 'miraias-smart-chukai',
    programId: 's00000021019001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC4QT+DGMVYY+4I6M+65ME9',
    imageUrl: 'https://www25.a8.net/svt/bgt?aid=260906501814&wid=002&eno=01&mid=s00000021019001034000&mc=1',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BC4QT+DGMVYY+4I6M+65ME9',
    imageWidth: 300,
    imageHeight: 250,
    category: 'real-estate',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '相続した実家の売却を検討するなら、まず査定を',
    description:
      '相続したマンション・戸建・土地の「今の価値」を、WEBから無料で売却査定に申し込めるサービスです。囲い込みをしない仲介の仕組みや、宅建士による対応、VR内見への対応などの特徴があります。対象エリアは東京都・神奈川県・埼玉県・千葉県です。',
    cta: '無料で査定を申し込む',
    imageAlt: '相続した不動産の売却査定サービスの広告',
    placementArticles: ['jikka-sozoku-uru-nokosu-kasu'],
    notes: [
      '成果は WEB経由の売却査定申込＋30日以内の本人確認完了。対象エリア外は成果対象外。',
      '対象エリア：東京都・神奈川県・埼玉県・千葉県。対象物件：マンション・戸建・土地。',
      'クリック＝査定ではないと分かる表現にする。断定・比較優良表現は使わない。',
    ],
  },
  // 相続手続きの「nocos」（NCPグループ運営）。相続発生後（親族が亡くなった後）の
  // 名義変更・相続登記・遺産分割などの手続きをまとめて相談できる相談先の一つ。
  // A8で承認済みの通常広告。href/img/計測1px/a8mat/aid/mid/wid/eno/mc は発行値のまま。
  //
  // 【送客文脈の限定】成果対象は「相続発生後」の相談のみ。生前相談・遺言・生前贈与・
  // 生前の相続税対策・成年後見・死後事務委任・家族信託・相続放棄・限定承認・確定申告
  // 等（相続発生前の相談）は成果対象外。したがって本広告は「親が亡くなった後にやること」
  // 系の記事にのみ掲載し、生前対策・遺言・家族信託の記事には掲載しない（placementで制御）。
  // CTAは資料請求（WEB完了）を基本とする。
  'nocos-sozoku': {
    id: 'nocos-sozoku',
    network: 'a8',
    advertiserName: '相続手続きのnocos',
    programName: 'nocos',
    programId: 's00000026317001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC4QS+5GH36I+5N2A+5ZU29',
    imageUrl: 'https://www25.a8.net/svt/bgt?aid=260906500330&wid=002&eno=01&mid=s00000026317001007000&mc=1',
    trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BC4QS+5GH36I+5N2A+5ZU29',
    imageWidth: 300,
    imageHeight: 250,
    category: 'inheritance',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '相続手続きをまとめて相談したい方へ',
    description:
      '亡くなった後の名義変更・相続登記・遺産分割などの手続きを、相続に慣れた専門家へまとめて相談できる相談先の一つです。初回相談は無料、全国のオンライン・訪問・来所に対応しています。',
    cta: '無料で資料請求する',
    imageAlt: '相続手続きの相談サービスの広告',
    placementArticles: ['oya-nakunatta-ato-yarukoto'],
    notes: [
      '成果対象は相続発生後の相談のみ。生前対策・遺言・家族信託・相続放棄等は成果対象外。',
      '送客文脈は必ず「相続発生後」に限定する。生前対策の記事には掲載しない。',
      '断定・過度なNo.1表現・広告主PR文の転載は避ける。',
    ],
  },
  // 特殊清掃（孤独死後の部屋の清掃・消臭・原状回復の相談先の一つ）。
  // A8で承認済みの通常広告。href/img/計測1px/a8mat/aid/mid/wid/eno/mc は発行値のまま。
  // 成果条件はWEB見積り申込後の成約。電話問い合わせは成果対象外のため、CTAは
  // 「WEBから見積もりを相談する」に限定し、電話誘導はしない（本文にも書かない）。
  'tokushu-seiso': {
    id: 'tokushu-seiso',
    network: 'a8',
    advertiserName: '特殊清掃サービス',
    programName: 'tokushu-seiso',
    programId: 's00000014894',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC4QT+E2NXCQ+36X8+2NAN35',
    imageUrl: 'https://www21.a8.net/svt/bgt?aid=260906501851&wid=002&eno=01&mid=s00000014894016006000&mc=1',
    trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BC4QT+E2NXCQ+36X8+2NAN35',
    imageWidth: 300,
    imageHeight: 250,
    category: 'tokushu-seiso',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: 'WEBで特殊清掃の見積もりを相談する',
    description:
      '発見まで時間が経過している、臭い・汚れが残っているなど、通常の清掃では難しい場合の相談先の一つです。作業範囲や見積り条件を確認したうえで検討できます。',
    cta: 'WEBから特殊清掃の見積もりを相談する',
    imageAlt: '特殊清掃サービスの広告',
    placementArticles: ['oya-kodokushi-tokushu-seiso'],
    notes: [
      '成果条件はWEB見積り申込後の成約。電話問い合わせは成果対象外のため電話誘導しない。',
      'デリケートな話題のため、煽り・恐怖訴求・断定表現を避ける。',
    ],
  },
  // 家族信託「おやとこ」（株式会社こころのカンパニー）。A8 s00000025525001。バナー 300×250。
  //   ★経緯：2026-07-23 に一度提携解除→2026-10 に再承認。新しいA8コード（a8mat=4BC4QS+8NDQXM+
  //     5GYA+5ZMCH / aid=260906500523 / mid=s00000025525001006000）で再有効化。コードは改変しない。
  //   ★成果：家族信託の新規問い合わせ（WEBは30日以内に電話で氏名・電話番号確認、電話は問い合わせ時確認）。
  //     家族信託以外（相続・投資信託・成年後見制度だけが目的）の問い合わせへ誤誘導しない。
  //   ★YMYL厳守：一次情報で確認できない「認知症になると必ず口座凍結」「家族信託なら資産凍結を必ず防げる」
  //     「5人に1人」「2050年1000万人」「契約件数No.1」「年間数千件」等は使わない。広告主PR文を事実として
  //     転載しない。成年後見・遺言と単純に優劣比較しない。IQ121とは別サービスで連携・提携表現は禁止。
  'oyatoko-family-trust': {
    id: 'oyatoko-family-trust',
    network: 'a8',
    advertiserName: 'おやとこ（家族信託の相談）',
    programName: 'oyatoko',
    programId: 's00000025525001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BC4QS+8NDQXM+5GYA+5ZMCH',
    imageUrl: 'https://www23.a8.net/svt/bgt?aid=260906500523&wid=002&eno=01&mid=s00000025525001006000&mc=1',
    trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BC4QS+8NDQXM+5GYA+5ZMCH',
    imageWidth: 300,
    imageHeight: 250,
    category: 'family-trust',
    isActive: true,
    approvalStatus: 'approved',
    disclosure: 'PR',
    title: '家族信託を専門家に相談するという選択肢',
    description:
      '家族信託について相談・問い合わせができるサービスの一つです。親の判断力があるうちに、財産管理の仕組みを検討したい家族向け。制度が自分の家庭に合うか、費用や手続きは、問い合わせや専門家への相談で確認できます。',
    cta: '家族信託の相談・問い合わせ内容を確認する',
    imageAlt: '家族信託の相談サービス おやとこ の広告',
    placementArticles: ['dementia-asset-management-family-trust'],
    notes: [
      '2026-07-23 提携解除→2026-10 再承認。新コードで再有効化（改変しない）。',
      '成果=家族信託の新規問い合わせ。相続・投資信託・成年後見だけが目的の問い合わせへ誤誘導しない。',
      '「必ず口座凍結/必ず防げる/5人に1人/2050年1000万人/No.1/年間数千件」等の未確認断定禁止。PR文転載禁止。成年後見・遺言と優劣比較しない。IQ121とは別サービス（連携表現禁止）。',
    ],
  },
  // サニーカーズ カーライフ支店（オーサムマーケティング株式会社）。A8 s00000027869001。バナー 300×250。
  //   ★位置づけ：親が免許返納した後に「乗らなくなった車をどうするか」を考える子世代向け記事に置く、
  //     車の無料査定・買取サービスの一つ。売却以外（廃車・名義変更・保管）も公平に示す記事の一部として配置し、
  //     車買取アフィリエイトの販売記事にしない。高齢の親に売却を急かす文脈に結び付けない。
  //   ★成果条件（内部管理・本文に書かない）：無料査定申込=WEB申込後7日以内に電話で氏名・住所・メーカー・
  //     車種の確認完了／売却=WEB無料査定申込後30日以内の成約。査定と売却の報酬は別物で合算しない。
  //     再訪問期間90日。LINE査定の説明とA8成果条件を混同しない。
  //   ★禁止・注意：「必ず高価買取」等の保証表現は禁止（買取額・査定額を保証しない）。相続した車の買取対応は
  //     未確認として扱い、相続車の買取を断定しない（本記事は主に免許返納で乗らなくなった車を想定）。
  //     サイト内の人物画像を転載しない（A8提供バナーのみ）。利用していない体験談を創作しない。
  'sunnycars-satei': {
    id: 'sunnycars-satei', network: 'a8', advertiserName: 'サニーカーズ',
    programName: 'sunnycars-carlife', programId: 's00000027869001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGERE+EJC2AI+5Z1E+5YZ75',
    imageUrl: 'https://www20.a8.net/svt/bgt?aid=261106106879&wid=002&eno=01&mid=s00000027869001003000&mc=1',
    trackingPixelUrl: 'https://www11.a8.net/0.gif?a8mat=4BGERE+EJC2AI+5Z1E+5YZ75',
    imageWidth: 300, imageHeight: 250, category: 'car-sale', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '乗らなくなった車の無料査定（売却を検討する選択肢）',
    description: '親が免許返納などで車に乗らなくなったとき、車の価値を知るために無料査定を申し込めるサービスの一つです。売却するかどうかは査定額を見てから判断できます。買取額を保証するものではなく、売却以外（廃車・名義変更・保管）も含めて検討してください。相続した車の対応可否は公式でご確認ください。',
    cta: '乗らなくなった車の無料査定を確認する', imageAlt: 'サニーカーズ 車の無料査定サービスの広告',
    placementArticles: ['oya-menkyo-henno-kuruma'],
    notes: [
      '免許返納で乗らなくなった車の売却検討の選択肢として配置。高齢の親に売却を急かさない。売却以外（廃車・名義変更・保管）も公平に示す。車買取の販売記事にしない。',
      '「必ず高価買取」等の保証表現禁止（買取額・査定額を保証しない）。相続車の買取対応は未確認＝断定しない（本記事は免許返納で乗らなくなった車を想定）。人物画像は使わない（提供バナーのみ）。体験談を創作しない。',
      '成果条件（査定=WEB申込後7日以内の電話確認完了／売却=30日以内成約／再訪問90日）は内部管理。本文に記載しない。査定と売却の報酬を合算しない。LINE査定の説明とA8成果条件を混同しない。',
    ],
  },
  // ざっくりAI査定＋（合同会社smario）。A8 s00000027769001。バナー 300×250。提携 2026-11-13。
  //   ★位置づけ：相続した実家を「売る・残す・貸す」で迷う記事に置く、不動産のAI簡易査定（価格の目安）。
  //     既存のミライアス（首都圏＝東京/神奈川/埼玉/千葉の訪問型仲介査定）とは棲み分け、本広告は
  //     「首都圏以外（地方）にも対応するAIの価格目安」として補完配置。同一offerの競合ではなく地域・段階の棲み分け。
  //   ★成果条件（内部管理・本文に書かない）：新規WEB査定申込完了=3,400円。否認=キャンセル/不正/虚偽/いたずら/
  //     重複/不備/無効な連絡先・物件情報/1世帯2回以上/リスティング違反。再訪問90日・初回のみ。確定目安約30日。
  //   ★禁止・注意：AI査定は価格の「目安」であり正式な不動産鑑定評価ではない／AI査定価格と実際の売却価格は
  //     異なりうる、と必ず明記。「電話が一切かかってこない」「必ず60秒」「全国すべての物件に対応」
  //     「AI査定価格で売却できる」等の断定は禁止（60秒・営業電話を抑える設計・地方対応・無料は"広告主の説明"として扱う）。
  //     親名義は本人の同意・申込資格を確認、相続・共有名義は権利関係を確認、税務/法務は専門家、と促す。売却を急がせない。体験談を作らない。
  'zakkuri-ai-satei': {
    id: 'zakkuri-ai-satei', network: 'a8', advertiserName: 'ざっくりAI査定＋',
    programName: 'zakkuri-ai-satei', programId: 's00000027769001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGERE+CONIJE+5Y9M+60OXD',
    imageUrl: 'https://www20.a8.net/svt/bgt?aid=261106106767&wid=002&eno=01&mid=s00000027769001011000&mc=1',
    trackingPixelUrl: 'https://www16.a8.net/0.gif?a8mat=4BGERE+CONIJE+5Y9M+60OXD',
    imageWidth: 300, imageHeight: 250, category: 'real-estate-satei', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '不動産のAI査定で価格の「目安」を調べる（首都圏以外にも対応）',
    description: '相続した実家などの価格の目安を、WEBのAI査定で調べられるサービスの一つです。首都圏以外（地方）の物件にも対応すると説明されています。ただしAI査定は価格の目安であり、正式な不動産鑑定評価ではありません。AIの査定額と実際の売却価格は異なる場合があります。親名義・相続・共有名義の物件は、申込資格や権利関係を事前にご確認ください。',
    cta: '不動産のAI査定で価格の目安を調べる', imageAlt: 'ざっくりAI査定＋ 不動産のAI査定サービスの広告',
    placementArticles: ['jikka-sozoku-uru-nokosu-kasu'],
    notes: [
      '首都圏=ミライアス（訪問型仲介査定）と棲み分け、本広告は地方にも対応するAIの価格目安として補完配置。同一記事で同じ役割の広告を競合させない（地域・段階で明確に区別）。',
      'AI査定=価格の「目安」であり正式な鑑定評価ではない／AI査定額と実際の売却価格は異なりうる、を必ず明記。「電話が一切かかってこない/必ず60秒/全国すべて対応/AI査定価格で売却できる」等の断定禁止。60秒・営業電話抑制・地方対応・無料は広告主の説明として扱う。',
      '成果=新規WEB査定申込完了（3,400円・再訪問90日初回のみ・確定目安約30日）は内部管理。本文に記載しない。親名義は本人同意・申込資格、相続/共有名義は権利関係を確認、税務/法務は専門家へ、と促す。売却を急がせない。体験談を作らない。',
    ],
  },
  // Nice Way（フェニックス商事株式会社）。A8 s00000027908001。バナー 300×250。提携 2026-11-15。
  //   ★位置づけ：親の歩行が不安になった子世代向けの「杖・シルバーカー・歩行器・車椅子の選び方」記事に置く、
  //     車椅子・シルバーカー・電動車椅子・介護用品の通販の一つ。福祉用具の購入先の選択肢として静かに紹介し、
  //     介護用品の販売記事にしない。介護保険の貸与/レンタルや専門家相談（ケアマネ・PT・福祉用具専門相談員）を優先に示す。
  //   ★公式(2026-11-15 px-online.net/shop/niceway)で確認できた範囲：車椅子（自走式/介助式）・シルバーカー・
  //     電動車椅子・ステッキチェア等を扱う介護用品ブランド、折りたたみ対応モデルあり、累計販売35,000台以上
  //     （公式表記「2025年8月現在」）、通常注文から2,3営業日以内に発送（公式FAQ）。確認できない仕様/価格は本文に書かない。
  //   ★成果条件（内部管理・本文に書かない）：WEB注文後30日以内の入金確認で確定（購入金額の報酬率）。クーポン利用時は
  //     値引き後金額で確定。否認＝返品/キャンセル/不正/申込不備/虚偽/いたずら/重複/リスティング違反。再訪問90日・確定目安約30日。
  //     ポイントサイト・セルフバックの代引き否認条件は通常メディア掲載と混同しない。商品リンク指定範囲 px-online.net/shop/niceway。
  //   ★禁止・注意：「絶対安全」「転倒しない」「誰でも使える」等の保証表現は禁止。医学的な適合性を断定しない
  //     （身体の状態に合うかは専門家確認を促す）。サイト内の人物画像・お客様の声（体験談）を転載・創作しない（提供バナーのみ）。
  //     広告主PR文を事実として転載しない。YMYL配慮で売却/購入を急がせない。
  'niceway-fukushi-yogu': {
    id: 'niceway-fukushi-yogu', network: 'a8', advertiserName: 'Nice Way（フェニックス商事）',
    programName: 'niceway', programId: 's00000027908001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGLS3+354EHM+5ZC8+5Z6WX',
    imageUrl: 'https://www28.a8.net/svt/bgt?aid=261115203190&wid=002&eno=01&mid=s00000027908001004000&mc=1',
    trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BGLS3+354EHM+5ZC8+5Z6WX',
    imageWidth: 300, imageHeight: 250, category: 'welfare-equipment', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '車椅子・シルバーカー・介護用品の通販（購入先の選択肢）',
    description: '車椅子（自走式・介助式）・シルバーカー・電動車椅子などを扱う介護用品の通販の一つです。折りたたみ対応のモデルを公式サイトで比較できます。どの用具が身体の状態に合うかは人により異なるため、専門家に相談のうえ、サイズ・重量・耐荷重・折りたたみ可否・保証を公式でご確認ください。',
    cta: '車椅子・介護用品のラインナップを確認する', imageAlt: 'Nice Way 車椅子・介護用品通販の広告',
    placementArticles: ['oya-hokou-fuan-tsue-walker-kurumaisu'],
    notes: [
      '歩行補助具（杖・シルバーカー・歩行器・車椅子）の選び方記事に、福祉用具の購入先の一つとして配置。介護用品の販売記事にしない。介護保険の貸与/レンタル・専門家相談を優先に示す。',
      '「絶対安全/転倒しない/誰でも使える」等の保証表現禁止。医学的適合性を断定しない（専門家確認を促す）。サイト内の人物画像・お客様の声（体験談）を転載・創作しない（提供バナーのみ）。広告主PR文を事実として転載しない。確認できない仕様/価格は本文に書かない。',
      '成果条件（WEB注文後30日以内の入金確認で確定／否認=返品・キャンセル・不正・申込不備・虚偽・いたずら・重複・リスティング違反／再訪問90日／確定目安約30日）は内部管理。本文に記載しない。ポイントサイト/セルフバックの代引き否認条件と通常掲載を混同しない。',
    ],
  },
  // UGREEN NAS 公式ストア（HONG KONG UGREEN LIMITED）。A8 s00000027926001。バナー 300×250。提携 2026-11-24。
  //   ★位置づけ：家族の写真・動画を安全に残す/バックアップする手段の一つとしてのNAS（ネットワーク接続ストレージ）。
  //     「NAS・クラウド・バックアップの違いと選び方」記事に、家庭用NASの購入先の選択肢として配置。NASの販売記事にしない。
  //     IQ121とは競合ではなく用途が異なる補完関係（NAS=大容量保存/バックアップ、IQ121=家族の情報整理・共有・引継ぎ）。
  //   ★公式(2026-11-27 store.ugreen.jp 確認)：NASync シリーズ（DH2300=2ベイ/最大64TB/1GbE 〜 DXP8800 Plus・
  //     DXP6800 pro=法人向け/最大208TB、2〜8ベイ）。最大3年保証・30日間お試し・全国無料発送。AI顔認識(写真アプリ)・
  //     外出先アクセス・RAID・2.5/10GbE 対応モデルあり。HDD/SSDは多くが別売。モデルごとに仕様が異なる＝全モデル共通機能化しない。
  //     「世界3億人/180以上の国と地域」はブランド全体の数字でNAS単体の利用者数ではない。価格/在庫/セールは変動＝本文に固定掲載しない。
  //   ★成果条件（内部管理・本文に書かない）：WEB注文後30日以内の入金確認で確定（購入金額の報酬率）。再訪問90日・確定目安約30日。
  //     否認=返品/キャンセル/不正/申込不備/虚偽/いたずら/重複/日本語以外の言語で注文/30日間価格保証の利用/LINE経由/リスティング違反。
  //     クッキー同意がないと成果非計上だが、読者にCookie同意を強制・不利益示唆で誘導しない。30日間価格保証と30日間返金保証を混同しない。
  //   ★禁止・注意（YMYL/セキュリティ）：「絶対安全/漏えいリスクゼロ/NASならランサムウェアに感染しない/クラウドより必ず安全/
  //     IQ121運営会社も絶対に閲覧できない」等の保証・未確認表現は禁止。RAIDはバックアップの代替ではない、NASも不正アクセス・
  //     ランサム・故障・災害の影響を受ける、3-2-1バックアップ/MFA/更新/外部アクセス設定の注意、AI顔認識のプライバシー設定、
  //     HDD購入費・維持費も考慮、を本文で必ず示す。サイト内の人物画像・お客様の声(体験談)を転載・創作しない。広告主PR文を転載しない。
  //     IQ121とNASの公式提携/API連携/自動同期は示唆しない。IQ121をNASの代替バックアップとして説明しない。出典=IPA/CISA等の公的情報＋公式製品情報。
  'ugreen-nas-store': {
    id: 'ugreen-nas-store', network: 'a8', advertiserName: 'UGREEN NAS 公式ストア',
    programName: 'ugreen-nas', programId: 's00000027926001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGST9+5IUTLM+5ZH8+5ZEMP',
    imageUrl: 'https://www23.a8.net/svt/bgt?aid=261124317334&wid=002&eno=01&mid=s00000027926001005000&mc=1',
    trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGST9+5IUTLM+5ZH8+5ZEMP',
    imageWidth: 300, imageHeight: 250, category: 'nas-storage', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '家庭用NAS（ネットワーク接続ストレージ）の公式ストア',
    description: '家族の写真・動画を手元で大容量に保存・バックアップできる家庭用NASを扱う公式ストアの一つです。2ベイ〜のモデルがあり、容量・ネットワーク速度・RAID対応はモデルごとに異なります。HDD/SSDは別売のことが多く、維持費もかかります。仕様・価格・保証・返品条件は公式サイトでご確認ください。',
    cta: '家庭用NASのラインナップを確認する', imageAlt: 'UGREEN NAS 公式ストアの広告',
    placementArticles: ['kazoku-shashin-nas-backup'],
    notes: [
      '家族の写真・動画の保存/バックアップ手段の一つとしてNASを紹介する記事に配置。NASの販売記事にしない。IQ121とは用途が異なる補完関係（NAS=大容量保存/バックアップ、IQ121=情報整理・共有・引継ぎ）。IQ121との公式提携/API連携/自動同期は示唆しない。',
      '公式(2026-11-27)確認＝NASyncシリーズ2〜8ベイ・最大3年保証・30日間お試し・AI顔認識/外部アクセス/RAID対応モデルあり・HDD別売。モデル差を全モデル共通化しない。「世界3億人」はブランド全体でNAS利用者数ではない。価格/在庫/セールは本文に固定掲載しない。人物画像・体験談は転載/創作しない。',
      'YMYL/セキュリティ：「絶対安全/漏えいゼロ/ランサム非感染/クラウドより必ず安全/運営も絶対閲覧不可」等禁止。RAID≠バックアップ、NASも不正アクセス/ランサム/故障/災害の影響を受ける、3-2-1/MFA/更新/外部アクセス設定/AI顔認識プライバシー/維持費を本文で示す。出典=IPA/CISA＋公式。',
      '成果条件（WEB注文後30日以内の入金確認で確定／再訪問90日／確定目安約30日／否認=返品・キャンセル・不正・申込不備・虚偽・いたずら・重複・日本語以外で注文・30日間価格保証の利用・LINE経由・リスティング違反）は内部管理。本文に記載しない。Cookie同意を読者に強制/不利益示唆で誘導しない。30日間価格保証と30日間返金保証を混同しない。',
    ],
  },
  // ハッピープライス（株式会社STAYGOLD）。A8 s00000027937001。バナー 300×250。提携 2026-12-07。
  //   ★位置づけ：実家の着物整理記事に、着物の買取査定を依頼できる専門サービスの選択肢の一つとして静かに配置。
  //     高単価（新規査定申込で確定）だが、報酬の高さを理由に読者へ不要な査定申込を促さない。着物の販売/売却を急がせない。
  //   ★公式サイト未特定（2026-12-07時点の検索では特定・一次確認できず）＝対応地域・着物の買取可否・出張査定費・
  //     キャンセル料・証紙なし/シミ/破損の着物の取扱い・古物商許可・支払方法・決裁コール/個人情報の扱いは【未確認】。
  //     本文に広告主固有の価格・実績・体験談を書かない。グループ累計買取実績1,500億円/成約170万点/Google口コミ4.7/
  //     年間出張21,000件は広告主説明＝単体実績化しない・集計範囲/期間/確認日が取れない限り使用しない。全国対応と書かない。
  //   ★禁止：「必ず最高値/どんな着物でも売れる/必ず現金化できる」等の保証表現。訪問購入の特商法・クーリングオフ・
  //     物品引渡し拒絶・消費者ホットライン188・高齢の親本人の意思確認・相続財産の権利関係/相続人間の合意 を本文で説明。
  //   ★成果条件（内部管理・本文に書かない）：WEB申込後30日以内に電話がつながった時点で確定（売却成立は条件に非記載）。
  //     再訪問90日・初回のみ・確定目安約90日。否認=重複/キャンセル/申込不備/虚偽/いたずら/不正/他ASP重複でA8非ラストクリック/
  //     記事コンテンツ不掲載/18歳未満/電話による申込/1世帯2回以上/コピー品/買取不可商品/リスティング違反。電話申込は成果対象外＝電話誘導しない。
  'happyprice-kimono-kaitori': {
    id: 'happyprice-kimono-kaitori', network: 'a8', advertiserName: 'ハッピープライス（株式会社STAYGOLD）',
    programName: 'happyprice', programId: 's00000027937001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIK83+2SMASA+5ZKA+5YZ75',
    imageUrl: 'https://www23.a8.net/svt/bgt?aid=261206499169&wid=002&eno=01&mid=s00000027937001003000&mc=1',
    trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIK83+2SMASA+5ZKA+5YZ75',
    imageWidth: 300, imageHeight: 250, category: 'kimono-kaitori', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '着物の買取査定サービス（査定を依頼する選択肢）',
    description: '実家に残った着物の買取査定を依頼できるサービスの一つです。査定を受けても必ず売らなければならないわけではありません。対応地域・出張査定の費用・キャンセル条件・証紙なしやシミのある着物の取扱いは、申込前に公式サイトでご確認ください。高齢の親の着物を整理する場合は、まず本人の意思と相続上の権利関係を確認してから進めると安心です。',
    cta: '着物の買取査定について確認する', imageAlt: 'ハッピープライス 着物買取査定の広告',
    placementArticles: ['jikka-kimono-seiri-kaitori'],
    notes: [
      '実家の着物整理記事に、買取査定を依頼できる専門サービスの選択肢の一つとして配置。査定申込を煽らない・売却を急がせない。訪問購入の特商法/クーリングオフ/188/本人意思確認/相続権利を本文で説明。全国対応と書かない。',
      '公式サイト未特定（2026-12-07）＝対応地域・着物買取可否・出張費・キャンセル料・証紙なし/シミ/破損の取扱い・古物商許可・支払方法は未確認。本文に広告主固有の価格/実績/体験談を書かない。グループ累計買取実績/成約点数/Google口コミ/年間出張件数は単体実績化しない・未確認は書かない。',
      '「必ず最高値/どんな着物でも売れる/必ず現金化できる」等の保証表現禁止。サイト内の人物画像・お客様の声（体験談）を転載/創作しない（提供バナーのみ）。広告主PR文を事実として転載しない。',
      '成果条件（WEB申込後30日以内に電話がつながった時点で確定・売却成立は非記載／再訪問90日初回のみ／確定目安約90日／否認=重複・キャンセル・申込不備・虚偽・いたずら・不正・他ASP重複でA8非ラストクリック・記事不掲載・18歳未満・電話による申込・1世帯2回以上・コピー品・買取不可商品・リスティング違反）は内部管理。電話申込は成果対象外＝電話誘導しない。確定目安約90日を管理上考慮。',
    ],
  },
  // 令和の仏壇供養（株式会社フーフー）。A8 s00000027645005。バナー 300×250。提携 2026-12-07。
  //   ★位置づけ：実家の仏壇の供養・処分記事に、閉眼供養〜搬出・処分を相談できる専門サービスの選択肢の一つとして配置。
  //     宗派による考え方の違いを尊重する。宗教儀式を法律上の義務として説明しない。供養をしないと不幸になる等の不安・恐怖訴求は禁止。
  //   ★公式サイト未特定（2026-12-07時点で一次確認できず）＝対応地域・仏壇サイズ別料金・回収費・供養費・追加料金・
  //     供養証明書の発行条件・キャンセル条件・位牌/仏具の対応範囲は【未確認】。本文に広告主固有の料金/宗派別手順を創作しない。
  //   ★申込導線（最重要）：成果はWEB無料相談・問い合わせ経由のみ。LINE・電話問い合わせからの申込は成果対象外＝電話/LINE誘導しない。
  //     オプションのみの申込は否認。リスティング広告は全面NG。
  //   ★成果条件（内部管理・本文に書かない）：WEB無料相談/問い合わせ後30日以内の成約・入金確認で確定。再訪問90日・初回のみ・
  //     確定目安約30日。否認=虚偽/いたずら/重複/キャンセル/不正/申込不備/未入金/1世帯2回以上/海外からの申込/オプションのみ/LINE・電話経由/リスティング違反。
  'reiwa-butsudan-kuyo': {
    id: 'reiwa-butsudan-kuyo', network: 'a8', advertiserName: '令和の仏壇供養（株式会社フーフー）',
    programName: 'reiwa-butsudan-kuyo', programId: 's00000027645005',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIK83+2V017E+5XB6+TSBE9',
    imageUrl: 'https://www20.a8.net/svt/bgt?aid=261206499173&wid=002&eno=01&mid=s00000027645005003000&mc=1',
    trackingPixelUrl: 'https://www14.a8.net/0.gif?a8mat=4BIK83+2V017E+5XB6+TSBE9',
    imageWidth: 300, imageHeight: 250, category: 'butsudan-kuyo', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: '仏壇の供養・処分を相談できるサービス（WEB無料相談の選択肢）',
    description: '引き継ぐのが難しい仏壇の閉眼供養（魂抜き）から搬出・処分までを相談できるサービスの一つです。宗派による考え方はさまざまで、まずは菩提寺や家族とも相談しながら進めるのが基本です。対応地域・料金・供養証明書の有無・位牌や仏具の対応範囲は、WEBの無料相談で確認してください。',
    cta: '仏壇の供養・処分をWEBで相談する', imageAlt: '令和の仏壇供養の広告',
    placementArticles: ['jikka-butsudan-kuyo-shobun'],
    notes: [
      '実家の仏壇の供養・処分記事に、専門サービスの選択肢の一つとして配置。宗派の違いを尊重し、宗教儀式を法律上の義務として説明しない。供養をしないと不幸になる等の不安・恐怖訴求は禁止。菩提寺・仏具店・自治体・家族相談も公平に併記。',
      '公式サイト未特定（2026-12-07）＝対応地域・サイズ別料金・回収費・供養費・追加料金・供養証明書・キャンセル・位牌/仏具の対応範囲は未確認。本文に広告主固有の料金/宗派別手順を創作しない。一般的な費用目安は「一般的に」と幅で示し広告主に帰属させない。',
      'CTAはWEB無料相談のみ。LINE・電話問い合わせからの申込は成果対象外＝電話番号/LINEへ誘導しない。オプションのみの申込は否認。リスティング全面NG。人物画像・体験談は転載/創作しない（提供バナーのみ）。',
      '成果条件（WEB無料相談/問い合わせ後30日以内の成約・入金確認で確定／再訪問90日初回のみ／確定目安約30日／否認=虚偽・いたずら・重複・キャンセル・不正・申込不備・未入金・1世帯2回以上・海外申込・オプションのみ・LINE/電話経由・リスティング違反）は内部管理。本文に記載しない。',
    ],
  },
  // バイ買堂（株式会社BRIGHT）。A8 s00000027941001。バナー 300×250。提携 2026-12-07。
  //   ★位置づけ：実家の片付け記事の「趣味の品・コレクション（フィギュア等）」補強節に、地域特化の出張買取査定の選択肢として配置。
  //     趣味の品・コレクションの販売記事にしない。査定申込を煽らない。親のコレクションは本人の意思確認を優先に示す。
  //   ★地域限定（最重要）：東京・神奈川対応。全国対応と書かない。CTA付近に対応地域を明記。対象地域の判定が申込者住所/訪問先住所の
  //     どちらに基づくかは【未確認】。
  //   ★公式(2026-12-07 buybuy-dou-figuredolls.com)確認：フィギュア/プラモデル/ラジコン/ソフビ/人形(ドール)/超合金/模型/
  //     ミニカー/レトロ玩具等の出張買取、東京・神奈川対応、即日査定、査定無料、年中無休。買取不可品/コピー品/査定方法/出張条件/費用は未確認＝本文に書かない。
  //   ★禁止：「どんなフィギュアでも買取可能」。人物画像・体験談は転載/創作しない（提供バナーのみ）。訪問購入の特商法/クーリングオフ/188/本人意思確認を本文で触れる。
  //   ★成果条件（内部管理・本文に書かない）：WEBまたは電話による査定申込完了3,000円・広告主新規ユーザー・対象エリア東京/神奈川。
  //     再訪問90日・初回のみ・確定目安約30日。否認=不正/申込不備/虚偽/いたずら/重複成果/コピー品/買取不可商品/1世帯2回以上/リスティング違反。
  'baibaido-figure-kaitori': {
    id: 'baibaido-figure-kaitori', network: 'a8', advertiserName: 'バイ買堂（株式会社BRIGHT）',
    programName: 'baibaido', programId: 's00000027941001',
    clickUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIK83+2VLGT6+5ZLE+5YZ75',
    imageUrl: 'https://www21.a8.net/svt/bgt?aid=261206499174&wid=002&eno=01&mid=s00000027941001003000&mc=1',
    trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BIK83+2VLGT6+5ZLE+5YZ75',
    imageWidth: 300, imageHeight: 250, category: 'collectible-kaitori', isActive: true, approvalStatus: 'approved', disclosure: 'PR',
    title: 'フィギュア・模型などの出張買取査定（東京・神奈川対応）',
    description: '実家に残ったフィギュア・プラモデル・ソフビ・人形（ドール）・ミニカー・模型などの出張買取査定を依頼できるサービスの一つです。対応地域は東京・神奈川で、査定は無料とされています。査定を受けても必ず売る必要はありません。親のコレクションを整理する場合は、まず本人の意思を確認してから進めましょう。買取対象や出張の条件は公式サイトでご確認ください。',
    cta: 'フィギュア・模型の出張買取査定を確認する（東京・神奈川対応）', imageAlt: 'バイ買堂 フィギュア・模型の出張買取査定の広告',
    placementArticles: ['oya-ie-huyouhin-katazuke'],
    notes: [
      '実家の片付け記事の「趣味の品・コレクション（フィギュア等）」補強節に、地域特化（東京・神奈川）の出張買取査定の選択肢として配置。コレクションの販売記事にしない。査定申込を煽らない。親のコレクションは本人の意思確認を優先。',
      '地域限定＝東京・神奈川。全国対応と書かない。CTA付近に地域を明記。対象地域の判定が申込者住所/訪問先住所のどちらかは未確認。公式(2026-12-07)確認=フィギュア/プラモ/ソフビ/人形/超合金/模型/ミニカー/レトロ玩具等の出張買取・即日査定・査定無料・年中無休。買取不可品/コピー品/査定方法/出張条件/費用は未確認＝本文に書かない。',
      '「どんなフィギュアでも買取可能」禁止。人物画像・体験談は転載/創作しない（提供バナーのみ）。訪問購入の特商法/クーリングオフ/188/本人意思確認を本文で触れる。',
      '成果条件（WEBまたは電話による査定申込完了3,000円・広告主新規・東京/神奈川／再訪問90日初回のみ／確定目安約30日／否認=不正・申込不備・虚偽・いたずら・重複成果・コピー品・買取不可商品・1世帯2回以上・リスティング違反）は内部管理。本文に記載しない。',
    ],
  },
};

/** 表示してよいか（有効 × 承認済み × clickUrlあり）。 */
export function isA8ServiceAdVisible(ad: A8ServiceAd): boolean {
  return ad.isActive && ad.approvalStatus === 'approved' && ad.clickUrl !== '';
}

/**
 * idで取得。slugを渡すと placementArticles に含まれる記事のみ返す
 * （家族信託と無関係な記事に出さないためのガード）。
 */
export function getA8ServiceAd(id: string, slug?: string): A8ServiceAd | null {
  const ad = A8_SERVICE_ADS[id];
  if (!ad || !isA8ServiceAdVisible(ad)) return null;
  if (slug && !ad.placementArticles.includes(slug)) return null;
  return ad;
}
