export interface GalleryItem {
  id: 'hero' | 'back' | 'chest';
  src: string;
  alt: string;
  caption: string;
  detail: string;
  aspectClass: string;
  objectPositionClass: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface SizeRow {
  size: string;
  width: string;
  length: string;
  shoulder: string;
  sleeve: string;
}

export interface WearingScene {
  id: 'gym' | 'street' | 'match';
  title: string;
  line: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TODO_PREFIX = 'TODO:';
export const PENDING_LABEL = '準備中';

export function isUnconfirmed(value: string | null | undefined): boolean {
  if (!value) return true;
  return value.trim().startsWith(TODO_PREFIX);
}

export function resolveText(value: string | null | undefined): string {
  if (isUnconfirmed(value)) return PENDING_LABEL;
  return (value as string).trim();
}

export const PRODUCT = {
  brandName: 'SORA MUAYTHAI GYM',
  brandAbbr: 'SMG',
  productName: 'SMG ブランドパーカー',
  subtitle: 'SORA MUAYTHAI GYM',

  // TODO: 販売価格が確定したら「¥12,800（税込）」のように書き換えてください。
  // 確定すると価格が金色で表示され、スマホ下部の固定購入バーが自動で有効になります。
  price: 'TODO: 税込価格を確定後に記入',

  // TODO: 販売ページURLが確定したら「https://...」に書き換えてください。
  // 未確定のあいだは購入ボタンが無効状態となり「販売開始前」と表示されます。
  purchaseUrl: 'TODO: 販売ページURLを確定後に記入',

  // TODO: 問い合わせ先URL（メールアドレス mailto: やフォームURL）を記入してください。
  contactUrl: 'TODO: 問い合わせ先URLまたはメールアドレスを記入',

  // 在庫ステータス（読み込み時のみ参照・動的変更しない）
  stockStatus: 'TODO: 在庫状況（例：在庫あり／受注生産）を記入',

  // 原産地
  origin: 'TODO: 原産地を記入',

  // 発送・購入条件
  shippingFee: 'TODO: 送料条件を記入',
  shippingSchedule: 'TODO: 発送時期の目安を記入',
  returnPolicy: 'TODO: 返品・交換条件を記入',

  // ひとこと説明（3行）
  tagline: 'オヤジの本気を、見せる。',
  storyLines: [
    'リングへ向かう背中の熱を、そのまま日常の一着へ。',
    '飾るためではなく、自分の姿勢を確かめるために着る。',
    'SORA MUAYTHAI GYM（SMG）の空気を、街でも、ジムでも。',
  ],

  // 商品ギャラリー
  // 添付画像を直接参照しています。別画像へ差し替える場合は /hero.jpg, /back.jpg, /chest.jpg に変更してください。
  heroImage: {
    src: '/assets/aistudio/thumbnail_8109c2f3.jpeg',
    alt: 'SORA MUAYTHAI GYM 黒パーカーの後ろ姿と金の飛沫、オヤジの本気のキービジュアル',
  },
  gallery: [
    {
      id: 'hero',
      src: '/assets/aistudio/thumbnail_8109c2f3.jpeg',
      alt: 'SORA MUAYTHAI GYM 黒パーカー着用イメージのキービジュアル',
      caption: '着用イメージ',
      detail: 'キービジュアル（黒パーカー後ろ姿）',
      aspectClass: 'aspect-[4/3]',
      objectPositionClass: 'object-center',
    },
    {
      id: 'back',
      src: '/assets/aistudio/smg_7370e9cf.jpg',
      alt: 'SORA MUAYTHAI GYM 背面プリントのアップ（タイガーとSMGロゴ）',
      caption: '背面プリント',
      detail: 'SORA MUAYTHAI GYM・タイガー・SMG',
      aspectClass: 'aspect-[4/3]',
      objectPositionClass: 'object-center',
    },
    {
      id: 'chest',
      src: '/assets/aistudio/chatgpt_be55cf0d.jpg',
      alt: 'SORA MUAYTHAI GYM 胸元・襟元プリントのアップ（SORAロゴ）',
      caption: '胸プリント',
      detail: 'フロントロゴ（SORA）と金具まわり',
      aspectClass: 'aspect-[4/3]',
      objectPositionClass: 'object-center',
    },
  ] as GalleryItem[],

  // 仕様表（未確定の値は TODO: を付けると画面で「準備中」と表示）
  specs: [
    {
      label: '素材',
      value: 'TODO: 素材の混率（例：綿100% 等）を記入',
    },
    {
      label: '厚み',
      value: 'TODO: 生地の厚み（oz または g/m²）を記入',
    },
    {
      label: 'プリント位置',
      value: '背面・胸元',
    },
    {
      label: 'カラー',
      value: 'ブラック',
    },
    {
      label: 'サイズ展開',
      value: 'TODO: 展開サイズ（例：M / L / XL 等）を記入',
    },
    {
      label: '原産地',
      value: 'TODO: 原産地を記入',
    },
  ] as SpecRow[],

  // サイズ表（全行の数値が確定するまで画面にはテーブルを出さず「サイズ表は準備中」を表示）
  // 確定後は各項目に実寸（例：'55'）を記入し、rows を追加してください。
  sizeChartConfirmed: false,
  sizeChart: [] as SizeRow[],

  // 着用シーン（3つ）
  scenes: [
    {
      id: 'gym',
      title: 'ジム',
      line: '練習前後の移動や、ウォームアップ前の一着として。',
    },
    {
      id: 'street',
      title: '街',
      line: '黒地に金の印だけを効かせた、日常で浮かない佇まい。',
    },
    {
      id: 'match',
      title: '試合観戦',
      line: '会場で同じ空気を共有する、チームのユニフォームとして。',
    },
  ] as WearingScene[],

  // 試合動画（YouTube nocookie埋め込み、自動再生なし）
  video: {
    youtubeId: 'b9Lhxa2T8z8',
    title: 'この一着が生まれた背景 — 試合映像',
    description:
      'SORA MUAYTHAI GYM のパーカーが生まれるきっかけとなった一戦の映像です。再生ボタンを押すと動画を読み込みます。',
    watchUrl: 'https://www.youtube.com/watch?v=b9Lhxa2T8z8',
    embedUrl: 'https://www.youtube-nocookie.com/embed/b9Lhxa2T8z8?rel=0&modestbranding=1',
  },

  // よくある質問（4つ）
  faqs: [
    {
      id: 'size',
      question: 'サイズはどのように選べばよいですか？',
      answer:
        '身幅・着丈・肩幅・袖丈の実寸表は現在準備中です。確定次第、当ページに掲載します。',
    },
    {
      id: 'wash',
      question: '洗濯方法を教えてください。',
      answer:
        '素材・洗濯表示の確定に合わせて正式なケア案内を掲載します。一般的にはプリント面を裏返して洗う方法が推奨されます。',
    },
    {
      id: 'print',
      question: 'プリントの耐久性はどのくらいですか？',
      answer:
        '印刷仕様・インク種類の詳細は準備中です。確定次第、仕様欄に追記します。',
    },
    {
      id: 'international',
      question: '海外発送には対応していますか？',
      answer:
        '発送対象地域・送料条件は現在準備中です。販売開始時に購入案内へ記載します。',
    },
  ] as FaqItem[],

  copyrightYear: '2026',
} as const;

export const isPriceConfirmed = !isUnconfirmed(PRODUCT.price);
export const isPurchaseUrlConfirmed =
  !isUnconfirmed(PRODUCT.purchaseUrl) &&
  /^https?:\/\//i.test(PRODUCT.purchaseUrl.trim());
export const isContactUrlConfirmed = !isUnconfirmed(PRODUCT.contactUrl);
export const isSizeChartReady =
  PRODUCT.sizeChartConfirmed && PRODUCT.sizeChart.length > 0;
