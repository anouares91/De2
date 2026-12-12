import React from 'react';
import { BRAND_ASSETS } from '../data/cinemaData';
import { ScreenType, UserProfile } from '../types';

interface HeaderProps {
  currentScreen?: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  user: UserProfile;
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  isEnglish?: boolean;
  onToggleLanguage?: () => void;
  onOpenNotifications?: () => void;
  onOpenSearch?: () => void;
  onOpenCoinShop?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen = 'dashboard',
  onNavigate,
  user,
  title = 'سينما ليلية',
  subtitle = 'NOCTURNAL CINEMA',
  showBack = false,
  onBack,
  onOpenNotifications,
  onOpenSearch,
  onOpenCoinShop,
}) => {
  const [logoError, setLogoError] = React.useState(false);
  const [avatarError, setAvatarError] = React.useState(false);

  const navItems: { id: ScreenType; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: 'dashboard' },
    { id: 'explore', label: 'استكشف', icon: 'travel_explore' },
    { id: 'watchlist', label: 'قائمتي', icon: 'bookmark_added' },
    { id: 'profile', label: 'حسابي', icon: 'account_circle' },
  ];

  const renderBrandEmblem = () =>
    logoError ? (
      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#e50914] to-[#93000a] text-[#fff7f6] flex items-center justify-center shrink-0 shadow-md border border-[#ffb4aa]/30">
        <span
          className="material-symbols-outlined text-[18px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          movie
        </span>
      </span>
    ) : (
      <img
        src={BRAND_ASSETS.headerBadge}
        alt="شعار سينما ليلية"
        onError={() => setLogoError(true)}
        className="h-8 w-8 rounded-lg object-cover shrink-0 transition-transform group-hover:scale-105 border border-white/10"
      />
    );

  return (
    <header className="cinema-header-bar fixed top-0 inset-x-0 z-40 pt-safe">
      <div className="cinema-header-inner">
        {/* Zone 1: Brand or Back Navigation */}
        {showBack ? (
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              aria-label="رجوع"
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#e1e1f2] hover:bg-[#323441]/50 transition-colors shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined rtl:rotate-180 text-[22px]">arrow_back</span>
            </button>
            {renderBrandEmblem()}
            <span className="font-bold text-[16px] text-[#e1e1f2] truncate">{title}</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 shrink-0 text-start cursor-pointer group"
          >
            {renderBrandEmblem()}
            <div className="flex flex-col">
              <span className="font-black text-[17px] text-[#e1e1f2] tracking-tight leading-none whitespace-nowrap">
                {title}
              </span>
              <span className="text-[9px] font-black text-[#e9bcb6]/80 tracking-wider uppercase mt-0.5 whitespace-nowrap">
                {subtitle}
              </span>
            </div>
          </button>
        )}

        {/* Zone 2: Desktop Responsive Navigation Links (visible >= 768px via CSS media query) */}
        {!showBack && (
          <nav aria-label="التنقل الرئيسي" className="cinema-desktop-nav">
            {navItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`cinema-nav-link cursor-pointer ${
                    isActive ? 'cinema-nav-link-active' : ''
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Quick Actions & Profile */}
        <div className="flex items-center gap-2 shrink-0">
          {!showBack && (
            <>
              <button
                type="button"
                aria-label="رصيد الكوينز"
                onClick={onOpenCoinShop}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#272936]/90 hover:bg-[#323441] text-[#ffdb9d] border border-[#323441] text-[12px] font-black transition-colors cursor-pointer whitespace-nowrap"
              >
                <span
                  className="material-symbols-outlined text-[#feb700] text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  monetization_on
                </span>
                <span className="tabular-nums">{user.coins}</span>
              </button>

              <button
                type="button"
                aria-label="البحث"
                onClick={onOpenSearch || (() => onNavigate('explore'))}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  currentScreen === 'explore'
                    ? 'text-[#e50914] bg-[#e50914]/15'
                    : 'text-[#e9bcb6] hover:text-[#e1e1f2] hover:bg-[#323441]/50'
                }`}
              >
                <span className="material-symbols-outlined text-[21px]">search</span>
              </button>

              <button
                type="button"
                aria-label="الإشعارات"
                onClick={onOpenNotifications}
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#e9bcb6] hover:text-[#e1e1f2] hover:bg-[#323441]/50 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[21px]">notifications</span>
              </button>
            </>
          )}

          <button
            type="button"
            aria-label="الملف الشخصي"
            onClick={() => onNavigate('profile')}
            className="ps-0.5 flex items-center group cursor-pointer"
          >
            {avatarError ? (
              <span
                className={`w-9 h-9 rounded-full bg-[#272936] text-[#ffdb9d] text-[13px] font-black flex items-center justify-center ring-2 transition-all ${
                  currentScreen === 'profile'
                    ? 'ring-[#e50914] ring-offset-2 ring-offset-[#0b0d19]'
                    : 'ring-[#e50914]/50 group-hover:ring-[#e50914]'
                }`}
              >
                {user.name.trim().charAt(0)}
              </span>
            ) : (
              <img
                src={user.avatarUrl}
                alt={user.name}
                onError={() => setAvatarError(true)}
                className={`w-9 h-9 rounded-full object-cover ring-2 transition-all ${
                  currentScreen === 'profile'
                    ? 'ring-[#e50914] ring-offset-2 ring-offset-[#0b0d19]'
                    : 'ring-[#e50914]/50 group-hover:ring-[#e50914]'
                }`}
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
