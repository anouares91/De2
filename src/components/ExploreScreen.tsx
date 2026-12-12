import React, { useState, useMemo } from 'react';
import { DramaWork } from '../types';
import { BRAND_ASSETS, GENRE_CATEGORIES } from '../data/cinemaData';

interface ExploreScreenProps {
  works: DramaWork[];
  onPlayWork: (workId: string) => void;
  onToggleWatchlist: (workId: string) => void;
  onToast: (msg: string) => void;
}

export interface FilmReviewItem {
  id: string;
  filmTitle: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const INITIAL_REVIEWS: FilmReviewItem[] = [
  {
    id: 'rev-1',
    filmTitle: 'مطرقة منتصف الليل',
    reviewerName: 'د. طارق السينمائي',
    rating: 9,
    comment: 'حبكة استثنائية وإضاءة نوار متقنة تجعلك مشدوداً لكل دقيقة حتى المشهد الأخير.',
    createdAt: 'منذ ساعتين',
  },
  {
    id: 'rev-2',
    filmTitle: 'أسرار ما بعد منتصف الليل',
    reviewerName: 'سارة خالد',
    rating: 10,
    comment: 'تصوير 4K عمودي متطور جداً ودراما نفسية تأخذ الأنفاس!',
    createdAt: 'منذ 5 ساعات',
  },
];

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  works,
  onPlayWork,
  onToggleWatchlist,
  onToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'rating' | 'match'>('rating');

