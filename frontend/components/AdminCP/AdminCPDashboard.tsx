import React, { useState } from 'react';
import { 
  BarChart3, Users, DollarSign, Crown, FileText, 
  Search, ShieldCheck, History, ArrowUpRight, CheckCircle2, Compass, BookOpen, Save 
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { 
  AdminUser, GlobalSeoSettings, CmsCategory, CmsArticle, 
  RedirectRule, MediaAsset, AuditLog, SiteAppearanceConfig 
} from '../../types';
import { 
  INITIAL_GLOBAL_SEO, INITIAL_CATEGORIES, INITIAL_ARTICLES, 
  INITIAL_REDIRECTS, INITIAL_MEDIA, INITIAL_AUDIT_LOGS,
  INITIAL_APPEARANCE_CONFIG
} from '../../services/cmsDatabase';
import { AdminCPSidebar, AdminSection } from './AdminCPSidebar';
import { SeoCenter } from './SeoCenter';
import { ArticlesManager } from './ArticlesManager';
import { CategoriesManager } from './CategoriesManager';
import { MediaManager } from './MediaManager';
import { AppearanceManager } from './AppearanceManager';

interface AdminCPDashboardProps {
  adminUser: AdminUser;
  appearanceConfig: SiteAppearanceConfig;
  onUpdateAppearanceConfig: (config: SiteAppearanceConfig) => void;
  onLogout: () => void;
  onExitToSite: () => void;
}

export const AdminCPDashboard: React.FC<AdminCPDashboardProps> = ({
  adminUser,
  appearanceConfig,
  onUpdateAppearanceConfig,
  onLogout,
  onExitToSite
}) => {
  const [currentSection, setCurrentSection] = useState<AdminSection>('DASHBOARD');

  // Master State for CMS & SEO
  const [globalSeo, setGlobalSeo] = useState<GlobalSeoSettings>(INITIAL_GLOBAL_SEO);
  const [categories, setCategories] = useState<CmsCategory[]>(INITIAL_CATEGORIES);
  const [articles, setArticles] = useState<CmsArticle[]>(INITIAL_ARTICLES);
  const [redirects, setRedirects] = useState<RedirectRule[]>(INITIAL_REDIRECTS);
  const [mediaList, setMediaList] = useState<MediaAsset[]>(INITIAL_MEDIA);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // Tử Vi Knowledge Base state in CMS
  const [tuViRuleVersion, setTuViRuleVersion] = useState('TV-ALGO-2025.2');
  const [tuViPrimarySource, setTuViPrimarySource] = useState('Tử Vi Đẩu Số Toàn Thư – Hi Di Trần Đoàn');
  const [tuViSchoolDefault, setTuViSchoolDefault] = useState<'NAM_PHAI' | 'BAC_PHAI'>('NAM_PHAI');
  const [tuViSavedNotice, setTuViSavedNotice] = useState(false);

  // Revenue chart data
  const revenueData = [
    { month: 'T10', doanhThu: 45000000, donHang: 120 },
    { month: 'T11', doanhThu: 68000000, donHang: 180 },
    { month: 'T12', doanhThu: 92000000, donHang: 245 },
    { month: 'T01', doanhThu: 140000000, donHang: 380 },
    { month: 'T02', doanhThu: 185000000, donHang: 490 },
    { month: 'T03', doanhThu: 210000000, donHang: 560 }
  ];

  // Article handlers
  const handleSaveArticle = (article: CmsArticle) => {
    const exists = articles.some(a => a.id === article.id);
    if (exists) {
      setArticles(articles.map(a => a.id === article.id ? article : a));
    } else {
      setArticles([article, ...articles]);
    }
  };

  const handleDeleteArticle = (id: string) => {
    if (confirm('Quý vị chắc chắn muốn xóa bài viết này khỏi hệ thống?')) {
      setArticles(articles.filter(a => a.id !== id));
    }
  };

  // Category handlers
  const handleSaveCategory = (cat: CmsCategory) => {
    const exists = categories.some(c => c.id === cat.id);
    if (exists) {
      setCategories(categories.map(c => c.id === cat.id ? cat : c));
    } else {
      setCategories([...categories, cat]);
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (confirm('Quý vị chắc chắn muốn xóa danh mục này?')) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  // Redirect handlers
  const handleAddRedirect = (rule: Omit<RedirectRule, 'id' | 'hits' | 'createdAt'>) => {
    const newRule: RedirectRule = {
      ...rule,
      id: 'rd-' + Date.now(),
      hits: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setRedirects([...redirects, newRule]);
  };

  const handleDeleteRedirect = (id: string) => {
    setRedirects(redirects.filter(r => r.id !== id));
  };

  // Media handlers
  const handleAddMedia = (media: MediaAsset) => {
    setMediaList([media, ...mediaList]);
  };

  const handleDeleteMedia = (id: string) => {
    setMediaList(mediaList.filter(m => m.id !== id));
  };

  const handleUpdateMediaAlt = (id: string, altText: string) => {
    setMediaList(mediaList.map(m => m.id === id ? { ...m, altText } : m));
  };

  const handleSaveTuViConfig = (e: React.FormEvent) => {
    e.preventDefault();
    setTuViSavedNotice(true);
    setTimeout(() => setTuViSavedNotice(false), 2500);
  };

  return (
    <div className="flex min-h-screen bg-stone-100 font-sans text-stone-900">
      {/* Left Sidebar */}
      <AdminCPSidebar
        currentSection={currentSection}
        onSelectSection={setCurrentSection}
        adminUser={adminUser}
        onLogout={onLogout}
        onExitToSite={onExitToSite}
      />

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto max-h-screen">
        {currentSection === 'DASHBOARD' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold font-title text-[#7B2428]">
                  BẢNG ĐIỀU KHIỂN QUẢN TRỊ /ADMINCP
                </h1>
                <p className="text-xs text-stone-500 font-serif">
                  Chào mừng {adminUser.fullName}. Cập nhật dữ liệu hệ thống lúc {new Date().toLocaleTimeString('vi-VN')}.
                </p>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentSection('APPEARANCE')}
                  className="bg-[#C6A56B] text-[#30241D] hover:bg-[#b5955a] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 shadow"
                >
                  <span>Sửa Toàn Bộ Layout Web</span>
                </button>
                <button
                  onClick={() => setCurrentSection('SEO_CENTER')}
                  className="bg-[#7B2428] text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 shadow"
                >
                  <Search className="w-3.5 h-3.5 text-[#C6A56B]" />
                  <span>Trung Tâm SEO</span>
                </button>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <div className="text-xs text-stone-500 font-medium">Doanh Thu Tháng Này</div>
                <div className="text-2xl font-bold font-title text-emerald-700 mt-1">210.000.000 đ</div>
                <div className="text-[11px] text-emerald-600 font-serif mt-1">+13.5% so với tháng trước</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <div className="text-xs text-stone-500 font-medium">Đơn VIP Kích Hoạt</div>
                <div className="text-2xl font-bold font-title text-stone-900 mt-1">560 đơn</div>
                <div className="text-[11px] text-stone-500 font-serif mt-1">Tỷ lệ thanh toán 98.2%</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <div className="text-xs text-stone-500 font-medium">Hội Viên Đang Hoạt Động</div>
                <div className="text-2xl font-bold font-title text-stone-900 mt-1">12.450</div>
                <div className="text-[11px] text-stone-500 font-serif mt-1">VIP trả phí: 3.120</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <div className="text-xs text-stone-500 font-medium">Sức Khỏe Kỹ Thuật SEO</div>
                <div className="text-2xl font-bold font-title text-indigo-700 mt-1">96 / 100</div>
                <div className="text-[11px] text-emerald-600 font-serif mt-1">Sitemap & Robots.txt chuẩn xác</div>
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <h3 className="text-sm font-bold font-title text-[#7B2428] mb-4">
                Biểu Đồ Doanh Thu Thương Mại 6 Tháng Gần Nhất (VND)
              </h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(val) => `${val / 1000000}M`} />
                    <Tooltip formatter={(value: number) => [`${value.toLocaleString('vi-VN')} đ`, 'Doanh thu']} />
                    <Bar dataKey="doanhThu" fill="#7B2428" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {currentSection === 'ARTICLES' && (
          <ArticlesManager
            articles={articles}
            categories={categories}
            globalSeo={globalSeo}
            onSaveArticle={handleSaveArticle}
            onDeleteArticle={handleDeleteArticle}
          />
        )}

        {currentSection === 'CATEGORIES' && (
          <CategoriesManager
            categories={categories}
            globalSeo={globalSeo}
            onSaveCategory={handleSaveCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        )}

        {/* CMS Quản Trị Kho Tri Thức Tử Vi */}
        {currentSection === 'TUVI_CONFIG' && (
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6 text-xs font-serif">
            <div className="flex justify-between items-center border-b border-stone-200 pb-3">
              <div>
                <h3 className="font-bold font-title text-[#7B2428] text-lg">
                  QUẢN TRỊ KHO TRI THỨC & BỘ QUY TẮC TỬ VI ĐẨU SỐ
                </h3>
                <p className="text-stone-500 text-[11px]">
                  Cấu hình phiên bản thuật toán, nguồn tài liệu cổ học kiểm chứng và tinh chỉnh bộ cách cục.
                </p>
              </div>
              <span className="bg-[#7B2428] text-white px-3 py-1 rounded-full font-mono text-xs font-bold">
                {tuViRuleVersion}
              </span>
            </div>

            {tuViSavedNotice && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl flex items-center space-x-2 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Đã lưu cấu hình kho tri thức Tử Vi Đẩu Số vào phiên bản hệ thống!</span>
              </div>
            )}

            <form onSubmit={handleSaveTuViConfig} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Mã Phiên Bản Thuật Toán (Rule Version)</label>
                  <input
                    type="text"
                    value={tuViRuleVersion}
                    onChange={(e) => setTuViRuleVersion(e.target.value)}
                    className="w-full border border-stone-300 rounded px-3 py-2 bg-stone-50 font-mono text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Trường Phái Mặc Định Khởi Tạo</label>
                  <select
                    value={tuViSchoolDefault}
                    onChange={(e) => setTuViSchoolDefault(e.target.value as 'NAM_PHAI' | 'BAC_PHAI')}
                    className="w-full border border-stone-300 rounded px-3 py-2 bg-stone-50 font-bold"
                  >
                    <option value="NAM_PHAI">Nam Phái (Tam Hợp Tinh Đẩu – Chuẩn Việt Nam)</option>
                    <option value="BAC_PHAI">Bắc Phái (Tứ Hóa Phi Tinh Khí Tượng)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Tài Liệu Cổ Điển Dẫn Chứng Chính</label>
                <input
                  type="text"
                  value={tuViPrimarySource}
                  onChange={(e) => setTuViPrimarySource(e.target.value)}
                  className="w-full border border-stone-300 rounded px-3 py-2 bg-stone-50"
                />
              </div>

              {/* Danh sách các cách cục đăng ký trong hệ thống */}
              <div className="pt-2">
                <span className="font-bold text-[#7B2428] block mb-2 text-sm">
                  Các Cách Cục Cổ Truyền Được Kích Hoạt Tự Động Nhận Diện:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-700">
                  <div className="p-2.5 bg-stone-50 rounded border border-stone-200">
                    <strong className="text-stone-900 block">1. Tử Phủ Vũ Tướng Cách</strong>
                    <span>Tử Vi, Thiên Phủ, Vũ Khúc, Thiên Tướng hội chiếu cung Mệnh Quan Tài.</span>
                  </div>
                  <div className="p-2.5 bg-stone-50 rounded border border-stone-200">
                    <strong className="text-stone-900 block">2. Sát Phá Tham Cách</strong>
                    <span>Thất Sát, Phá Quân, Tham Lang đồng bộ thế Trúc La Tam Hạn.</span>
                  </div>
                  <div className="p-2.5 bg-stone-50 rounded border border-stone-200">
                    <strong className="text-stone-900 block">3. Cơ Nguyệt Đồng Lương Cách</strong>
                    <span>Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương hội viên thanh tú.</span>
                  </div>
                  <div className="p-2.5 bg-stone-50 rounded border border-stone-200">
                    <strong className="text-stone-900 block">4. Cự Nhật Đồng Cung Cách</strong>
                    <span>Thái Dương kết hợp Cự Môn tại cung Dần hoặc cung Thân.</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200">
                <button
                  type="submit"
                  className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow flex items-center space-x-1.5"
                >
                  <Save className="w-4 h-4 text-[#C6A56B]" />
                  <span>Lưu Cấu Hình Tri Thức Tử Vi</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {currentSection === 'SEO_CENTER' && (
          <SeoCenter
            globalSeo={globalSeo}
            onUpdateGlobalSeo={setGlobalSeo}
            categories={categories}
            articles={articles}
            redirects={redirects}
            onAddRedirect={handleAddRedirect}
            onDeleteRedirect={handleDeleteRedirect}
          />
        )}

        {currentSection === 'MEDIA' && (
          <MediaManager
            mediaList={mediaList}
            onAddMedia={handleAddMedia}
            onDeleteMedia={handleDeleteMedia}
            onUpdateMediaAlt={handleUpdateMediaAlt}
          />
        )}

        {currentSection === 'APPEARANCE' && (
          <AppearanceManager
            config={appearanceConfig}
            onSaveConfig={onUpdateAppearanceConfig}
          />
        )}

        {currentSection === 'VIP_PLANS' && (
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-bold font-title text-[#7B2428] text-lg">Quản Trị Bảng Giá & Hạn Mức 3 Gói VIP</h3>
            <p className="text-xs text-stone-500 font-serif">
              Tuân thủ nghiêm ngặt quy tắc giảm 50% cho gói năm (`annual_price = monthly_price * 12 * 0.5`).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-stone-200 bg-stone-50">
                <div className="font-bold text-sm text-[#7B2428]">VIP Cơ Bản</div>
                <div className="text-lg font-bold font-title mt-1">79.000 đ / tháng</div>
                <div className="text-xs text-stone-500">Gói năm: 474.000 đ (-50%)</div>
                <div className="text-xs text-stone-600 mt-2 space-y-1">
                  <div>• 3 báo cáo tử vi / tháng</div>
                  <div>• 1 lượt phân tích không gian</div>
                  <div>• 15 phút nghe thuyết minh</div>
                </div>
              </div>

              <div className="p-4 rounded-xl border-2 border-[#C6A56B] bg-[#FFFDF9]">
                <div className="font-bold text-sm text-[#7B2428]">VIP Nâng Cao (Bán chạy)</div>
                <div className="text-lg font-bold font-title mt-1">159.000 đ / tháng</div>
                <div className="text-xs text-stone-500">Gói năm: 954.000 đ (-50%)</div>
                <div className="text-xs text-stone-600 mt-2 space-y-1">
                  <div>• 8 báo cáo tử vi / tháng</div>
                  <div>• 4 lượt phân tích không gian</div>
                  <div>• 60 phút nghe thuyết minh</div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-stone-200 bg-stone-50">
                <div className="font-bold text-sm text-[#7B2428]">VIP Cao Cấp</div>
                <div className="text-lg font-bold font-title mt-1">299.000 đ / tháng</div>
                <div className="text-xs text-stone-500">Gói năm: 1.794.000 đ (-50%)</div>
                <div className="text-xs text-stone-600 mt-2 space-y-1">
                  <div>• 20 báo cáo tử vi / tháng</div>
                  <div>• 10 lượt phân tích không gian</div>
                  <div>• 150 phút nghe thuyết minh</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentSection === 'SETTINGS' && (
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4 max-w-2xl text-xs font-serif">
            <h3 className="font-bold font-title text-[#7B2428] text-lg">Cấu Hình Kết Nối Dịch Vụ Backend</h3>
            <div>
              <label className="block text-stone-700 font-bold mb-1">Động cơ Luận Giải (Backend LLM Provider)</label>
              <input type="text" disabled value="Google Gemini 2.5 Flash" className="w-full bg-stone-100 border border-stone-300 rounded px-3 py-2 font-mono" />
            </div>
            <div>
              <label className="block text-stone-700 font-bold mb-1">Động cơ Thuyết Minh Âm Thanh (TTS Provider)</label>
              <input type="text" disabled value="Vietnamese Speech Native Audio API" className="w-full bg-stone-100 border border-stone-300 rounded px-3 py-2 font-mono" />
            </div>
            <div>
              <label className="block text-stone-700 font-bold mb-1">Cổng Thanh Toán Tự Động</label>
              <input type="text" disabled value="VietQR / payOS Gateway Webhook" className="w-full bg-stone-100 border border-stone-300 rounded px-3 py-2 font-mono" />
            </div>
          </div>
        )}

        {currentSection === 'AUDIT_LOGS' && (
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4 text-xs font-serif">
            <h3 className="font-bold font-title text-[#7B2428] text-lg">Nhật Ký Thao Tác Hệ Thống (Audit Logs)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-400 font-sans uppercase text-[10px]">
                    <th className="py-2.5">Hành động</th>
                    <th className="py-2.5">Tác tử</th>
                    <th className="py-2.5">Mục tiêu</th>
                    <th className="py-2.5">Thời gian</th>
                    <th className="py-2.5">IP</th>
                    <th className="py-2.5">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-2.5 font-bold text-stone-900">{log.action}</td>
                      <td className="py-2.5 text-stone-600">{log.actor}</td>
                      <td className="py-2.5 font-mono text-[11px]">{log.target}</td>
                      <td className="py-2.5 text-stone-500">{log.timestamp}</td>
                      <td className="py-2.5 font-mono text-[11px]">{log.ipAddress}</td>
                      <td className="py-2.5">
                        <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold">
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
