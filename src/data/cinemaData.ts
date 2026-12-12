import { DramaWork, UserProfile, RecentActivityItem } from '../types';
import hammerSceneImg from '../assets/images/midnight_hammer_scene_1791756452779.jpg';
import midnightSecretsImg from '../assets/images/midnight_secrets_scene_1791756468214.jpg';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBrOnc0L9o-7llkiYjAb9eEelXAYFvQYtx47A_hHfj-QV8EmVT5abWfPe2D7273F4IJwxqPj9brk6C5JVsYcBnm3qt8R3fShLswC8LJb79QQ7R--h_VAvKKQuh77I0v_wnec9NNNQ5TjidU_HGDxZGKWK7OoqZ7Ti-ppLnwtNtn40Rnby3OscGPyx03MsT9tWVxoxkoTwzjYew4em4p3Y51rDwRZY-XUsAo9ukIB115Z8cN8clH4ak';

const CURATOR_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBSRbUUsu1--DPlI15SL5U2r9WDQMfYzPDJ8jSnBGQ2oMEro-aOqVR9GQ2kV1t2JqCO9hpIqcYH_czzRj4C3tfSFWVnQIeeJemW5nxdK3xddO3AagzpcPF6KtYQhRVMwMbG17WHorDQlBDJfke-SZxXvB3TlOCBUiQrJdwDBDVG-zLv4ZDsYQYJmEHRav50ztfEepT7KgXO3eQHd-Xsk8MfRb8irAqcJohrt0juqgkcbBUdW14BoL0';

export const BRAND_ASSETS = {
  logoBig: LOGO_URL,
  headerBadge: LOGO_URL,
  curatorPortrait: CURATOR_AVATAR_URL,
  curatorSmallAvatar: CURATOR_AVATAR_URL,
  theaterBackdrop:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCY_4n3U1Sju5I8UbJXaNq-GO_h0HPfaGUQ6_Nz955fJDJUNlZHiQg-v7jXOAXzRk_bjY7gnWdN1E7BmC_FpD8UDI7kfltw_XiQWXgT-fiG182bEB2WRNZIVUuSTi7O9NJkZKNJ36VY4i8RYLASe0rUx3P6v7ZVBEaiEGMm00HEfi_pIHyAx1SSnFwQgllfC_5rXxidNM5khtbzNgyYWj_u4EUO69NYrs8QWnwSUtBGF08nYJHB8zs',
  hammerTheatricalWide: hammerSceneImg,
  midnightSecretsVertical: midnightSecretsImg,
  fallbackVideoUrl: '/videos/nocturnal-cinema.mp4',
};

export const INITIAL_USER: UserProfile = {
  name: 'أحمد المنصوري',
  role: 'مقيّم وناقد سينمائي معتمد',
  email: 'ahmed.curator@nocturnal.film',
  memberSince: 'أكتوبر 2023',
  avatarUrl: BRAND_ASSETS.curatorSmallAvatar,
  coins: 240,
  completedSeriesCount: 18,
  watchHoursThisMonth: 42.5,
  vipTier: 'عضوية VIP سينمائية بلاتينية',
  vipRenewalDate: '15 يناير 2025',
  loyaltyXp: 8450,
  loyaltyTargetXp: 10000,
};

export const MOCK_USER_PROFILE = INITIAL_USER;