  // Interactive Form State (HTML form)
  const [reviews, setReviews] = useState<FilmReviewItem[]>(INITIAL_REVIEWS);
  const [formFilmTitle, setFormFilmTitle] = useState('مطرقة منتصف الليل');
  const [formReviewerName, setFormReviewerName] = useState('');
  const [formRating, setFormRating] = useState(9);
  const [formComment, setFormComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitReview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formFilmTitle.trim() || !formReviewerName.trim() || !formComment.trim()) {
      onToast('يرجى ملء جميع حقول النموذج قبل الإرسال.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      const newRev: FilmReviewItem = {
        id: `rev-${Date.now()}`,
        filmTitle: formFilmTitle.trim(),
        reviewerName: formReviewerName.trim(),
        rating: formRating,
        comment: formComment.trim(),
        createdAt: 'الآن',
      };
      setReviews((prev) => [newRev, ...prev]);
      setFormReviewerName('');
      setFormComment('');
      setIsSubmitting(false);
      onToast(`تم نشر تقييمك السينمائي لـ "${formFilmTitle}" بنجاح! شكرًا لمشاركتك.`);
    }, 350);
  };

  const filteredWorks = useMemo(() => {
    const base = works.filter((w) => {
      const matchSearch =
        !searchQuery.trim() ||
        w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.synopsis.toLowerCase().includes(searchQuery.toLowerCase());

      const matchGenre =
        selectedGenre === 'all' ||
        (selectedGenre === 'action' && w.category.includes('أكشن')) ||
        (selectedGenre === 'scifi' && w.category.includes('خيال')) ||
        (selectedGenre === 'drama' && w.category.includes('دراما')) ||
        (selectedGenre === 'noir' && w.category.includes('نوار')) ||
        (selectedGenre === 'horror' && w.category.includes('رعب')) ||
        (selectedGenre === 'docs' && w.category.includes('وثائقي'));

      return matchSearch && matchGenre;
    });

    return [...base].sort((a, b) =>
      sortBy === 'rating' ? b.rating - a.rating : b.matchPercentage - a.matchPercentage
    );
  }, [works, searchQuery, selectedGenre, sortBy]);

  return (
    <div className="cinema-page-container">
      {/* Search Hero Container */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="text-start">
            <h1 className="text-[22px] sm:text-[26px] font-black text-[#e1e1f2]">
              استكشف المكتبة السينمائية
            </h1>
            <p className="text-[12px] sm:text-[13px] text-[#e9bcb6] mt-0.5">
              ابحث عن المسلسلات القصيرة والأفلام الحصرية بدقة 4K HDR
            </p>
          </div>

          {/* Search Input Surface */}
          <div className="cinema-input-shell relative flex items-center w-full md:max-w-md rounded-full p-1 shadow-xl">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#ffb4aa] shrink-0">
              <span className="material-symbols-outlined text-[22px]">search</span>
            </div>
            <input
              type="search"
              aria-label="ابحث بالاسم، المخرج، نوع العمل"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالاسم، المخرج، نوع العمل..."
              className="w-full bg-transparent px-2 text-[#e1e1f2] font-bold text-[14px] placeholder:text-[#e9bcb6]/50 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="مسح البحث"
                onClick={() => setSearchQuery('')}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#e9bcb6] hover:text-[#e1e1f2] hover:bg-[#323441] transition-colors shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
            <div className="w-px h-5 bg-[#323441] mx-1 shrink-0"></div>
            <button
              type="button"
              aria-label="تصفية متقدمة"
              onClick={() => onToast('خيارات الفرز: دقة 4K · نوار · دراما عمودية')}
              className="cinema-btn-primary w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </button>
          </div>
        </div>

        {/* Quick Dynamic Tag Recommendations */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
          <span className="text-[11px] font-black text-[#e9bcb6]/75 shrink-0 ms-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-[13px] text-[#feb700]">bolt</span>
            <span>اقتراحات سريعة:</span>
          </span>
          {['أسرار', 'نوار', 'ظلال'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSearchQuery(tag)}
              className="px-3.5 py-1 rounded-full bg-[#1d1f2b] hover:bg-[#323441] text-[#e1e1f2] text-[12px] shrink-0 transition-colors border border-[#272936] cursor-pointer whitespace-nowrap"
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Genre Chips Horizontal Rail */}
      <section className="w-full flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#e50914] rounded-full"></span>
            <h2 className="text-[16px] font-black text-[#e1e1f2]">التصنيفات الرائجة</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedGenre('all');
              setSearchQuery('');
            }}
            className="text-[11px] font-black text-[#feb700] hover:underline cursor-pointer"
          >
            عرض الكل
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none">
          {GENRE_CATEGORIES.map((genre) => {
            const isActive = selectedGenre === genre.id;
            return (
              <button
                key={genre.id}
                type="button"
                onClick={() => setSelectedGenre(genre.id)}
                className={`px-4 py-2 rounded-full text-[11px] font-black flex items-center gap-1.5 shrink-0 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'cinema-btn-primary scale-[1.02]'
                    : 'bg-[#272936] text-[#e1e1f2] hover:bg-[#323441] border border-[#323441]'
                }`}
              >
                {genre.icon && (
                  <span className="material-symbols-outlined text-[16px]">{genre.icon}</span>
                )}
                {genre.emoji && <span>{genre.emoji}</span>}
                <span>{genre.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search Meta Bar: Count & View Switchers */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[20px] font-black text-[#e50914] tabular-nums">
            {filteredWorks.length}
          </span>
          <span className="text-[13px] sm:text-[14px] text-[#e9bcb6]">
            {filteredWorks.length === 1 ? 'عمل سينمائي متاح' : 'أعمال سينمائية عالية الدقة'}
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#191b27] p-1 rounded-full border border-[#272936]">
          <button
            type="button"
            aria-label="عرض شبكي"
            onClick={() => setViewMode('grid')}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#323441] text-[#e1e1f2] shadow-sm'
                : 'text-[#e9bcb6] hover:text-[#e1e1f2]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">grid_view</span>
          </button>
          <button
            type="button"
            aria-label="عرض قائمة"
            onClick={() => setViewMode('list')}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              viewMode === 'list'
                ? 'bg-[#323441] text-[#e1e1f2] shadow-sm'
                : 'text-[#e9bcb6] hover:text-[#e1e1f2]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">view_agenda</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const nextSort = sortBy === 'rating' ? 'match' : 'rating';
              setSortBy(nextSort);
              onToast(
                nextSort === 'match' ? 'تم الترتيب حسب نسبة التطابق' : 'تم الترتيب حسب التقييم الأعلى'
              );
            }}
            className="flex items-center gap-1 px-3 h-8 rounded-full bg-[#272936] text-[#e9bcb6] hover:text-[#e1e1f2] text-[11px] font-black cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[15px]">sort</span>
            <span>{sortBy === 'rating' ? 'الأعلى تقييماً' : 'الأكثر تطابقاً'}</span>
          </button>
        </div>
      </div>

      {/* Responsive Media Grid (2 cols mobile, 3 cols tablet, 4 cols desktop) */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="cinema-poster-card group flex flex-col rounded-2xl overflow-hidden"
            >
              {/* Poster Container */}
              <div className="relative w-full aspect-[0.68] overflow-hidden bg-[#0b0d19]">
                <img
                  src={work.posterUrl}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Top Badges */}
                <div className="absolute top-2 inset-x-2 flex items-center justify-between pointer-events-none gap-1">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-black shadow-sm truncate ${
                      work.tagType === 'primary'
                        ? 'bg-[#e50914] text-[#fff7f6]'
                        : work.tagType === 'secondary'
                        ? 'bg-[#feb700] text-[#4a3200]'
                        : 'bg-[#323441] text-[#e1e1f2]'
                    }`}
                  >
                    {work.tag}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#0b0d19]/85 backdrop-blur-md text-[#ffdea8] text-[10px] font-black shrink-0">
                    {work.techBadge}
                  </span>
                </div>

                {/* Rating & Play Button */}
                <div className="absolute bottom-2 inset-x-2 flex items-center justify-between">
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0b0d19]/90 backdrop-blur-md tabular-nums">
                    <span
                      className="material-symbols-outlined text-[14px] text-[#feb700]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span className="text-[11px] font-black text-[#e1e1f2]">{work.rating}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onPlayWork(work.id)}
                    aria-label={`تشغيل ${work.title}`}
                    className="cinema-btn-primary w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      play_arrow
                    </span>
                  </button>
                </div>
              </div>

              {/* Card Metadata */}
              <div className="p-3 flex flex-col gap-1 text-start">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-black text-[#e50914] tabular-nums">
                    تطابق {work.matchPercentage}%
                  </span>
                  <span className="text-[#e9bcb6] tabular-nums">{work.year}</span>
                </div>
                <h3 className="text-[14px] font-bold text-[#e1e1f2] truncate">{work.title}</h3>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[12px] text-[#e9bcb6]">
                    سلسلة · {work.episodesCount} حلقة
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleWatchlist(work.id)}
                    aria-label="إضافة لقائمتي"
                    className={`transition-colors cursor-pointer ${
                      work.inWatchlist ? 'text-[#e50914]' : 'text-[#e9bcb6] hover:text-[#e50914]'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={work.inWatchlist ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    >
                      bookmark_add
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Responsive List Mode (1 col mobile, 2 cols tablet/desktop) */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="cinema-poster-card flex rounded-2xl overflow-hidden p-3 gap-3.5"
            >
              <div className="relative w-20 sm:w-24 h-28 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-[#0b0d19]">
                <img src={work.posterUrl} alt={work.title} className="w-full h-full object-cover" />
                <button
                  type="button"
                  aria-label={`تشغيل ${work.title}`}
                  onClick={() => onPlayWork(work.id)}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center text-[#fff7f6] hover:bg-black/20 cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_circle
                  </span>
                </button>
              </div>
              <div className="flex flex-col justify-between flex-1 text-start min-w-0">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded bg-[#e50914]/20 text-[#ffb4aa] text-[10px] font-black">
                      {work.tag}
                    </span>
                    <span className="text-[11px] font-bold text-[#feb700] tabular-nums">
                      ★ {work.rating}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-bold text-[#e1e1f2] truncate">{work.title}</h3>
                  <p className="text-[12px] text-[#e9bcb6] line-clamp-2 mt-0.5">{work.synopsis}</p>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-[#af8782]">{work.techBadge}</span>
                  <button
                    type="button"
                    onClick={() => onToggleWatchlist(work.id)}
                    className="text-[12px] font-bold text-[#ffb4aa] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {work.inWatchlist ? 'bookmark_added' : 'bookmark_add'}
                    </span>
                    <span>{work.inWatchlist ? 'في قائمتي' : 'حفظ'}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {filteredWorks.length === 0 && (
        <div className="cinema-card rounded-2xl p-8 text-center flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-[40px] text-[#af8782]">search_off</span>
          <p className="text-[14px] text-[#e9bcb6]">لا توجد نتائج مطابقة لبحثك الحالي.</p>
        </div>
      )}

      {/* Featured Spotlight + Interactive Review Form & Feed (Responsive Flexbox Split on Desktop) */}
      <div className="cinema-flex-split mt-2">
        {/* Column 1: Featured Search of the Week + Live Community Reviews */}
        <section className="cinema-flex-main flex flex-col gap-5">
          {/* Featured Spotlight */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#e50914] text-[20px]">
                  trending_up
                </span>
                <h2 className="text-[16px] font-black text-[#e1e1f2]">
                  العمل الأكثر بحثاً هذا الأسبوع
                </h2>
              </div>
              <span className="text-[11px] font-black text-[#e9bcb6]">تحديث فوري</span>
            </div>

            <div className="cinema-hero-card relative w-full rounded-2xl overflow-hidden min-h-[210px] sm:min-h-[230px] flex flex-col justify-end">
              <img
                src={BRAND_ASSETS.hammerTheatricalWide}
                alt="مطرقة منتصف الليل"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d19] via-[#191b27]/70 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d19]/90 via-transparent to-transparent"></div>

              <div className="relative z-10 p-4 sm:p-5 flex flex-col justify-end text-start">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#e50914] text-[#fff7f6] text-[10px] font-black">
                    #1 في عمليات البحث
                  </span>
                  <span className="flex items-center gap-1 text-[#feb700] text-[11px] font-black tabular-nums">
                    <span
                      className="material-symbols-outlined text-[14px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    9.9 خارق
                  </span>
                </div>

                <h3 className="text-[20px] sm:text-[22px] font-black text-[#e1e1f2]">
                  مطرقة منتصف الليل
                </h3>
                <p className="text-[12px] text-[#e9bcb6] line-clamp-2 mt-0.5 max-w-lg">
                  عندما تتشابك خيوط الجريمة في عاصمة الضباب، لا أحد يستطيع الهروب من ماضيه.
                </p>

                <div className="flex items-center justify-between mt-3">
                  <button
                    type="button"
                    onClick={() => onPlayWork('matraqat-muntasaf-al-layl')}
                    className="cinema-btn-primary flex items-center gap-2 px-5 py-2 rounded-full text-[11px] font-black cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      play_arrow
                    </span>
                    <span>مشاهدة فورية</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="مشاركة العمل"
                      onClick={() => onToast('تم نسخ رابط مطرقة منتصف الليل')}
                      className="w-9 h-9 rounded-full bg-[#323441]/80 backdrop-blur-md text-[#e1e1f2] flex items-center justify-center hover:bg-[#373846] transition-colors border border-[#af8782]/30 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">share</span>
                    </button>
                    <button
                      type="button"
                      aria-label="حفظ في قائمتي"
                      onClick={() => {
                        onToggleWatchlist('matraqat-muntasaf-al-layl');
                        onToast('تمت إضافة مطرقة منتصف الليل إلى قائمتك');
                      }}
                      className="w-9 h-9 rounded-full bg-[#323441]/80 backdrop-blur-md text-[#e1e1f2] flex items-center justify-center hover:bg-[#373846] transition-colors border border-[#af8782]/30 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">playlist_add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Community Reviews Feed */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-black text-[#e1e1f2] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#feb700] text-[18px]">forum</span>
                <span>أحدث التقييمات المنشورة ({reviews.length})</span>
              </h3>
              <span className="text-[11px] text-[#e9bcb6]">محدث مباشرة</span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="cinema-card rounded-xl p-3.5 flex flex-col gap-2 text-start"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-[#323441] text-[#ffdb9d] flex items-center justify-center font-black text-[12px] shrink-0">
                        {rev.reviewerName.charAt(0)}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[13px] font-bold text-[#e1e1f2] truncate">
                          {rev.reviewerName}
                        </span>
                        <span className="text-[11px] text-[#e9bcb6] truncate">
                          عن: {rev.filmTitle} · {rev.createdAt}
                        </span>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-md bg-[#272936] text-[#feb700] text-[11px] font-black shrink-0 flex items-center gap-0.5 tabular-nums">
                      <span
                        className="material-symbols-outlined text-[13px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      {rev.rating}.0
                    </span>
                  </div>

                  <p className="text-[12px] text-[#e9bcb6] leading-relaxed bg-[#11131e]/70 p-3 rounded-lg border border-[#272936]">
                    {rev.comment}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Column 2: Interactive Feature: Semantic HTML Film Review & Critique Form */}
        <section className="cinema-flex-aside flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#e50914]/20 text-[#ffb4aa] flex items-center justify-center border border-[#e50914]/30 shrink-0">
                <span className="material-symbols-outlined text-[18px]">rate_review</span>
              </span>
              <div className="flex flex-col text-start">
                <h2 className="text-[15px] font-black text-[#e1e1f2]">
                  شارك بانطباعك ونقدك السينمائي
                </h2>
                <span className="text-[11px] text-[#e9bcb6]">
                  نموذج تفاعلي لتقييم الأعمال وكتابة المراجعات النقدية
                </span>
              </div>
            </div>
          </div>

          <form
            id="film-critique-form"
            onSubmit={handleSubmitReview}
            className="cinema-card rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 text-start"
          >
            {/* Form Field 1: Film Selection Input */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="film-select-input"
                className="text-[12px] font-bold text-[#e1e1f2] flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[#ffb4aa] text-[15px]">movie</span>
                <span>العمل السينمائي</span>
              </label>
              <select
                id="film-select-input"
                name="filmTitle"
                value={formFilmTitle}
                onChange={(e) => setFormFilmTitle(e.target.value)}
                required
                className="cinema-input-shell w-full text-[#e1e1f2] text-[13px] font-medium rounded-xl px-3 py-2.5 focus:outline-none"
              >
                {works.map((w) => (
                  <option key={w.id} value={w.title} className="bg-[#191b27] text-[#e1e1f2]">
                    {w.title} ({w.category})
                  </option>
                ))}
                <option value="عمل آخر خارج القائمة" className="bg-[#191b27] text-[#e1e1f2]">
                  عمل آخر خارج القائمة
                </option>
              </select>
            </div>

            {/* Form Field 2: Reviewer Name Input */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="reviewer-name-input"
                className="text-[12px] font-bold text-[#e1e1f2] flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[#ffb4aa] text-[15px]">person</span>
                <span>اسم الناقد / المراجع</span>
              </label>
              <input
                id="reviewer-name-input"
                name="reviewerName"
                type="text"
                required
                value={formReviewerName}
                onChange={(e) => setFormReviewerName(e.target.value)}
                placeholder="اكتب اسمك أو لقبك النقدي..."
                className="cinema-input-shell w-full text-[#e1e1f2] text-[13px] font-medium rounded-xl px-3 py-2.5 focus:outline-none placeholder:text-[#e9bcb6]/40"
              />
            </div>

            {/* Form Field 3: Rating Slider Input */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="film-rating-range"
                  className="text-[12px] font-bold text-[#e1e1f2] flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[#feb700] text-[15px]">star</span>
                  <span>تقييمك للعمل</span>
                </label>
                <span className="text-[12px] font-black text-[#feb700] tabular-nums">
                  {formRating} / 10
                </span>
              </div>
              <input
                id="film-rating-range"
                name="rating"
                type="range"
                min="1"
                max="10"
                step="1"
                value={formRating}
                onChange={(e) => setFormRating(Number(e.target.value))}
                className="w-full accent-[#e50914] cursor-pointer h-2 bg-[#272936] rounded-lg"
              />
            </div>

            {/* Form Field 4: Critique Textarea */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="review-comment-textarea"
                className="text-[12px] font-bold text-[#e1e1f2] flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[#ffb4aa] text-[15px]">edit_note</span>
                <span>الانطباع والملاحظات النقدية</span>
              </label>
              <textarea
                id="review-comment-textarea"
                name="comment"
                required
                rows={3}
                value={formComment}
                onChange={(e) => setFormComment(e.target.value)}
                placeholder="اكتب مراجعتك السينمائية حول جودة الإخراج، أداء الممثلين، والموسيقى..."
                className="cinema-input-shell w-full text-[#e1e1f2] text-[13px] font-medium rounded-xl p-3 focus:outline-none placeholder:text-[#e9bcb6]/40 resize-none"
              />
            </div>

            {/* Submit & Reset Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                id="submit-review-btn"
                type="submit"
                disabled={isSubmitting}
                className="cinema-btn-primary flex-1 py-2.5 rounded-xl font-black text-[13px] flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
                <span>{isSubmitting ? 'جاري النشر...' : 'إرسال التقييم والنقد'}</span>
              </button>

              <button
                type="reset"
                onClick={() => {
                  setFormReviewerName('');
                  setFormComment('');
                }}
                className="px-4 py-2.5 rounded-xl bg-[#272936] hover:bg-[#323441] text-[#e9bcb6] hover:text-[#e1e1f2] font-bold text-[12px] transition-colors cursor-pointer"
              >
                مسح
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};
