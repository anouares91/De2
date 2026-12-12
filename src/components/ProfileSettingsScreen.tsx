import React, { useState } from 'react';
import { UserProfile, ScreenType } from '../types';

interface ProfileSettingsScreenProps {
  user: UserProfile;
  onNavigate: (screen: ScreenType) => void;
  onOpenCoinShop: () => void;
  onLogout: () => void;
  onToast: (msg: string) => void;
}

export const ProfileSettingsScreen: React.FC<ProfileSettingsScreenProps> = ({
  user,
  onNavigate: _onNavigate,
  onOpenCoinShop,
  onLogout,
  onToast,
}) => {
  const [smartWifiDownload, setSmartWifiDownload] = useState(true);
  const [autoplayNext, setAutoplayNext] = useState(true);
  const [biometricLogin, setBiometricLogin] = useState(true);
  const [midnightAlerts, setMidnightAlerts] = useState(true);
  const [maturityLevel, setMaturityLevel] = useState('+18 (شامل)');
  const [avatarError, setAvatarError] = useState(false);

  const cycleMaturity = () => {
    const levels = ['+18 (شامل)', '+16 (يافعين)', '+13 (عائلي)'];
    const next = levels[(levels.indexOf(maturityLevel) + 1) % levels.length];
    setMaturityLevel(next);
    onToast(`تم تعيين تصنيف المحتوى إلى: ${next}`);
  };

  return (
    <div className="cinema-page-container text-[#e1e1f2]">
      <div className="cinema-flex-split">
        {/* Left/Start Column on Desktop: User Profile, VIP Pass & Stats */}
        <section className="cinema-flex-aside flex flex-col gap-5">
          <div className="cinema-card rounded-2xl p-5 flex flex-col items-center text-center">
            {/* Avatar Wrapper with Ambient Glow */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#e50914] via-[#e11739] to-[#feb700] opacity-40 blur-md group-hover:opacity-75 transition-opacity"></div>
              <div className="relative w-24 h-24 rounded-full overflow-hidden bg-[#272936] shadow-2xl border-2 border-[#ffb4aa]/40 flex items-center justify-center">
                {avatarError ? (
                  <span className="text-[28px] font-black text-[#ffdb9d]">
                    {user.name.trim().charAt(0)}
                  </span>
                ) : (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    onError={() => setAvatarError(true)}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <button
                type="button"
                aria-label="تعديل الصورة"
                onClick={() => onToast('تغيير صورة الملف الشخصي متاح للمشتركين المعتمدين')}
                className="absolute bottom-0 start-0 w-8 h-8 rounded-full bg-[#e50914] text-[#fff7f6] flex items-center justify-center shadow-lg transition-transform active:scale-95 border border-[#0b0d19] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">photo_camera</span>
              </button>
            </div>

            {/* User Details & Verified Badge */}
            <div className="mt-3 flex flex-col items-center">
              <div className="flex items-center gap-1.5">
                <h1 className="text-[22px] font-black text-[#e1e1f2]">{user.name}</h1>
                <span
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#feb700] text-[#4a3200]"
                  title="ناقد ومقيّم سينمائي موثق"
                >
                  <span
                    className="material-symbols-outlined text-[14px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                </span>
              </div>
              <span className="text-[12px] text-[#ffdb9d] font-bold mt-0.5">{user.role}</span>
              <p className="text-[12px] text-[#e9bcb6] mt-1 flex items-center gap-2 flex-wrap justify-center">
                <span>{user.email}</span>
                <span aria-hidden="true">·</span>
                <span>عضو منذ {user.memberSince}</span>
              </p>
            </div>

            {/* VIP Platinum Pass Banner */}
            <div className="w-full mt-5 rounded-xl bg-gradient-to-b from-[#272936] to-[#1d1f2b] p-4 shadow-xl relative overflow-hidden text-start border border-[#323441]">
              <div className="absolute -top-12 -end-12 w-32 h-32 rounded-full bg-[#feb700]/10 blur-2xl pointer-events-none"></div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#feb700]/15 flex items-center justify-center text-[#feb700] shadow-inner border border-[#feb700]/30 shrink-0">
                    <span
                      className="material-symbols-outlined text-[22px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      workspace_premium
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[14px] font-black text-[#ffdea8] block truncate">
                      {user.vipTier}
                    </span>
                    <span className="text-[11px] text-[#e9bcb6] block mt-0.5">
                      تجديد تلقائي: {user.vipRenewalDate}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[#feb700] text-[#4a3200] shrink-0">
                  نشط
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 mt-3 text-[11px] text-[#ffdb9d] font-bold">
                <span>جودة 4K HDR</span>
                <span aria-hidden="true">·</span>
                <span>4 أجهزة متزامنة</span>
                <span aria-hidden="true">·</span>
                <span>بدون إعلانات</span>
              </div>

              <div className="mt-3 flex flex-col gap-1">
                <div className="flex justify-between items-center text-[10px] font-black text-[#e9bcb6]">
                  <span>نقاط الولاء للترقية السنوية</span>
                  <span className="text-[#ffdb9d] font-bold tabular-nums">
                    {user.loyaltyXp.toLocaleString()} / {user.loyaltyTargetXp.toLocaleString()} XP
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#323441] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#feb700] to-[#e50914]"
                    style={{ width: `${(user.loyaltyXp / user.loyaltyTargetXp) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="mt-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenCoinShop}
                  className="cinema-btn-gold w-full py-2.5 px-4 rounded-full text-[12px] font-black flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">stars</span>
                  <span>ترقية أو إدارة الاشتراك</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid (3 columns) */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="cinema-stat-card flex flex-col justify-between p-3.5 rounded-xl">
              <div className="flex items-center justify-between text-[#ffdb9d]">
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  monetization_on
                </span>
                <button
                  type="button"
                  onClick={onOpenCoinShop}
                  className="w-6 h-6 rounded-full bg-[#272936] text-[#ffdb9d] flex items-center justify-center hover:bg-[#ffdb9d] hover:text-[#412d00] transition-colors cursor-pointer"
                  title="شحن الرصيد"
                  aria-label="شحن الرصيد"
                >
                  <span className="material-symbols-outlined text-[14px]">add</span>
                </button>
              </div>
              <div className="mt-3 text-start">
                <div className="text-[22px] font-black text-[#e1e1f2] leading-tight tabular-nums">
                  {user.coins}
                </div>
                <span className="text-[10px] font-black text-[#e9bcb6] block mt-0.5">
                  كوينز سينمائي
                </span>
              </div>
            </div>

            <div className="cinema-stat-card flex flex-col justify-between p-3.5 rounded-xl">
              <div className="text-[#ffb4aa]">
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  task_alt
                </span>
              </div>
              <div className="mt-3 text-start">
                <div className="text-[22px] font-black text-[#e1e1f2] leading-tight tabular-nums">
                  {user.completedSeriesCount}
                </div>
                <span className="text-[10px] font-black text-[#e9bcb6] block mt-0.5">
                  مسلسلاً مكتملاً
                </span>
              </div>
            </div>

            <div className="cinema-stat-card flex flex-col justify-between p-3.5 rounded-xl">
              <div className="text-[#ffb3b2]">
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  timer
                </span>
              </div>
              <div className="mt-3 text-start">
                <div className="text-[22px] font-black text-[#e1e1f2] leading-tight tabular-nums">
                  {user.watchHoursThisMonth}
                </div>
                <span className="text-[10px] font-black text-[#e9bcb6] block mt-0.5">
                  ساعة هذا الشهر
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Right/End Column on Desktop: Preferences, Security & Footer Actions */}
        <section className="cinema-flex-main flex flex-col gap-5">
          {/* Group 1: Viewing & Content Preferences */}
          <div className="flex flex-col gap-2">
            <h2 className="text-[12px] font-black text-[#e9bcb6] px-1">
              تفضيلات المشاهدة والمحتوى
            </h2>
            <div className="cinema-card rounded-2xl overflow-hidden flex flex-col divide-y divide-[#272936]">
              <button
                type="button"
                onClick={cycleMaturity}
                className="w-full flex items-center justify-between p-3.5 hover:bg-[#272936]/50 transition-colors text-start cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#ffb4aa]">
                    <span className="material-symbols-outlined text-[20px]">explicit</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">
                      تصنيف ونضج المحتوى
                    </span>
                    <span className="text-[12px] text-[#e9bcb6]">التحكم الأبوي وقيود الأعمار</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-[#e11739] text-[#fff7f6] text-[11px] font-black">
                    {maturityLevel}
                  </span>
                  <span className="material-symbols-outlined text-[18px] text-[#af8782]">
                    chevron_left
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onToast('اللغة الحالية: العربية مع ترجمة سينمائية مدبلجة')}
                className="w-full flex items-center justify-between p-3.5 hover:bg-[#272936]/50 transition-colors text-start cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#ffdb9d]">
                    <span className="material-symbols-outlined text-[20px]">translate</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">
                      لغة العرض والترجمة
                    </span>
                    <span className="text-[12px] text-[#e9bcb6]">
                      العربية (مع ترجمة تلقائية ملهمة)
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px] text-[#af8782]">
                  chevron_left
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToast('الجودة محددة على 4K Ultra HD كخيار افتراضي فائق')}
                className="w-full flex items-center justify-between p-3.5 hover:bg-[#272936]/50 transition-colors text-start cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#ffdad5]">
                    <span className="material-symbols-outlined text-[20px]">high_res</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">
                      جودة البث الافتراضية
                    </span>
                    <span className="text-[12px] text-[#e9bcb6]">4K Ultra HD (تلقائي ذكي)</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px] text-[#af8782]">
                  chevron_left
                </span>
              </button>

              <div className="flex items-center justify-between p-3.5">
                <div className="flex items-center gap-3 text-start">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#e9bcb6]">
                    <span className="material-symbols-outlined text-[20px]">wifi</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">
                      التنزيل الذكي عبر Wi-Fi فقط
                    </span>
                    <span className="text-[12px] text-[#e9bcb6]">حفظ باقة بيانات الجوال تلقائياً</span>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={smartWifiDownload}
                  aria-label="التنزيل الذكي عبر Wi-Fi فقط"
                  onClick={() => {
                    setSmartWifiDownload(!smartWifiDownload);
                    onToast(!smartWifiDownload ? 'تم تفعيل التنزيل عبر Wi-Fi' : 'تم السماح بالتنزيل عبر البيانات');
                  }}
                  className={`w-11 h-6 rounded-full relative transition-colors cursor-pointer shrink-0 ${
                    smartWifiDownload ? 'bg-[#e50914]' : 'bg-[#323441]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 bg-[#fff7f6] rounded-full absolute top-0.5 transition-transform duration-200 shadow-sm ${
                      smartWifiDownload ? 'start-1' : 'start-5'
                    }`}
                  ></span>
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5">
                <div className="flex items-center gap-3 text-start">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#e9bcb6]">
                    <span className="material-symbols-outlined text-[20px]">queue_play_next</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">
                      التشغيل التلقائي للحلقة التالية
                    </span>
                    <span className="text-[12px] text-[#e9bcb6]">انتقال سينمائي سلس بدون توقف</span>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={autoplayNext}
                  aria-label="التشغيل التلقائي للحلقة التالية"
                  onClick={() => {
                    setAutoplayNext(!autoplayNext);
                    onToast(!autoplayNext ? 'تم تفعيل التشغيل التلقائي' : 'تم تعطيل التشغيل التلقائي');
                  }}
                  className={`w-11 h-6 rounded-full relative transition-colors cursor-pointer shrink-0 ${
                    autoplayNext ? 'bg-[#e50914]' : 'bg-[#323441]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 bg-[#fff7f6] rounded-full absolute top-0.5 transition-transform duration-200 shadow-sm ${
                      autoplayNext ? 'start-1' : 'start-5'
                    }`}
                  ></span>
                </button>
              </div>
            </div>
          </div>

          {/* Group 2: Security & Devices */}
          <div className="flex flex-col gap-2">
            <h2 className="text-[12px] font-black text-[#e9bcb6] px-1">
              أمان الحساب والبيانات
            </h2>
            <div className="cinema-card rounded-2xl overflow-hidden flex flex-col divide-y divide-[#272936]">
              <button
                type="button"
                onClick={() => onToast('الأجهزة المتصلة: Apple TV 4K (غرفة المعيشة), iPhone 15 Pro, iPad Air')}
                className="w-full flex items-center justify-between p-3.5 hover:bg-[#272936]/50 transition-colors text-start cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#e9bcb6]">
                    <span className="material-symbols-outlined text-[20px]">devices_other</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">الأجهزة المتصلة</span>
                    <span className="text-[12px] text-[#e9bcb6]">
                      3 أجهزة نشطة (Apple TV, iPhone, iPad)
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[#ffb4aa] text-[11px] font-black">
                  <span>إدارة</span>
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                </div>
              </button>

              <div className="flex items-center justify-between p-3.5">
                <div className="flex items-center gap-3 text-start">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#e9bcb6]">
                    <span className="material-symbols-outlined text-[20px]">fingerprint</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">
                      تسجيل الدخول البيومتري
                    </span>
                    <span className="text-[12px] text-[#e9bcb6]">
                      Face ID / بصمة الإصبع للفتح السريع
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={biometricLogin}
                  aria-label="تسجيل الدخول البيومتري"
                  onClick={() => {
                    setBiometricLogin(!biometricLogin);
                    onToast(!biometricLogin ? 'تم تفعيل التوثيق البيومتري' : 'تم تعطيل التوثيق البيومتري');
                  }}
                  className={`w-11 h-6 rounded-full relative transition-colors cursor-pointer shrink-0 ${
                    biometricLogin ? 'bg-[#e50914]' : 'bg-[#323441]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 bg-[#fff7f6] rounded-full absolute top-0.5 transition-transform duration-200 shadow-sm ${
                      biometricLogin ? 'start-1' : 'start-5'
                    }`}
                  ></span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToast('أمان الحساب: كلمة المرور قوية ومشفرة بمصادقة ثنائية')}
                className="w-full flex items-center justify-between p-3.5 hover:bg-[#272936]/50 transition-colors text-start cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#e9bcb6]">
                    <span className="material-symbols-outlined text-[20px]">shield</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">كلمة المرور والأمان</span>
                    <span className="text-[12px] text-[#e9bcb6]">تم التحديث منذ شهرين · حماية عالية</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px] text-[#af8782]">
                  chevron_left
                </span>
              </button>
            </div>
          </div>

          {/* Group 3: Notifications & Rewards */}
          <div className="flex flex-col gap-2">
            <h2 className="text-[12px] font-black text-[#e9bcb6] px-1">
              الإشعارات والمكافآت
            </h2>
            <div className="cinema-card rounded-2xl overflow-hidden flex flex-col divide-y divide-[#272936]">
              <div className="flex items-center justify-between p-3.5">
                <div className="flex items-center gap-3 text-start">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#ffb4aa]">
                    <span className="material-symbols-outlined text-[20px]">notifications_active</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">
                      حلقات منتصف الليل والعروض الأولى
                    </span>
                    <span className="text-[12px] text-[#e9bcb6]">
                      تنبيهات فورية عند صدور فصول جديدة
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={midnightAlerts}
                  aria-label="حلقات منتصف الليل والعروض الأولى"
                  onClick={() => {
                    setMidnightAlerts(!midnightAlerts);
                    onToast(!midnightAlerts ? 'تم تفعيل تنبيهات منتصف الليل' : 'تم تعطيل التنبيهات');
                  }}
                  className={`w-11 h-6 rounded-full relative transition-colors cursor-pointer shrink-0 ${
                    midnightAlerts ? 'bg-[#e50914]' : 'bg-[#323441]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 bg-[#fff7f6] rounded-full absolute top-0.5 transition-transform duration-200 shadow-sm ${
                      midnightAlerts ? 'start-1' : 'start-5'
                    }`}
                  ></span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onOpenCoinShop();
                  onToast('شارك كود الدعوة الخاص بك واحصل على 100 كوينز!');
                }}
                className="w-full flex items-center justify-between p-3.5 hover:bg-[#272936]/50 transition-colors text-start cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#272936] flex items-center justify-center text-[#feb700]">
                    <span className="material-symbols-outlined text-[20px]">card_giftcard</span>
                  </div>
                  <div>
                    <span className="text-[14px] font-bold text-[#e1e1f2] block">
                      دعوة الأصدقاء ومكافآت المشاهدة
                    </span>
                    <span className="text-[12px] text-[#ffdb9d]">احصل على 100 كوينز مجاناً لكل دعوة</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px] text-[#af8782]">
                  chevron_left
                </span>
              </button>
            </div>
          </div>

          {/* Footer Actions */}
          <footer className="flex flex-col sm:flex-row gap-3 mt-1">
            <button
              type="button"
              onClick={() => onToast('المحادثة المباشرة مع المستشار السينمائي جارية الآن...')}
              className="flex-1 py-3 px-4 rounded-full bg-[#1d1f2b] hover:bg-[#272936] text-[#e1e1f2] font-bold text-[13px] flex items-center justify-center gap-2 transition-colors border border-[#272936] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px] text-[#ffb4aa]">
                support_agent
              </span>
              <span>الدعم الفني المباشر (24/7)</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="flex-1 py-3 px-4 rounded-full bg-[#93000a]/30 hover:bg-[#93000a]/50 text-[#ffb4ab] font-bold text-[13px] flex items-center justify-center gap-2 transition-colors border border-[#93000a]/40 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
              <span>تسجيل الخروج</span>
            </button>
          </footer>
        </section>
      </div>
    </div>
  );
};