export const DRAMA_WORKS: DramaWork[] = [
  {
    id: 'asrar-baad-layl',
    title: 'أسرار ما بعد منتصف الليل',
    titleEn: 'After Midnight Secrets',
    category: 'غموض ونوار',
    tag: 'أصلي • حلقة جديدة',
    tagType: 'primary',
    techBadge: '4K Ultra HDR',
    rating: 4.9,
    matchPercentage: 99,
    year: 2024,
    episodesCount: 24,
    currentEpisode: 14,
    watchedPercentage: 68,
    durationRemainingMinutes: 12,
    posterUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAyB7tBDIx-xxQcXBqREY4MwfJCHFtxarvysoCxQl_9G1Nckuh6J4nWdTLovNheDoQX0_5uxczFQZK22gufvhl7T4xePbgv8ujq9Bs8feJOq2WuFvu5iGzEcZ6MaZ8XN9xNSlIA0wM8tHsVDiER4C32t4QVzlmyazZ5_B61CZbxy0jTd_3wIFZ7N0JKkGLYeJcSOvLdKGvabJVw6Pi55Od1uOMN21-g-jN3qeDLkG9jB-PTOvSon-o',
    backdropUrl: BRAND_ASSETS.midnightSecretsVertical,
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
    synopsis:
      'دراما عمودية ليلية تكشف أسرار شبكة غامضة في أروقة المدينة القديمة، حيث يكتشف المحقق رسائل مجهولة مشفرة قبل بزوغ الفجر.',
    inWatchlist: true,
    isDownloaded: true,
    episodes: Array.from({ length: 24 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      title: `الحلقة ${i + 1}: ${
        [
          'همس الأزقة',
          'شيفرة الظل',
          'لقاء النيون',
          'المفتاح المفقود',
          'ضوء أحمر',
          'اعتراف الفجر',
          'ممر الأشباح',
          'مفترق السكك',
          'ساعة الصفر',
          'خيط الدم',
          'المكالمة الأخيرة',
          'سر الغرفة 404',
          'المطاردة الصامتة',
          'انكشاف القناع',
          'الانفجار المكتوم',
          'تحت المطر',
          'وثائق سرية',
          'سقوط الحارس',
          'نداء الظلام',
          'المواجهة الكبرى',
          'خلف المرآة',
          'حصار الميناء',
          'النهاية تبدأ',
          'الحقيقة العارية',
        ][i % 24]
      }`,
      durationMinutes: 42,
      isUnlocked: i < 15,
      coinsRequired: i >= 15 ? 15 : 0,
      watchedPercentage: i < 13 ? 100 : i === 13 ? 68 : 0,
    })),
  },
  {
    id: 'asrar-layliya-ghasaq',
    title: 'أسرار ليلية: الغسق',
    titleEn: 'Nocturnal Secrets: Dusk',
    category: 'أكشن وغموض',
    tag: 'أصلي حصري',
    tagType: 'primary',
    techBadge: '4K HDR',
    rating: 9.6,
    matchPercentage: 99,
    year: 2024,
    episodesCount: 16,
    currentEpisode: 3,
    watchedPercentage: 20,
    durationRemainingMinutes: 30,
    posterUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAOlrKgz9vnAFuwT25U8Pi_-OvKI0DPJmMqKQCNqAGcQyRxw9IIMYK0Nd_CRtr40k0SvZ3H3Rm2uN9TQEuqMsoWSWnkWN7YDuzPwrVomWfQOd85W-gTgVXoj3Cen527atCnT3CGLe1e0RmlSeY2hEbZd2wi7fKgGTfahepAW6fenNuiuvznfsTq7KaruatyHPdmQ_7KrkpgANuaupZHRyy4-Z_YwOVXkIBgVTFzXo6DaAA9klJQH-E',
    backdropUrl: BRAND_ASSETS.hammerTheatricalWide,
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
    synopsis: 'محقق نوار يطارد ظلاً شريراً يظهر فقط عند سقوط الأمطار الحمراء فوق ناطحات السحاب المظلمة.',
    inWatchlist: true,
    isDownloaded: false,
    episodes: Array.from({ length: 16 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      title: `الحلقة ${i + 1}: مطر الغسق`,
      durationMinutes: 38,
      isUnlocked: i < 5,
      coinsRequired: i >= 5 ? 20 : 0,
      watchedPercentage: i < 2 ? 100 : i === 2 ? 40 : 0,
    })),
  },
  {
    id: 'arsh-al-zilal',
    title: 'عرش الظلال',
    titleEn: 'Throne of Shadows',
    category: 'دراما نفسية',
    tag: 'الأكثر مشاهدة ★ 9.8',
    tagType: 'secondary',
    techBadge: 'Ultra HD HDR',
    rating: 9.8,
    matchPercentage: 97,
    year: 2024,
    episodesCount: 20,
    currentEpisode: 8,
    watchedPercentage: 100,
    durationRemainingMinutes: 0,
    posterUrl: BRAND_ASSETS.midnightSecretsVertical,
    backdropUrl: BRAND_ASSETS.midnightSecretsVertical,
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
    synopsis: 'صراع عائلي نخبوي على قمة إمبراطورية مالية ليلية حيث الخيانة هي العملة الوحيدة المعترف بها.',
    inWatchlist: true,
    isDownloaded: true,
    episodes: Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      title: `الحلقة ${i + 1}: لعبة العرش`,
      durationMinutes: 35,
      isUnlocked: i < 10,
      coinsRequired: i >= 10 ? 15 : 0,
      watchedPercentage: i < 8 ? 100 : 0,
    })),
  },
  {
    id: 'al-ramz-al-akheer',
    title: 'الرمز الأخير 00:00',
    titleEn: 'The Final Cipher 00:00',
    category: 'خيال علمي',
    tag: 'سلسلة قصيرة',
    tagType: 'accent',
    techBadge: 'Dolby Atmos',
    rating: 9.1,
    matchPercentage: 94,
    year: 2024,
    episodesCount: 12,
    currentEpisode: 1,
    watchedPercentage: 0,
    posterUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBXjm8AWHp6tehNWe8VhLlvm7ede8Lwz-j2FTOUVv6viw26gBHX84aaGFkb39ain6fDB9zi51vFSsHttvuwPI4chIixkuxcJjSisD_jmy2JQercc9-3dwPjAS_qLHRDa5Oh7yACAzIk0-8-0_B_N6eGfUh2j1MaWU5Futxe_DDegAkXetZ_NOeMckI65yGpATaqMEKw4Fvsoj9Zdh_vD660wKHlyMopFyzJB2PU8ozQ0lvEw5jMOQ',
    backdropUrl: BRAND_ASSETS.hammerTheatricalWide,
    videoUrl: 'https://media.w3.org/2010/05/bunny/trailer.mp4',
    synopsis: 'في مدينة ديستوبية تحكمها الخوارزميات، يسابق متمرد سايبرنيتي الزمن لفك شيفرة تبدأ عند منتصف الليل.',
    inWatchlist: false,
    episodes: Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      title: `الحلقة ${i + 1}: بروتوكول الصفر`,
      durationMinutes: 28,
      isUnlocked: i < 4,
      coinsRequired: i >= 4 ? 20 : 0,
    })),
  },
  {
    id: 'laabat-al-maraya',
    title: 'لعبة المرايا والخداع',
    titleEn: 'Mirror Game & Deception',
    category: 'دراما نوار',
    tag: 'VIP حصري',
    tagType: 'secondary',
    techBadge: '4K IMAX',
    rating: 9.5,
    matchPercentage: 98,
    year: 2023,
    episodesCount: 24,
    currentEpisode: 2,
    watchedPercentage: 15,
    posterUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCop3STnOBscyYy6ETafAvAB_0bistjskxzH_J33lWcGC8015rfHol67WMfqkyyEZsCc3gtk2eeuB4CU2I4RcbNkP9Uem49Oz0SHhgiJSR-l9keuGz8nH851aFXLJAaJPw86_T7BWDUaq0WJZaGMwVgBKimlpYCUZcAUMV2ynP0OeufidulNj7AgdKjOEB7Uzt4jHLeMvcWifke9dACyYLOJsc1KNOcSjEJLilm5NDcyhscIrp43ow',
    backdropUrl: BRAND_ASSETS.midnightSecretsVertical,
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
    synopsis: 'سيدة أعمال غامضة تستدرج خصومها إلى حفلات فاخرة في بنتهاوس معزول لكشف أسرارهم وابتزازهم.',
    inWatchlist: true,
    episodes: Array.from({ length: 24 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      title: `الحلقة ${i + 1}: انعكاس مزدوج`,
      durationMinutes: 40,
      isUnlocked: i < 6,
      coinsRequired: i >= 6 ? 25 : 0,
    })),
  },
  {
    id: 'sawt-fi-al-zhalam',
    title: 'صوت في الظلام الدامس',
    titleEn: 'Voice in Pitch Black',
    category: 'رعب سينمائي',
    tag: 'شائع الآن',
    tagType: 'primary',
    techBadge: 'HDR10+',
    rating: 8.9,
    matchPercentage: 92,
    year: 2024,
    episodesCount: 8,
    currentEpisode: 1,
    watchedPercentage: 0,
    posterUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAjw2NEZSBu6ZOSQ-9inkUzEgG-8SZsCoFDriVwmU5vrzKIER1ejcE-v3pXAq3lCAOv66Azi6s9xVxDqxPTuYN7qYyVveBehOqHFeBJeGlGzbMLYqmy5x88mPNVIiG4PkuARncA8ctkPfnNmO-82jpTkOtuXV33ze9iBbhBqBkizzqhBniXsF-4yYhiDblRj6TTtS3hyMphep6jcM6Htbad_0EM4MWE02C-ACCy8JAHA-aA4pnIMPY',
    backdropUrl: BRAND_ASSETS.hammerTheatricalWide,
    videoUrl: '/videos/nocturnal-cinema.mp4',
    synopsis: 'تحقيق نفسي في غرفة استجواب معتمة، حيث يدعي المتهم أن المرايا تتحدث بصوت ضحاياه.',
    inWatchlist: false,
    episodes: Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      title: `الحلقة ${i + 1}: صدى الجدران`,
      durationMinutes: 30,
      isUnlocked: i < 3,
      coinsRequired: i >= 3 ? 15 : 0,
    })),
  },
  {
    id: 'matraqat-muntasaf-al-layl',
    title: 'مطرقة منتصف الليل',
    titleEn: 'Midnight Hammer',
    category: 'جريمة ونوار',
    tag: '#1 في عمليات البحث',
    tagType: 'primary',
    techBadge: '4K Ultra HDR',
    rating: 9.9,
    matchPercentage: 100,
    year: 2024,
    episodesCount: 18,
    currentEpisode: 1,
    watchedPercentage: 0,
    posterUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdYJSeT1tUO3yU5GSG9dgc-zKPBQ4zinx_Bi_8ZHYfP2fvb7M_3dGwFQ4fKy8-su25IE601g9H6UtpLJt2JLS192mD32N31YFYih2j_okY3WcjkgkFyjXKYw1So4lR0-F7pU8L8EqOMX1-OxKrXjxx_r4QCIZ9NPr020fIkKYsPtzvaQ90KbT6prkf8yR-L0fUs7HnNNMp0KuUMR0pKuTeMPIFFsDMRx609PCBkyn3JH2qTYT00GU',
    backdropUrl: BRAND_ASSETS.hammerTheatricalWide,
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
    synopsis:
      'عندما تتشابك خيوط الجريمة في عاصمة الضباب، لا أحد يستطيع الهروب من ماضيه. مطاردات ليلية عبر الجسور المعلقة.',
    inWatchlist: true,
    episodes: Array.from({ length: 18 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      title: `الحلقة ${i + 1}: سرعة الضباب`,
      durationMinutes: 44,
      isUnlocked: i < 5,
      coinsRequired: i >= 5 ? 20 : 0,
    })),
  },
];

