import React from 'react';
import { ActiveTab, SiteAppearanceConfig } from '../types';
import { Shield, Sparkles, BookOpen, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: ActiveTab) => void;
  appearanceConfig?: SiteAppearanceConfig;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, appearanceConfig }) => {
  const siteName = appearanceConfig?.siteName || 'TÂM VIỆT';
  const siteInitials = appearanceConfig?.siteLogoInitials || 'TV';
  const brandDesc = appearanceConfig?.footerBrandDesc || 'Nền tảng văn hóa tâm linh Việt Nam gìn giữ tinh hoa Tử Vi Đẩu Số, Bát Tự Tứ Trụ, Phong Thủy Không Gian Sống, Lịch Pháp Cổ Truyền và Văn Khấn Tín Ngưỡng Dân Gian.';
  const motto = appearanceConfig?.footerMotto || 'Thuận thiên thừa vận – Tích đức lưu quang';
  const address = appearanceConfig?.footerAddress || 'Phố Cổ Thăng Long, Hoàn Kiếm, Hà Nội';
  const hotline = appearanceConfig?.footerHotline || '1900 8866';
  const email = appearanceConfig?.footerEmail || 'hotro@tamviet.vn';
  const disclaimer = appearanceConfig?.footerDisclaimer || 'Minh bạch tôn chỉ: Nội dung số dựa trên thuật toán lịch pháp và đối sánh kho tàng văn hiến truyền thống phục vụ chiêm nghiệm văn hóa, bồi dưỡng tâm thức lương thiện.';
  const copyright = appearanceConfig?.footerCopyright || `© ${new Date().getFullYear()} TÂM VIỆT (tamviet.com). Toàn bộ bản quyền kiến trúc và thuật toán được bảo lưu.`;

  return (
    <footer className="bg-[#30241D] text-[#F8F4EC] border-t-4 border-[#C6A56B] pt-14 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-[#C6A56B] bg-[#7B2428] flex items-center justify-center">
                <span className="text-[#C6A56B] font-title font-bold text-lg">{siteInitials}</span>
              </div>
              <span className="text-xl font-bold font-title text-[#C6A56B] tracking-wider">{siteName}</span>
            </div>
            <p className="text-sm text-stone-300 font-serif leading-relaxed">
              {brandDesc}
            </p>
            <div className="text-xs text-[#C6A56B] italic font-serif">
              "{motto}"
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C6A56B] mb-4 border-b border-[#C6A56B]/30 pb-1">
              Phân Hệ Chính
            </h3>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <button onClick={() => onSelectTab(ActiveTab.TUVI)} className="hover:text-[#C6A56B] transition">
                  Lập Lá Số Tử Vi & Luận Giải
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.BATTU)} className="hover:text-[#C6A56B] transition">
                  Bát Tự – Tứ Trụ Mệnh Lý
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.PHONGTHUY)} className="hover:text-[#C6A56B] transition">
                  Phân Tích Không Gian Sống & Phong Thủy
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.LABAN)} className="hover:text-[#C6A56B] transition">
                  La Bàn Phong Thủy 24 Sơn
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.KINHDICH)} className="hover:text-[#C6A56B] transition">
                  Gieo Quẻ Kinh Dịch
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.LICH)} className="hover:text-[#C6A56B] transition">
                  Lịch Vạn Niên & Chọn Ngày Lành
                </button>
              </li>
            </ul>
          </div>

          {/* Encyclopedia & Guides */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C6A56B] mb-4 border-b border-[#C6A56B]/30 pb-1">
              Bách Khoa & Nghi Lễ
            </h3>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <button onClick={() => onSelectTab(ActiveTab.VANKHAN)} className="hover:text-[#C6A56B] transition">
                  Thư Viện Văn Khấn Cổ Truyền
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.GIAPHA)} className="hover:text-[#C6A56B] transition">
                  Gia Phả Số Dòng Họ
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.BACHKHOA)} className="hover:text-[#C6A56B] transition">
                  Nghi Lễ Thờ Cúng Tổ Tiên
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.PRICING)} className="hover:text-[#C6A56B] transition">
                  Chính Sách Hội Viên VIP
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab(ActiveTab.ADMINCP)} className="hover:text-[#C6A56B] transition">
                  Quản Trị CMS (/admincp)
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Transparency */}
          <div className="space-y-3 text-sm text-stone-300">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C6A56B] mb-4 border-b border-[#C6A56B]/30 pb-1">
              Liên Hệ & Tôn Chỉ
            </h3>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#C6A56B] flex-shrink-0" />
              <span>{address}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-[#C6A56B] flex-shrink-0" />
              <span>Tổng đài tư vấn: {hotline}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-[#C6A56B] flex-shrink-0" />
              <span>{email}</span>
            </div>
            <div className="pt-2 text-xs text-stone-400 leading-relaxed border-t border-stone-700/60 font-serif">
              {disclaimer}
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-[#C6A56B]/30 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-stone-400">
          <div>
            {copyright}
          </div>
          <div className="flex space-x-6 mt-3 md:mt-0">
            <a href="#dieu-khoan" className="hover:text-[#C6A56B]">Điều Khoản Dịch Vụ</a>
            <a href="#bao-mat" className="hover:text-[#C6A56B]">Bảo Vệ Dữ Liệu Gia Tộc</a>
            <a href="#chinh-sach" className="hover:text-[#C6A56B]">Chính Sách Hoàn Tiền</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
