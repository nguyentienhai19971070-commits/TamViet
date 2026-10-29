import React, { useState } from 'react';
import { 
  Palette, Save, CheckCircle2, Eye, LayoutTemplate, 
  Menu, Compass, PhoneCall, Globe, Check, AlertCircle, 
  Plus, Trash2, ArrowUp, ArrowDown 
} from 'lucide-react';
import { SiteAppearanceConfig, ActiveTab } from '../../types';

interface AppearanceManagerProps {
  config: SiteAppearanceConfig;
  onSaveConfig: (newConfig: SiteAppearanceConfig) => void;
}

export const AppearanceManager: React.FC<AppearanceManagerProps> = ({
  config,
  onSaveConfig
}) => {
  const [formData, setFormData] = useState<SiteAppearanceConfig>(config);
  const [activeTab, setActiveTab] = useState<'HEADER' | 'HERO' | 'BODY' | 'FOOTER' | 'THEME'>('HEADER');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleToggleNav = (index: number) => {
    const updated = [...formData.headerNavItems];
    updated[index].enabled = !updated[index].enabled;
    setFormData({ ...formData, headerNavItems: updated });
  };

  const handleUpdateNavLabel = (index: number, label: string) => {
    const updated = [...formData.headerNavItems];
    updated[index].label = label;
    setFormData({ ...formData, headerNavItems: updated });
  };

  const handleToggleQuickCard = (index: number) => {
    const updated = [...formData.quickCards];
    updated[index].enabled = !updated[index].enabled;
    setFormData({ ...formData, quickCards: updated });
  };

  const handleUpdateQuickCard = (index: number, title: string, desc: string, badge?: string) => {
    const updated = [...formData.quickCards];
    updated[index].title = title;
    updated[index].desc = desc;
    if (badge !== undefined) updated[index].badgeText = badge;
    setFormData({ ...formData, quickCards: updated });
  };

  const handleTogglePillar = (index: number) => {
    const updated = [...formData.valuePillars];
    updated[index].enabled = !updated[index].enabled;
    setFormData({ ...formData, valuePillars: updated });
  };

  const handleUpdatePillar = (index: number, title: string, desc: string) => {
    const updated = [...formData.valuePillars];
    updated[index].title = title;
    updated[index].desc = desc;
    setFormData({ ...formData, valuePillars: updated });
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Banner */}
      <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm flex flex-wrap justify-between items-center gap-3">
        <div>
          <h3 className="font-bold font-title text-[#7B2428] text-xl">
            TÙY BIẾN TOÀN BỘ BỐ CỤC & NỘI DUNG GIAO DIỆN
          </h3>
          <p className="text-xs text-stone-500 font-serif mt-1">
            Chỉnh sửa trực quan từ Header, thanh thông báo, Hero, các thẻ tính năng trang chủ đến Footer mà không cần sửa mã nguồn.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex flex-wrap bg-stone-100 p-1 rounded-xl text-xs font-bold border border-stone-200">
          <button
            type="button"
            onClick={() => setActiveTab('HEADER')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'HEADER' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            Header & Menu
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('HERO')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'HERO' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            Hero & Khẩu Hiệu
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('BODY')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'BODY' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            Thẻ Tính Năng & Giá Trị
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('FOOTER')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'FOOTER' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            Footer & Liên Hệ
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('THEME')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'THEME' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            Màu Sắc Thương Hiệu
          </button>
        </div>
      </div>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Đã cập nhật toàn bộ bố cục website và xuất bản trực tiếp lên trang chủ!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* TAB 1: HEADER & MENU */}
        {activeTab === 'HEADER' && (
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm space-y-5 text-xs font-serif">
            <h4 className="font-bold font-title text-[#7B2428] text-base border-b border-stone-200 pb-2">
              1. Cấu Hình Header & Thanh Tiêu Đề
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Tên Thương Hiệu (Brand Logo Name)</label>
                <input
                  type="text"
                  value={formData.siteName}
                  onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Ký Hiệu Logo Tròn (2 ký tự)</label>
                <input
                  type="text"
                  maxLength={4}
                  value={formData.siteLogoInitials}
                  onChange={(e) => setFormData({ ...formData, siteLogoInitials: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-title font-bold text-center"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Khẩu Hiệu Dưới Logo</label>
                <input
                  type="text"
                  value={formData.siteSlogan}
                  onChange={(e) => setFormData({ ...formData, siteSlogan: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Dòng Thông Báo Thanh Nhỏ Trên Cùng (Top Bar)</label>
                <input
                  type="text"
                  value={formData.topAnnouncement}
                  onChange={(e) => setFormData({ ...formData, topAnnouncement: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Số Hotline Header</label>
                <input
                  type="text"
                  value={formData.hotline}
                  onChange={(e) => setFormData({ ...formData, hotline: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono font-bold"
                />
              </div>
            </div>

            {/* Menu Items Manager */}
            <div className="pt-3 border-t border-stone-200">
              <label className="block font-bold text-[#7B2428] text-sm mb-2">
                Các Mục Menu Điều Hướng (Bật/Tắt & Đổi Tên Hiển Thị)
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {formData.headerNavItems.map((item, idx) => (
                  <div key={item.tab} className="p-3 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => handleUpdateNavLabel(idx, e.target.value)}
                      className="border border-stone-300 rounded px-2 py-1 text-xs font-bold flex-1 bg-white"
                    />

                    <label className="flex items-center space-x-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.enabled}
                        onChange={() => handleToggleNav(idx)}
                        className="rounded text-[#7B2428]"
                      />
                      <span className="text-[11px] text-stone-600">{item.enabled ? 'Hiện' : 'Ẩn'}</span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HERO & KHẨU HIỆU */}
        {activeTab === 'HERO' && (
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm space-y-5 text-xs font-serif">
            <h4 className="font-bold font-title text-[#7B2428] text-base border-b border-stone-200 pb-2">
              2. Khối Hero Banner Trang Chủ
            </h4>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Huy Hiệu Nhỏ Trên Cùng (Badge Text)</label>
              <input
                type="text"
                value={formData.heroBadge}
                onChange={(e) => setFormData({ ...formData, heroBadge: e.target.value })}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Tiêu Đề Lớn Hero (H1 Heading)</label>
              <input
                type="text"
                value={formData.heroHeading}
                onChange={(e) => setFormData({ ...formData, heroHeading: e.target.value })}
                className="w-full border border-stone-300 rounded-lg px-3 py-2.5 bg-stone-50 text-sm font-bold font-title text-[#7B2428]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Đoạn Văn Mô Tả Giới Thiệu (Hero Description)</label>
              <textarea
                rows={3}
                value={formData.heroDescription}
                onChange={(e) => setFormData({ ...formData, heroDescription: e.target.value })}
                className="w-full border border-stone-300 rounded-lg p-3 bg-stone-50 text-xs leading-relaxed"
              />
            </div>

            {/* Các nút bấm hành động CTA */}
            <div className="pt-2 border-t border-stone-200">
              <span className="font-bold text-[#7B2428] block mb-2">Tùy Chỉnh 4 Nút Bấm Hành Động (CTA Buttons)</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                  <span className="font-bold text-stone-800 block text-[11px]">Nút 1 (Chính Vàng Đồng)</span>
                  <input
                    type="text"
                    value={formData.heroPrimaryBtnText}
                    onChange={(e) => setFormData({ ...formData, heroPrimaryBtnText: e.target.value })}
                    className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white text-xs font-bold"
                  />
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                  <span className="font-bold text-stone-800 block text-[11px]">Nút 2 (Đỏ Trầm)</span>
                  <input
                    type="text"
                    value={formData.heroSecondaryBtnText}
                    onChange={(e) => setFormData({ ...formData, heroSecondaryBtnText: e.target.value })}
                    className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white text-xs font-bold"
                  />
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                  <span className="font-bold text-stone-800 block text-[11px]">Nút 3 (La Bàn)</span>
                  <input
                    type="text"
                    value={formData.heroTertiaryBtnText}
                    onChange={(e) => setFormData({ ...formData, heroTertiaryBtnText: e.target.value })}
                    className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white text-xs font-bold"
                  />
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                  <span className="font-bold text-stone-800 block text-[11px]">Nút 4 (Kinh Dịch)</span>
                  <input
                    type="text"
                    value={formData.heroFourthBtnText}
                    onChange={(e) => setFormData({ ...formData, heroFourthBtnText: e.target.value })}
                    className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white text-xs font-bold"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BODY - CÁC THẺ TÍNH NĂNG & CỘT TRỤ */}
        {activeTab === 'BODY' && (
          <div className="space-y-6 text-xs font-serif">
            {/* Quick Feature Cards */}
            <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                <div>
                  <h4 className="font-bold font-title text-[#7B2428] text-base">
                    3. Bốn Khối Tính Năng Nổi Bật Trang Chủ
                  </h4>
                  <p className="text-stone-500 text-[11px]">Chỉnh sửa tiêu đề, mô tả tóm tắt, nhãn và trạng thái bật/tắt của từng khối.</p>
                </div>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.showQuickCards}
                    onChange={(e) => setFormData({ ...formData, showQuickCards: e.target.checked })}
                    className="rounded text-[#7B2428]"
                  />
                  <span className="font-bold text-stone-800">Hiển thị khu vực này</span>
                </label>
              </div>

              <div className="space-y-3">
                {formData.quickCards.map((qc, idx) => (
                  <div key={qc.id} className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#7B2428] font-title">Khối {idx + 1}: {qc.tab}</span>
                        {qc.badgeText && (
                          <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-mono font-bold">
                            {qc.badgeText}
                          </span>
                        )}
                      </div>

                      <label className="flex items-center space-x-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={qc.enabled}
                          onChange={() => handleToggleQuickCard(idx)}
                          className="rounded text-[#7B2428]"
                        />
                        <span className="font-bold text-stone-700">{qc.enabled ? 'Đang Bật' : 'Đã Ẩn'}</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-stone-500 mb-0.5">Tiêu đề thẻ</label>
                        <input
                          type="text"
                          value={qc.title}
                          onChange={(e) => handleUpdateQuickCard(idx, e.target.value, qc.desc, qc.badgeText)}
                          className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-500 mb-0.5">Nhãn Huy hiệu (Badge)</label>
                        <input
                          type="text"
                          value={qc.badgeText || ''}
                          onChange={(e) => handleUpdateQuickCard(idx, qc.title, qc.desc, e.target.value)}
                          className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-stone-500 mb-0.5">Mô tả ngắn</label>
                      <input
                        type="text"
                        value={qc.desc}
                        onChange={(e) => handleUpdateQuickCard(idx, qc.title, e.target.value, qc.badgeText)}
                        className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Value Pillars */}
            <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                <div>
                  <h4 className="font-bold font-title text-[#7B2428] text-base">
                    4. Khối Giá Trị Cốt Lõi (Pillars)
                  </h4>
                  <p className="text-stone-500 text-[11px]">Khu vực 4 biểu tượng chân trang chủ.</p>
                </div>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.showValuePillars}
                    onChange={(e) => setFormData({ ...formData, showValuePillars: e.target.checked })}
                    className="rounded text-[#7B2428]"
                  />
                  <span className="font-bold text-stone-800">Hiển thị khu vực này</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 mb-1">Tiêu đề lớn</label>
                  <input
                    type="text"
                    value={formData.valuePillarsTitle}
                    onChange={(e) => setFormData({ ...formData, valuePillarsTitle: e.target.value })}
                    className="w-full border border-stone-300 rounded px-3 py-1.5 bg-stone-50 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1">Phụ đề</label>
                  <input
                    type="text"
                    value={formData.valuePillarsSubtitle}
                    onChange={(e) => setFormData({ ...formData, valuePillarsSubtitle: e.target.value })}
                    className="w-full border border-stone-300 rounded px-3 py-1.5 bg-stone-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {formData.valuePillars.map((vp, idx) => (
                  <div key={vp.id} className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#7B2428]">{vp.title}</span>
                      <label className="flex items-center space-x-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={vp.enabled}
                          onChange={() => handleTogglePillar(idx)}
                          className="rounded text-[#7B2428]"
                        />
                        <span className="text-[10px]">{vp.enabled ? 'Hiện' : 'Ẩn'}</span>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={vp.desc}
                      onChange={(e) => handleUpdatePillar(idx, vp.title, e.target.value)}
                      className="w-full border border-stone-300 rounded px-2.5 py-1 text-xs bg-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FOOTER & THÔNG TIN PHÁP LÝ */}
        {activeTab === 'FOOTER' && (
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4 text-xs font-serif">
            <h4 className="font-bold font-title text-[#7B2428] text-base border-b border-stone-200 pb-2">
              5. Cấu Hình Toàn Bộ Chân Trang (Footer)
            </h4>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Mô Tả Giới Thiệu Chân Trang</label>
              <textarea
                rows={2}
                value={formData.footerBrandDesc}
                onChange={(e) => setFormData({ ...formData, footerBrandDesc: e.target.value })}
                className="w-full border border-stone-300 rounded-lg p-2.5 bg-stone-50"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Phương Châm / Châm Ngôn (Motto)</label>
              <input
                type="text"
                value={formData.footerMotto}
                onChange={(e) => setFormData({ ...formData, footerMotto: e.target.value })}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 italic"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Địa Chỉ Trụ Sở</label>
                <input
                  type="text"
                  value={formData.footerAddress}
                  onChange={(e) => setFormData({ ...formData, footerAddress: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Hotline Chân Trang</label>
                <input
                  type="text"
                  value={formData.footerHotline}
                  onChange={(e) => setFormData({ ...formData, footerHotline: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Email Liên Hệ</label>
                <input
                  type="text"
                  value={formData.footerEmail}
                  onChange={(e) => setFormData({ ...formData, footerEmail: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Tuyên Bố Tôn Chỉ & Miễn Trừ Trách Nhiệm (Disclaimer)</label>
              <textarea
                rows={2}
                value={formData.footerDisclaimer}
                onChange={(e) => setFormData({ ...formData, footerDisclaimer: e.target.value })}
                className="w-full border border-stone-300 rounded-lg p-2.5 bg-stone-50 text-[11px]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Bản Quyền (Copyright Statement)</label>
              <input
                type="text"
                value={formData.footerCopyright}
                onChange={(e) => setFormData({ ...formData, footerCopyright: e.target.value })}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
              />
            </div>
          </div>
        )}

        {/* TAB 5: BẢNG MÀU THƯƠNG HIỆU */}
        {activeTab === 'THEME' && (
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4 text-xs font-serif">
            <h4 className="font-bold font-title text-[#7B2428] text-base border-b border-stone-200 pb-2">
              6. Màu Sắc & Nhận Diện Truyền Thống
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                <label className="block font-bold text-stone-700">Màu Chủ Đạo (Đỏ Trầm)</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-10 h-10 rounded border border-stone-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="border border-stone-300 rounded px-2.5 py-1.5 font-mono text-xs w-28 bg-white"
                  />
                </div>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                <label className="block font-bold text-stone-700">Màu Hoàng Kim (Vàng Đồng)</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.goldColor}
                    onChange={(e) => setFormData({ ...formData, goldColor: e.target.value })}
                    className="w-10 h-10 rounded border border-stone-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.goldColor}
                    onChange={(e) => setFormData({ ...formData, goldColor: e.target.value })}
                    className="border border-stone-300 rounded px-2.5 py-1.5 font-mono text-xs w-28 bg-white"
                  />
                </div>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                <label className="block font-bold text-stone-700">Màu Giấy Cổ (Nền Kem)</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.paperColor}
                    onChange={(e) => setFormData({ ...formData, paperColor: e.target.value })}
                    className="w-10 h-10 rounded border border-stone-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.paperColor}
                    onChange={(e) => setFormData({ ...formData, paperColor: e.target.value })}
                    className="border border-stone-300 rounded px-2.5 py-1.5 font-mono text-xs w-28 bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Nút lưu xuất bản toàn bộ layout */}
        <div className="flex justify-end space-x-3">
          <button
            type="submit"
            className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg flex items-center space-x-2 transition transform active:scale-95"
          >
            <Save className="w-4 h-4 text-[#C6A56B]" />
            <span>Xuất Bản Toàn Bộ Thay Đổi Layout Website</span>
          </button>
        </div>
      </form>
    </div>
  );
};