export const RECENT_ACTIVITIES: RecentActivityItem[] = [
  {
    id: 'act-1',
    workTitle: 'عرش الظلال',
    actionText: 'شاهدت الحلقة 8 • منذ ساعتين',
    timeAgo: 'منذ ساعتين',
    badgeText: 'مكتملة 100%',
    badgeType: 'secondary',
    icon: 'play_circle',
  },
  {
    id: 'act-2',
    workTitle: 'نبض النيون',
    actionText: 'أضفت المسلسل إلى قائمتك • أمس',
    timeAgo: 'أمس',
    badgeText: 'قائمتي',
    badgeType: 'neutral',
    icon: 'bookmark_add',
  },
  {
    id: 'act-3',
    workTitle: 'تسجيل الدخول اليومي',
    actionText: 'مكافأة الحضور اليومي • منذ يومين',
    timeAgo: 'منذ يومين',
    badgeText: '+20 كوينز',
    badgeType: 'secondary',
    icon: 'stars',
  },
];

export const GENRE_CATEGORIES = [
  { id: 'all', label: 'الكل', icon: 'local_fire_department' },
  { id: 'action', label: 'أكشن وغموض', emoji: '🔥' },
  { id: 'scifi', label: 'خيال علمي', emoji: '🛸' },
  { id: 'drama', label: 'دراما نفسية', emoji: '🎭' },
  { id: 'noir', label: 'جريمة ونوار', emoji: '🕵️‍♂️' },
  { id: 'horror', label: 'رعب سينمائي', emoji: '🩸' },
  { id: 'docs', label: 'وثائقيات', emoji: '🎞️' },
];

