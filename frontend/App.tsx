import React, { useState, useEffect } from 'react';
import { ActiveTab, UserProfile, PlanId, AdminUser, SiteAppearanceConfig } from './types';
import { INITIAL_USER } from './services/mockDatabase';
import { INITIAL_ADMIN_USER, INITIAL_APPEARANCE_CONFIG } from './services/cmsDatabase';
import { userService } from './services/userService';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TuViModule } from './components/TuViModule';
import { BaziModule } from './components/BaziModule';
import { FengShuiModule } from './components/FengShuiModule';
import { LaBanModule } from './components/LaBanModule';
import { KinhDichModule } from './components/KinhDichModule';
import { LichModule } from './components/LichModule';
import { VanKhanModule } from './components/VanKhanModule';
import { GiaPhaModule } from './components/GiaPhaModule';
import { BachKhoaModule } from './components/BachKhoaModule';
import { PricingModule } from './components/PricingModule';
import { AccountDashboard } from './components/AccountDashboard';
import { AdminCPLogin } from './components/AdminCP/AdminCPLogin';
import { AdminCPDashboard } from './components/AdminCP/AdminCPDashboard';
import { 
  Compass, Flame, Eye, Navigation, Coins, Calendar, 
  ScrollText, Users, BookOpen, Crown, ArrowRight, ShieldCheck, Sparkles 
} from 'lucide-react';

const FEATURE_CARD_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  [ActiveTab.TUVI]: Compass,
  [ActiveTab.BATTU]: Flame,
  [ActiveTab.PHONGTHUY]: Eye,
  [ActiveTab.LABAN]: Navigation,
  [ActiveTab.KINHDICH]: Coins,
  [ActiveTab.LICH]: Calendar
};

const PILLAR_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  [ActiveTab.VANKHAN]: ScrollText,
  [ActiveTab.GIAPHA]: Users,
  [ActiveTab.BACHKHOA]: BookOpen,
  [ActiveTab.PRICING]: Crown
};

