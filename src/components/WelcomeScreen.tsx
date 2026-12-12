import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/cinemaData';
import { ScreenType } from '../types';

interface WelcomeScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onPlayWork?: (workId: string) => void;
  onExplore?: () => void;
  isEnglish?: boolean;
  onToggleLanguage?: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onNavigate,
  onPlayWork,
  onExplore,
  isEnglish = false,
  onToggleLanguage,
}) => {
  const [localEnglish, setLocalEnglish] = useState(isEnglish);
  const effectiveEnglish = onToggleLanguage ? isEnglish : localEnglish;

  const handleLanguageToggle = () => {
    if (onToggleLanguage) {
      onToggleLanguage();
    } else {
      setLocalEnglish((prev) => !prev);
    }
  };

  return (
    <div className="min-h-screen bg-[#11131e] text-[#e1e1f2] flex flex-col relative overflow-hidden px-4 sm:px-6 pb-8 pt-safe">
      {/* Atmospheric Glow Backdrops */}
      <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-[#e50914]/20 blur-[90px] pointer-events-none"></div>
      <div className="absolute top-1/3 -right-24 w-72 h-72 rounded-full bg-[#e11739]/15 blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-[#feb700]/10 blur-[100px] pointer-events-none"></div>

      <div className="cinema-welcome-shell relative z-10">
        {/* Top Utilities Bar: Language Switcher & VIP Badge */}
        <header className="flex items-center justify-between pt-4 mb-2">
          <div className="inline-flex items-center gap-1.5 bg-[#272936]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm border border-[#323441]/50">
            <span
              className="material-symbols-outlined text-[#ffdb9d] text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              stars
            </span>
            <span className="text-[11px] text-[#ffdb9d] font-black tracking-wider uppercase">
              VIP PREMIERE
            </span>
          </div>

          <button
            aria-label="تبديل اللغة"
            onClick={handleLanguageToggle}
            className="flex items-center gap-1.5 bg-[#272936]/90 hover:bg-[#323441] active:scale-95 transition-all px-3.5 py-1.5 rounded-full text-[#e1e1f2] shadow-sm border border-[#323441]/50 cursor-pointer"
            type="button"
          >
            <span className="material-symbols-outlined text-[#e9bcb6] text-[16px]">language</span>
            <span className="text-[12px] font-bold text-[#e1e1f2]">
              {effectiveEnglish ? 'English' : 'العربية'}
            </span>
            <span className="text-[10px] text-[#af8782] font-medium">
              / {effectiveEnglish ? 'AR' : 'EN'}
            </span>
          </button>
        </header>

        {/* Responsive Hero Split (Stacked on Mobile, 2-Column Flexbox on Tablet/Desktop) */}
        <main className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 my-auto py-4">
          {/* Brand, Headline & CTAs */}
          <section className="flex-1 flex flex-col items-center md:items-start text-center md:text-start gap-4">
            <div className="relative flex items-center justify-center p-2">
              <div className="absolute inset-0 rounded-2xl bg-[#e50914]/25 blur-xl"></div>
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#0b0d19] flex items-center justify-center shadow-2xl p-2.5 overflow-hidden border border-[#323441]/60">
                <img
                  src={BRAND_ASSETS.logoBig}
                  alt="Nocturnal Cinema Logo"
                  className="w-full h-full object-contain rounded-xl drop-shadow-md"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] text-[#ffb4aa] tracking-widest font-black uppercase">
                NOCTURNAL CINEMA
              </span>
              <h1 className="text-[30px] sm:text-[38px] font-black text-[#e1e1f2] tracking-tight leading-tight">
                {effectiveEnglish ? 'Nocturnal Cinema' : 'سينما ليلية'}
              </h1>
              <p className="text-[14px] sm:text-[15px] text-[#e9bcb6] max-w-md leading-relaxed">
                {effectiveEnglish
                  ? 'Your private cinema in one touch — stream exclusive series and vertical dramas in immersive 4K HDR.'
                  : 'عالمك السينمائي المفضل بلمسة واحدة — شاهد أحدث الإنتاجات الحصرية والدراما العمودية بجودة سينمائية غامرة.'}
              </p>
            </div>

            {/* Interactive Action Suite (CTAs) */}
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row w-full max-w-md gap-3 mt-2">
              <button
                onClick={() => onNavigate('signin')}
                className="cinema-btn-primary flex-1 h-12 px-6 rounded-full text-[13px] flex items-center justify-center gap-2 font-black tracking-wider cursor-pointer whitespace-nowrap"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">login</span>
                <span>{effectiveEnglish ? 'Sign In' : 'تسجيل الدخول'}</span>
              </button>

              <button
                onClick={() => onNavigate('signin')}
                className="flex-1 h-12 px-6 rounded-full bg-[#272936] hover:bg-[#323441] active:scale-[0.98] text-[#e1e1f2] text-[13px] flex items-center justify-center gap-2 font-black tracking-wider transition-all duration-200 border border-[#323441]/50 cursor-pointer whitespace-nowrap"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px] text-[#ffdb9d]">person_add</span>
                <span>{effectiveEnglish ? 'Create Account' : 'إنشاء حساب جديد'}</span>
              </button>
            </div>

            <button
              onClick={() => (onExplore ? onExplore() : onNavigate('dashboard'))}
              className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full text-[#e9bcb6] hover:text-[#e1e1f2] transition-colors text-[14px] font-medium cursor-pointer"
              type="button"
            >
              <span>{effectiveEnglish ? 'Explore free as guest' : 'تصفح العروض كضيف مجاناً'}</span>
              <span className="material-symbols-outlined text-[16px] rtl:rotate-180">arrow_forward</span>
            </button>
          </section>

          {/* Right/End Showcase Column: Highlights + Teaser Posters */}
          <section className="flex-1 flex flex-col gap-4 w-full max-w-lg mx-auto md:mx-0">
            {/* Curated Highlights Strip */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="cinema-stat-card flex flex-col items-center text-center p-3.5 rounded-xl">
                <div className="w-9 h-9 rounded-full bg-[#323441] flex items-center justify-center mb-2 text-[#ffb4aa]">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    high_quality
                  </span>
                </div>
                <span className="text-[13px] font-bold text-[#e1e1f2] leading-snug">دقة 4K فائقة</span>
                <span className="text-[10px] text-[#af8782] mt-0.5">Ultra HD HDR</span>
              </div>

              <div className="cinema-stat-card flex flex-col items-center text-center p-3.5 rounded-xl">
                <div className="w-9 h-9 rounded-full bg-[#323441] flex items-center justify-center mb-2 text-[#ffdb9d]">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    block
                  </span>
                </div>
                <span className="text-[13px] font-bold text-[#e1e1f2] leading-snug">بدون إعلانات</span>
                <span className="text-[10px] text-[#af8782] mt-0.5">مشاهدة متواصلة</span>
              </div>

              <div className="cinema-stat-card flex flex-col items-center text-center p-3.5 rounded-xl">
                <div className="w-9 h-9 rounded-full bg-[#323441] flex items-center justify-center mb-2 text-[#ffb4aa]">
                  <span className="material-symbols-outlined text-[20px]">download_for_offline</span>
                </div>
                <span className="text-[13px] font-bold text-[#e1e1f2] leading-snug">تحميل أوفلاين</span>
                <span className="text-[10px] text-[#af8782] mt-0.5">شاهد بلا إنترنت</span>
              </div>
            </div>

            {/* Visual Teaser Cards */}
            <div className="cinema-card rounded-2xl p-3.5 flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-black text-[#af8782] tracking-wider uppercase">
                  عروض الليلة الحصرية
                </span>
                <div className="flex items-center gap-1 text-[#ffdb9d]">
                  <span
                    className="material-symbols-outlined text-[14px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    bolt
                  </span>
                  <span className="text-[10px] font-black">عرض مستمر</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => onPlayWork?.('asrar-baad-layl')}
                  className="relative h-36 sm:h-44 rounded-xl overflow-hidden bg-[#191b27] shadow-md group cursor-pointer border border-[#272936]/50"
                >
                  <img
                    src={BRAND_ASSETS.midnightSecretsVertical}
                    alt="أسرار ما بعد منتصف الليل"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d19] via-[#0b0d19]/40 to-transparent flex flex-col justify-end p-3 text-start">
                    <span className="text-[10px] text-[#ffb4aa] font-black">أصلي · حلقة جديدة</span>
                    <span className="font-bold text-[14px] text-[#e1e1f2] truncate">أسرار منتصف الليل</span>
                  </div>
                </div>

                <div
                  onClick={() => onPlayWork?.('matraqat-muntasaf-al-layl')}
                  className="relative h-36 sm:h-44 rounded-xl overflow-hidden bg-[#191b27] shadow-md group cursor-pointer border border-[#272936]/50"
                >
                  <img
                    src={BRAND_ASSETS.hammerTheatricalWide}
                    alt="مطرقة منتصف الليل"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d19] via-[#0b0d19]/40 to-transparent flex flex-col justify-end p-3 text-start">
                    <span className="text-[10px] text-[#ffdb9d] font-black">الأكثر بحثاً ★ 9.9</span>
                    <span className="font-bold text-[14px] text-[#e1e1f2] truncate">مطرقة منتصف الليل</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer Microcopy */}
        <footer className="text-center mt-4 pt-2">
          <p className="text-[11px] text-[#af8782] leading-tight">
            بالاستمرار، أنت توافق على شروط الخدمة وسياسة الخصوصية لمنصة Nocturnal Cinema.
          </p>
        </footer>
      </div>
    </div>
  );
};
