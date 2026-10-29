import React, { useState } from 'react';
import { ActiveTab, UserProfile, SiteAppearanceConfig } from '../types';
import { AuthModal } from './AuthModal';
import { 
  Sparkles, Compass, Flame, Eye, Navigation, Coins, Calendar, 
  BookOpen, ScrollText, Users, Crown, User, ShieldCheck, Menu, X, PhoneCall, LogIn, LogOut 
} from 'lucide-react';
import { userService } from '../services/userService';

interface HeaderProps {
  currentTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  currentUser: UserProfile;
  appearanceConfig?: SiteAppearanceConfig;
}

const TAB_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  [ActiveTab.HOME]: Sparkles,
  [ActiveTab.TUVI]: Compass,
  [ActiveTab.BATTU]: Flame,
  [ActiveTab.PHONGTHUY]: Eye,
  [ActiveTab.LABAN]: Navigation,
  [ActiveTab.KINHDICH]: Coins,
  [ActiveTab.LICH]: Calendar,
  [ActiveTab.VANKHAN]: ScrollText,
  [ActiveTab.GIAPHA]: Users,
  [ActiveTab.BACHKHOA]: BookOpen,
  [ActiveTab.PRICING]: Crown
};

export const Header: React.FC<HeaderProps> = ({ 
  currentTab, 
  onSelectTab, 
  currentUser,
  appearanceConfig 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const siteName = appearanceConfig?.siteName || 'TÂM VIỆT';
  const siteInitials = appearanceConfig?.siteLogoInitials || 'TV';
  const siteSlogan = appearanceConfig?.siteSlogan || 'Vận Mệnh & Bản Sắc Truyền Thống';
  const topAnnouncement = appearanceConfig?.topAnnouncement || 'Gìn Giữ Tinh Hoa Văn Hóa Việt – Phụng Sự Tâm Linh Thuần Khiết';
  const hotline = appearanceConfig?.hotline || '1900 8866';

  const navItems = appearanceConfig?.headerNavItems
    ? appearanceConfig.headerNavItems.filter(item => item.enabled)
    : [
        { tab: ActiveTab.HOME, label: 'Trang Chủ', enabled: true },
        { tab: ActiveTab.TUVI, label: 'Tử Vi', enabled: true },
        { tab: ActiveTab.BATTU, label: 'Bát Tự', enabled: true },
        { tab: ActiveTab.PHONGTHUY, label: 'Phong Thủy', enabled: true },
        { tab: ActiveTab.LABAN, label: 'La Bàn 24 Sơn', enabled: true },
        { tab: ActiveTab.KINHDICH, label: 'Kinh Dịch', enabled: true },
        { tab: ActiveTab.LICH, label: 'Lịch Vạn Niên', enabled: true },
        { tab: ActiveTab.VANKHAN, label: 'Văn Khấn', enabled: true },
        { tab: ActiveTab.GIAPHA, label: 'Gia Phả Số', enabled: true },
        { tab: ActiveTab.BACHKHOA, label: 'Bách Khoa', enabled: true },
        { tab: ActiveTab.PRICING, label: 'Bảng Giá VIP', enabled: true }
      ];

  return (
    <header className="sticky top-0 z-50 bg-[#7B2428] text-[#F8F4EC] border-b-2 border-[#C6A56B]/60 shadow-lg font-sans">
      {/* Top micro bar */}
      <div className="bg-[#5C171B] px-4 py-1.5 text-xs border-b border-[#C6A56B]/20 text-[#E8D4AE] flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C6A56B] animate-pulse"></span>
            <span>{topAnnouncement}</span>
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1 hover:text-white cursor-pointer transition">
            <PhoneCall className="w-3.5 h-3.5 mr-1" />
            <span>Hotline Tôn Vinh: {hotline}</span>
          </span>
          <button 
            onClick={() => onSelectTab(ActiveTab.ADMINCP)} 
            className="text-[#E8D4AE] hover:text-[#C6A56B] flex items-center space-x-1 font-medium bg-[#7B2428]/80 px-2.5 py-0.5 rounded border border-[#C6A56B]/40 hover:bg-[#5C171B] transition shadow-sm"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>Quản Trị /admincp</span>
          </button>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div 
            onClick={() => onSelectTab(ActiveTab.HOME)} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full border-2 border-[#C6A56B] bg-[#5C171B] flex items-center justify-center shadow-md shadow-black/20 group-hover:scale-105 transition transform">
              <span className="text-[#C6A56B] font-title font-bold text-2xl tracking-tighter">
                {siteInitials}
              </span>
            </div>
            <div>
              <div className="text-2xl font-bold font-title tracking-wider text-[#F8F4EC] group-hover:text-[#C6A56B] transition">
                {siteName}
              </div>
              <div className="text-[11px] font-serif text-[#C6A56B] tracking-widest uppercase">
                {siteSlogan}
              </div>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navItems.map((item) => {
              const Icon = TAB_ICON_MAP[item.tab] || Sparkles;
              const isActive = currentTab === item.tab;
              return (
                <button
                  key={item.tab}
                  onClick={() => onSelectTab(item.tab)}
                  className={`px-2.5 py-2 rounded-md text-xs font-medium transition flex items-center space-x-1 ${
                    isActive
                      ? 'bg-[#C6A56B] text-[#30241D] font-bold shadow-sm'
                      : 'text-[#F8F4EC] hover:bg-[#5C171B] hover:text-[#C6A56B]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#30241D]' : 'text-[#C6A56B]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Account / VIP Button */}
          <div className="hidden sm:flex items-center space-x-2">
            {currentUser.isLoggedIn ? (
              <button
                onClick={() => onSelectTab(ActiveTab.ACCOUNT)}
                className="flex items-center space-x-2 bg-[#5C171B] hover:bg-[#441114] border border-[#C6A56B]/60 text-[#F8F4EC] px-3 py-1.5 rounded-full text-xs font-medium transition shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-[#C6A56B] text-[#30241D] flex items-center justify-center font-bold">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="font-semibold leading-tight text-[#E8D4AE]">{currentUser.name}</div>
                  <div className="text-[10px] text-amber-300 flex items-center">
                    <Crown className="w-2.5 h-2.5 mr-0.5 inline" />
                    {currentUser.planId === 'FREE' ? 'Khách Phổ Thông' : 'Thành Viên VIP'}
                  </div>
                </div>
              </button>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="bg-[#C6A56B] hover:bg-[#b5955a] text-[#30241D] font-bold px-4 py-2 rounded-full text-xs flex items-center space-x-1.5 shadow"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Đăng Nhập / Đồng Bộ</span>
              </button>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#E8D4AE] hover:text-white hover:bg-[#5C171B]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#5C171B] border-b border-[#C6A56B]/40 px-4 pt-2 pb-5 space-y-1">
          {navItems.map((item) => {
            const Icon = TAB_ICON_MAP[item.tab] || Sparkles;
            const isActive = currentTab === item.tab;
            return (
              <button
                key={item.tab}
                onClick={() => {
                  onSelectTab(item.tab);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
                  isActive
                    ? 'bg-[#C6A56B] text-[#30241D] font-bold'
                    : 'text-[#F8F4EC] hover:bg-[#7B2428]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#30241D]' : 'text-[#C6A56B]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-3 border-t border-[#C6A56B]/20 flex justify-between items-center">
            {currentUser.isLoggedIn ? (
              <button
                onClick={() => {
                  onSelectTab(ActiveTab.ACCOUNT);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center space-x-2 text-sm text-[#E8D4AE]"
              >
                <User className="w-4 h-4 text-[#C6A56B]" />
                <span>Hồ sơ: {currentUser.name}</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsAuthModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="text-xs bg-[#C6A56B] text-[#30241D] font-bold px-3 py-1.5 rounded"
              >
                Đăng Nhập
              </button>
            )}
            <button
              onClick={() => {
                onSelectTab(ActiveTab.ADMINCP);
                setMobileMenuOpen(false);
              }}
              className="text-xs bg-[#7B2428] px-2.5 py-1.5 rounded border border-[#C6A56B]/50 text-[#E8D4AE]"
            >
              Quản Trị /admincp
            </button>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => onSelectTab(ActiveTab.ACCOUNT)}
      />
    </header>
  );
};
