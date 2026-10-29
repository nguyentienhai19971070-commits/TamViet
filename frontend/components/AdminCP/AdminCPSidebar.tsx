import React from 'react';
import { 
  BarChart3, FileText, FolderTree, ScrollText, 
  BookOpen, Compass, Flame, Eye, Calendar, Users, 
  Image, Volume2, UserCheck, Crown, ShoppingBag, 
  Search, Palette, Settings, History, LogOut, ArrowLeft 
} from 'lucide-react';
import { AdminUser } from '../../types';

export type AdminSection = 
  | 'DASHBOARD'
  | 'ARTICLES'
  | 'CATEGORIES'
  | 'TUVI_CONFIG'
  | 'SEO_CENTER'
  | 'MEDIA'
  | 'APPEARANCE'
  | 'VIP_PLANS'
  | 'SETTINGS'
  | 'AUDIT_LOGS';

interface AdminCPSidebarProps {
  currentSection: AdminSection;
  onSelectSection: (section: AdminSection) => void;
  adminUser: AdminUser;
  onLogout: () => void;
  onExitToSite: () => void;
}

export const AdminCPSidebar: React.FC<AdminCPSidebarProps> = ({
  currentSection,
  onSelectSection,
  adminUser,
  onLogout,
  onExitToSite
}) => {
  const menuItems: { section: AdminSection; label: string; icon: React.FC<{ className?: string }> }[] = [
    { section: 'DASHBOARD', label: 'Dashboard Tổng Quan', icon: BarChart3 },
    { section: 'ARTICLES', label: 'Quản Lý Bài Viết', icon: FileText },
    { section: 'CATEGORIES', label: 'Cấu Trúc Danh Mục', icon: FolderTree },
    { section: 'TUVI_CONFIG', label: 'Kho Tri Thức Tử Vi & Sao', icon: Compass },
    { section: 'SEO_CENTER', label: 'Trung Tâm SEO Chuyên Nghiệp', icon: Search },
    { section: 'MEDIA', label: 'Thư Viện Media & Ảnh', icon: Image },
    { section: 'APPEARANCE', label: 'Giao Diện & Thương Hiệu', icon: Palette },
    { section: 'VIP_PLANS', label: 'Bảng Giá & Gói VIP', icon: Crown },
    { section: 'SETTINGS', label: 'Cài Đặt Backend & API', icon: Settings },
    { section: 'AUDIT_LOGS', label: 'Nhật Ký Hệ Thống', icon: History }
  ];

  return (
    <aside className="w-64 bg-[#30241D] text-[#F8F4EC] border-r-2 border-[#C6A56B]/40 flex flex-col justify-between h-screen sticky top-0 font-sans z-30">
      {/* Brand Top Header */}
      <div>
        <div className="p-4 border-b border-[#C6A56B]/30 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-[#7B2428] border border-[#C6A56B] flex items-center justify-center font-bold font-title text-[#C6A56B]">
              TV
            </div>
            <div>
              <div className="font-bold font-title text-sm tracking-wide text-[#E8D4AE]">TÂM VIỆT CMS</div>
              <div className="text-[10px] text-stone-400 font-mono">/admincp • v4.3 Pro</div>
            </div>
          </div>
        </div>

        {/* Admin info badge */}
        <div className="p-3 bg-[#241a14] border-b border-[#C6A56B]/20 flex items-center space-x-2.5">
          <img
            src={adminUser.avatarUrl}
            alt={adminUser.fullName}
            className="w-8 h-8 rounded-full border border-[#C6A56B] object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-[#F8F4EC] truncate">{adminUser.fullName}</div>
            <div className="text-[10px] text-amber-300 font-mono font-bold">{adminUser.role}</div>
          </div>
        </div>

        {/* Navigation items */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-220px)]">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.section;
            return (
              <button
                key={item.section}
                onClick={() => onSelectSection(item.section)}
                className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                  isActive
                    ? 'bg-[#7B2428] text-white border border-[#C6A56B] font-bold shadow-md'
                    : 'text-stone-300 hover:bg-[#443126] hover:text-[#C6A56B]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C6A56B]' : 'text-stone-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer controls */}
      <div className="p-3 border-t border-[#C6A56B]/30 space-y-1.5 bg-[#241a14]">
        <button
          onClick={onExitToSite}
          className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-semibold text-stone-300 hover:bg-[#443126] hover:text-white transition"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#C6A56B]" />
          <span>Về tamviet.com</span>
        </button>

        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:bg-rose-950/60 transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Đăng Xuất Khỏi AdminCP</span>
        </button>
      </div>
    </aside>
  );
};