export default function App() {
  const [currentTab, setCurrentTab] = useState<ActiveTab>(ActiveTab.HOME);
  const [currentUser, setCurrentUser] = useState<UserProfile>(userService.getUser());
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  
  // Master Appearance & Layout Config
  const [appearanceConfig, setAppearanceConfig] = useState<SiteAppearanceConfig>(INITIAL_APPEARANCE_CONFIG);

  // Lắng nghe thay đổi hồ sơ cá nhân
  useEffect(() => {
    const unsubscribe = userService.subscribe(user => {
      setCurrentUser(user);
    });
    return unsubscribe;
  }, []);

  // Cập nhật hạn mức sử dụng khi người dùng thực hiện tác vụ
  const handleUpdateUsage = (type: 'astrologyReports' | 'detailedQuestions' | 'fengShuiAnalyses') => {
    setCurrentUser(prev => ({
      ...prev,
      usage: {
        ...prev.usage,
        [type]: Math.min(prev.usage[type] + 1, prev.usage[`max${type.charAt(0).toUpperCase() + type.slice(1)}` as keyof typeof prev.usage] as number)
      }
    }));
  };

  // Nâng cấp gói VIP
  const handleUpgradePlan = (planId: PlanId, billingCycle: 'monthly' | 'yearly') => {
    setCurrentUser(prev => ({
      ...prev,
      planId,
      billingCycle,
      planExpiresAt: billingCycle === 'yearly' ? '2026-03-31' : '2025-04-30',
      usage: {
        ...prev.usage,
        maxAstrologyReports: planId === PlanId.VIP_BASIC ? 3 : planId === PlanId.VIP_PRO ? 8 : 20,
        maxFengShuiAnalyses: planId === PlanId.VIP_BASIC ? 1 : planId === PlanId.VIP_PRO ? 4 : 10,
        maxDetailedQuestions: planId === PlanId.VIP_BASIC ? 10 : planId === PlanId.VIP_PRO ? 40 : 100,
        maxAudioMinutes: planId === PlanId.VIP_BASIC ? 15 : planId === PlanId.VIP_PRO ? 60 : 150
      }
    }));
  };

  // Nếu người dùng chọn vào phân hệ Quản Trị /admincp
  if (currentTab === ActiveTab.ADMINCP) {
    if (!adminUser) {
      return (
        <AdminCPLogin
          onLoginSuccess={(user) => setAdminUser(user)}
          onBackToSite={() => setCurrentTab(ActiveTab.HOME)}
        />
      );
    }
    return (
      <AdminCPDashboard
        adminUser={adminUser}
        appearanceConfig={appearanceConfig}
        onUpdateAppearanceConfig={setAppearanceConfig}
        onLogout={() => { setAdminUser(null); setCurrentTab(ActiveTab.HOME); }}
        onExitToSite={() => setCurrentTab(ActiveTab.HOME)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-[#30241D]" style={{ backgroundColor: appearanceConfig.paperColor }}>
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        currentUser={currentUser}
        appearanceConfig={appearanceConfig}
      />

      <main className="flex-1">
        {currentTab === ActiveTab.HOME && (
          <div>
            {/* Hero Section */}
            <section 
              className="text-[#F8F4EC] pt-16 pb-24 border-b-4 border-[#C6A56B] relative overflow-hidden"
              style={{ background: `linear-gradient(to bottom, ${appearanceConfig.primaryColor}, #5C171B, #30241D)` }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <div className="inline-flex items-center space-x-2 bg-[#C6A56B]/20 border border-[#C6A56B] px-4 py-1.5 rounded-full text-xs font-semibold text-[#E8D4AE] mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-[#C6A56B]" />
                  <span>{appearanceConfig.heroBadge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold font-title tracking-tight mb-6 text-[#F8F4EC]">
                  {appearanceConfig.heroHeading}
                </h1>

                <p className="max-w-3xl mx-auto text-[#E8D4AE] font-serif text-base sm:text-lg leading-relaxed mb-10">
                  {appearanceConfig.heroDescription}
                </p>

                {/* 4 Nút Hành Động Hero */}
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => setCurrentTab(appearanceConfig.heroPrimaryBtnTab)}
                    className="bg-[#C6A56B] hover:bg-[#b89559] text-[#30241D] font-bold px-6 py-3 rounded-xl shadow-lg transition transform active:scale-95 flex items-center space-x-2 text-sm"
                  >
                    <Compass className="w-4 h-4 text-[#7B2428]" />
                    <span>{appearanceConfig.heroPrimaryBtnText}</span>
                  </button>

                  <button
                    onClick={() => setCurrentTab(appearanceConfig.heroSecondaryBtnTab)}
                    className="bg-[#7B2428] hover:bg-[#681d21] text-[#F8F4EC] border-2 border-[#C6A56B] font-bold px-6 py-3 rounded-xl shadow-lg transition transform active:scale-95 flex items-center space-x-2 text-sm"
                  >
                    <Flame className="w-4 h-4 text-[#C6A56B]" />
                    <span>{appearanceConfig.heroSecondaryBtnText}</span>
                  </button>

                  <button
                    onClick={() => setCurrentTab(appearanceConfig.heroTertiaryBtnTab)}
                    className="bg-[#5C171B] hover:bg-[#441114] text-[#F8F4EC] border-2 border-[#C6A56B] font-bold px-6 py-3 rounded-xl shadow-lg transition transform active:scale-95 flex items-center space-x-2 text-sm"
                  >
                    <Navigation className="w-4 h-4 text-[#C6A56B]" />
                    <span>{appearanceConfig.heroTertiaryBtnText}</span>
                  </button>

                  <button
                    onClick={() => setCurrentTab(appearanceConfig.heroFourthBtnTab)}
                    className="bg-amber-900 hover:bg-amber-950 text-[#F8F4EC] border-2 border-[#C6A56B] font-bold px-6 py-3 rounded-xl shadow-lg transition transform active:scale-95 flex items-center space-x-2 text-sm"
                  >
                    <Coins className="w-4 h-4 text-[#C6A56B]" />
                    <span>{appearanceConfig.heroFourthBtnText}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Feature Cards Grid */}
            {appearanceConfig.showQuickCards && (
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {appearanceConfig.quickCards.filter(qc => qc.enabled).map((card) => {
                    const Icon = FEATURE_CARD_ICON_MAP[card.tab] || Compass;
                    return (
                      <div 
                        key={card.id}
                        onClick={() => setCurrentTab(card.tab)}
                        className="bg-[#FFFDF9] p-5 rounded-2xl border-2 border-[#C6A56B]/60 shadow-xl cursor-pointer hover:border-[#7B2428] transition group"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="w-10 h-10 rounded-xl bg-[#7B2428]/10 text-[#7B2428] flex items-center justify-center group-hover:scale-110 transition">
                            <Icon className="w-5 h-5 text-[#7B2428]" />
                          </div>
                          {card.badgeText && (
                            <span className="text-[10px] bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full font-bold">
                              {card.badgeText}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-bold font-title text-[#7B2428] mb-1">{card.title}</h3>
                        <p className="text-xs text-stone-600 font-serif leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Cultural Pillars Section */}
            {appearanceConfig.showValuePillars && (
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <h2 className="text-2xl sm:text-3xl font-bold font-title text-[#7B2428]">
                    {appearanceConfig.valuePillarsTitle}
                  </h2>
                  <div className="w-20 h-1 bg-[#C6A56B] mx-auto my-2.5"></div>
                  <p className="text-stone-600 font-serif text-xs sm:text-sm">
                    {appearanceConfig.valuePillarsSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
                  {appearanceConfig.valuePillars.filter(vp => vp.enabled).map((pillar) => {
                    const Icon = PILLAR_ICON_MAP[pillar.tab] || ScrollText;
                    return (
                      <div 
                        key={pillar.id}
                        onClick={() => setCurrentTab(pillar.tab)}
                        className="bg-white p-5 rounded-xl border border-stone-200 hover:border-[#C6A56B] cursor-pointer transition shadow-sm"
                      >
                        <Icon className="w-7 h-7 text-[#7B2428] mx-auto mb-2" />
                        <h4 className="font-bold font-title text-stone-900 mb-1 text-sm">{pillar.title}</h4>
                        <p className="text-xs text-stone-500 font-serif">{pillar.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}

        {currentTab === ActiveTab.TUVI && (
          <TuViModule currentUser={currentUser} onUpdateUsage={handleUpdateUsage} />
        )}

        {currentTab === ActiveTab.BATTU && (
          <BaziModule currentUser={currentUser} onUpdateUsage={handleUpdateUsage} />
        )}

        {currentTab === ActiveTab.PHONGTHUY && (
          <FengShuiModule currentUser={currentUser} onUpdateUsage={handleUpdateUsage} />
        )}

        {currentTab === ActiveTab.LABAN && <LaBanModule />}

        {currentTab === ActiveTab.KINHDICH && <KinhDichModule />}

        {currentTab === ActiveTab.LICH && <LichModule />}

        {currentTab === ActiveTab.VANKHAN && <VanKhanModule />}

        {currentTab === ActiveTab.GIAPHA && (
          <GiaPhaModule onSelectTab={setCurrentTab} />
        )}

        {currentTab === ActiveTab.BACHKHOA && <BachKhoaModule />}

        {currentTab === ActiveTab.PRICING && (
          <PricingModule currentUser={currentUser} onUpgradePlan={handleUpgradePlan} />
        )}

        {currentTab === ActiveTab.ACCOUNT && (
          <AccountDashboard currentUser={currentUser} onSelectTab={setCurrentTab} />
        )}
      </main>

      <Footer onSelectTab={setCurrentTab} appearanceConfig={appearanceConfig} />
    </div>
  );
}
