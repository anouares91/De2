import React, { useState } from 'react';
import { DramaWork } from '../types';

interface WatchlistScreenProps {
  works: DramaWork[];
  onPlayWork: (workId: string) => void;
  onToggleWatchlist: (workId: string) => void;
  onToast: (msg: string) => void;
}

export const WatchlistScreen: React.FC<WatchlistScreenProps> = ({
  works,
  onPlayWork,
  onToggleWatchlist,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'continue' | 'saved' | 'downloads'>('all');

  const watchlistItems = works.filter((w) => w.inWatchlist);

  const filteredItems = watchlistItems.filter((w) => {
    if (activeTab === 'continue') return (w.watchedPercentage || 0) > 0;
    if (activeTab === 'downloads') return w.isDownloaded;
    if (activeTab === 'saved') return !w.watchedPercentage || w.watchedPercentage === 0;
    return true;
  });

  return (
    <div className="cinema-page-container text-[#e1e1f2]">
      {/* Page Title & Count */}
      <header className="flex items-center justify-between gap-3">
        <div className="text-start">
          <h1 className="text-[20px] sm:text-[24px] font-black text-[#e1e1f2] flex items-center gap-2">
            <span
              className="material-symbols-outlined text-[#e50914] text-[24px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              bookmark_added
            </span>
            <span>قائمتي السينمائية</span>
          </h1>
          <p className="text-[12px] sm:text-[13px] text-[#e9bcb6] mt-0.5">
            {watchlistItems.length} أعمال محفوظة للمشاهدة بدون إعلانات
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToast('تم فرز قائمتك حسب آخر ما شاهدت')}
          className="px-3.5 py-2 rounded-full bg-[#272936] text-[#e9bcb6] hover:text-[#e1e1f2] transition-colors border border-[#323441] flex items-center gap-1.5 text-[12px] font-bold cursor-pointer shrink-0"
          title="ترتيب القائمة"
        >
          <span className="material-symbols-outlined text-[18px]">swap_vert</span>
          <span className="hidden sm:inline">فرز القائمة</span>
        </button>
      </header>

      {/* Filter Tabs */}
      <div className="flex flex-wrap sm:flex-nowrap gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'all', label: `الكل (${watchlistItems.length})` },
          { id: 'continue', label: 'جارية المشاهدة' },
          { id: 'saved', label: 'محفوظة لاحقاً' },
          { id: 'downloads', label: 'تنزيلات أوفلاين' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-full text-[11px] font-black shrink-0 transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'cinema-btn-primary'
                  : 'bg-[#191b27] text-[#e9bcb6] hover:bg-[#272936] border border-[#272936]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Responsive Watchlist Grid (1 col mobile, 2 cols tablet/desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((work) => (
          <article
            key={work.id}
            className="cinema-poster-card flex rounded-2xl overflow-hidden p-3.5 gap-3.5 group"
          >
            {/* Poster Thumbnail */}
            <div className="relative w-24 sm:w-28 h-32 sm:h-36 rounded-xl overflow-hidden shrink-0 bg-[#0b0d19]">
              <img
                src={work.posterUrl}
                alt={work.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button
                type="button"
                aria-label={`تشغيل ${work.title}`}
                onClick={() => onPlayWork(work.id)}
                className="absolute inset-0 bg-black/40 flex items-center justify-center text-[#fff7f6] hover:bg-black/20 transition-colors cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[30px] drop-shadow-md text-[#e50914]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  play_circle
                </span>
              </button>

              {work.isDownloaded && (
                <span
                  className="absolute bottom-1.5 end-1.5 w-6 h-6 rounded-full bg-[#323441] text-[#ffb4aa] flex items-center justify-center text-[11px] shadow"
                  title="متاح للمشاهدة بدون إنترنت"
                >
                  <span className="material-symbols-outlined text-[14px]">download_done</span>
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between flex-1 text-start min-w-0">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded bg-[#e50914]/20 text-[#ffb4aa] text-[10px] font-black truncate">
                    {work.tag}
                  </span>
                  <div className="flex items-center gap-1 text-[#feb700] text-[11px] font-bold shrink-0 tabular-nums">
                    <span
                      className="material-symbols-outlined text-[13px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span>{work.rating}</span>
                  </div>
                </div>

                <h2 className="text-[16px] font-bold text-[#e1e1f2] truncate">{work.title}</h2>
                <span className="text-[12px] text-[#e9bcb6] block mt-0.5">
                  {work.category} · {work.episodesCount} حلقة
                </span>
              </div>

              {/* Progress bar if ongoing */}
              {work.watchedPercentage ? (
                <div className="flex flex-col gap-1 my-1.5">
                  <div className="w-full bg-[#323441] rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-[#e50914] h-full rounded-full"
                      style={{ width: `${work.watchedPercentage}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] text-[#e9bcb6] font-semibold tabular-nums">
                    وصلت للحلقة {work.currentEpisode || 1} ({work.watchedPercentage}%)
                  </span>
                </div>
              ) : null}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => onPlayWork(work.id)}
                  className="cinema-btn-primary px-3.5 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[15px]">play_arrow</span>
                  <span>{work.watchedPercentage ? 'استئناف' : 'بدء العرض'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onToggleWatchlist(work.id);
                    onToast(`تمت إزالة ${work.title} من قائمتك`);
                  }}
                  className="text-[12px] text-[#af8782] hover:text-[#ffb4ab] transition-colors p-1.5 rounded-lg hover:bg-[#323441]/50 cursor-pointer"
                  title="إزالة من القائمة"
                  aria-label="إزالة من القائمة"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          </article>
        ))}

        {filteredItems.length === 0 && (
          <div className="md:col-span-2 text-center py-14 flex flex-col items-center gap-2 cinema-card rounded-2xl">
            <span className="material-symbols-outlined text-[48px] text-[#af8782]">bookmark_border</span>
            <p className="text-[14px] text-[#e9bcb6]">لا توجد أعمال في هذا القسم حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
};