export interface CoinPackage {
  id: string;
  coins: number;
  bonusCoins: number;
  price: string;
  popular?: boolean;
}

export const COIN_PACKAGES: CoinPackage[] = [
  { id: 'pkg-1', coins: 100, bonusCoins: 10, price: '$1.99' },
  { id: 'pkg-2', coins: 250, bonusCoins: 35, price: '$4.99', popular: true },
  { id: 'pkg-3', coins: 600, bonusCoins: 120, price: '$9.99' },
  { id: 'pkg-4', coins: 1500, bonusCoins: 400, price: '$19.99' },
];

export interface VipTierItem {
  id: string;
  name: string;
  price: string;
  highlighted?: boolean;
  perks: string[];
}

export const VIP_TIERS: VipTierItem[] = [
  {
    id: 'tier-gold',
    name: 'عضوية VIP الذهبية',
    price: '$7.99 / شهرياً',
    perks: ['مشاهدة بدقة 1080p Full HD', 'فتح حلقتين جديدتين يومياً', 'جهازان متزامنان'],
  },
  {
    id: 'tier-platinum',
    name: 'عضوية VIP البلاتينية الملكية',
    price: '$14.99 / شهرياً',
    highlighted: true,
    perks: [
      'جودة 4K HDR & IMAX Enhanced فائقة',
      'فتح جميع الحلقات مبكراً بدون حدود',
      'تنزيل غير محدود للمشاهدة بدون إنترنت',
      '4 أجهزة متزامنة + صوت محيطي Dolby Atmos',
    ],
  },
  {
    id: 'tier-annual',
    name: 'العضوية السنوية للسينفيليا',
    price: '$119.99 / سنوياً (وفر 35%)',
    perks: [
      'كل مزايا البلاتينية طوال العام',
      'دعوات خاصة لحضور العروض السينمائية الأولى',
      'شارات الناقد المعتمد في المنتدى',
      '1,000 كوينز بونص ترحيبي فوري',
    ],
  },
];
