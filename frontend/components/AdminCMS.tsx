import React, { useState } from 'react';
import { 
  BarChart3, Users, CreditCard, Settings, FileText, 
  Sparkles, ShieldCheck, Sliders, DollarSign, ArrowLeft 
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ActiveTab } from '../types';

interface AdminCMSProps {
  onBackToApp: () => void;
}

export const AdminCMS: React.FC<AdminCMSProps> = ({ onBackToApp }) => {
  const [activeSection, setActiveSection] = useState<'DASHBOARD' | 'CONTENT' | 'PRICING' | 'SETTINGS'>('DASHBOARD');

  // CMS configuration states
  const [siteName, setSiteName] = useState('TÂM VIỆT');
  const [slogan, setSlogan] = useState('Khám Phá Vận Mệnh – Gìn Giữ Tinh Hoa Văn Hóa Việt');
  const [hotline, setHotline] = useState('1900 8866');
  const [aiProvider, setAiProvider] = useState('Google Gemini 2.5 Flash');
  const [ttsProvider, setTtsProvider] = useState('Vietnamese Web Speech Native API');

  // Mock revenue chart data
  const revenueData = [
    { month: 'T10', doanhThu: 45000000, donHang: 120 },
    { month: 'T11', doanhThu: 68000000, donHang: 180 },
    { month: 'T12', doanhThu: 92000000, donHang: 245 },
    { month: 'T01', doanhThu: 140000000, donHang: 380 },
    { month: 'T02', doanhThu: 185000000, donHang: 490 },
    { month: 'T03', doanhThu: 210000000, donHang: 560 }
  ];

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col">
      {/* Top Admin Bar */}
      <div className="bg-[#30241D] text-[#F8F4EC] px-6 py-3 border-b-2 border-[#C6A56B] flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded bg-[#7B2428] border border-[#C6A56B] flex items-center justify-center font-bold text-xs text-[#C6A56B]">
            CMS
          </div>
          <div>
            <div className="text-sm font-bold font-title tracking-wider text-[#C6A56B]">
              TÂM VIỆT – HỆ THỐNG QUẢN TRỊ NỘI BỘ
            </div>
            <div className="text-[10px] text-stone-400 font-mono">Bản quyền phần mềm v3.2.0 (SuperAdmin)</div>
          </div>
        </div>

        <button
          onClick={onBackToApp}
          className="bg-[#7B2428] hover:bg-[#5C171B] text-white text-xs px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Về Giao Diện Thương Mại</span>
        </button>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-stone-200 p-4 space-y-1">
          <button
            onClick={() => setActiveSection('DASHBOARD')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold ${
              activeSection === 'DASHBOARD' ? 'bg-[#7B2428] text-white' : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Tổng Quan & Doanh Thu</span>
          </button>

          <button
            onClick={() => setActiveSection('CONTENT')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold ${
              activeSection === 'CONTENT' ? 'bg-[#7B2428] text-white' : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Quản Lý Văn Khấn & Bách Khoa</span>
          </button>

          <button
            onClick={() => setActiveSection('PRICING')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold ${
              activeSection === 'PRICING' ? 'bg-[#7B2428] text-white' : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Bảng Giá & Gói VIP</span>
          </button>

          <button
            onClick={() => setActiveSection('SETTINGS')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold ${
              activeSection === 'SETTINGS' ? 'bg-[#7B2428] text-white' : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Cài Đặt Hệ Thống & API</span>
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8 overflow-y-auto">
          {activeSection === 'DASHBOARD' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold font-title text-[#7B2428]">Báo Cáo Hoạt Động & Doanh Thu</h2>

              {/* Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-stone-200">
                  <div className="text-xs text-stone-500 font-medium">Doanh Thu Tháng Này</div>
                  <div className="text-2xl font-bold font-title text-emerald-700 mt-1">210.000.000 đ</div>
                  <div className="text-[11px] text-emerald-600 mt-1">+13.5% so với tháng trước</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-stone-200">
                  <div className="text-xs text-stone-500 font-medium">Đơn VIP Thành Công</div>
                  <div className="text-2xl font-bold font-title text-stone-900 mt-1">560 đơn</div>
                  <div className="text-[11px] text-stone-500 mt-1">Tỷ lệ thanh toán 98.2%</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-stone-200">
                  <div className="text-xs text-stone-500 font-medium">Thành Viên Hoạt Động</div>
                  <div className="text-2xl font-bold font-title text-stone-900 mt-1">12.450</div>
                  <div className="text-[11px] text-stone-500 mt-1">Hội viên VIP: 3.120</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-stone-200">
                  <div className="text-xs text-stone-500 font-medium">Lượt Luận Giải / Ngày</div>
                  <div className="text-2xl font-bold font-title text-indigo-700 mt-1">1.890</div>
                  <div className="text-[11px] text-stone-500 mt-1">Độ trễ trung bình: 1.2s</div>
                </div>
              </div>

              {/* Chart */}
              <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
                <h3 className="text-sm font-bold text-stone-800 mb-4">Biểu Đồ Doanh Thu 6 Tháng Gần Nhất (VND)</h3>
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

          {activeSection === 'SETTINGS' && (
            <div className="space-y-6 max-w-2xl bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <h2 className="text-xl font-bold font-title text-[#7B2428]">Cấu Hình Thương Hiệu & Nhà Cung Cấp</h2>
              
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Tên Nền Tảng (Brand Name)</label>
                  <input
                    type="text"
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    className="w-full border border-stone-300 rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Khẩu Hiệu (Slogan)</label>
                  <input
                    type="text"
                    value={slogan}
                    onChange={(e) => setSlogan(e.target.value)}
                    className="w-full border border-stone-300 rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Hotline CSKH</label>
                  <input
                    type="text"
                    value={hotline}
                    onChange={(e) => setHotline(e.target.value)}
                    className="w-full border border-stone-300 rounded px-3 py-2"
                  />
                </div>

                <div className="pt-4 border-t border-stone-200">
                  <h3 className="font-bold text-sm text-[#7B2428] mb-2">Cấu Hình Động Cơ Backend (Kỹ Thuật Nội Bộ)</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-stone-600 mb-1">Động cơ Luận Giải (LLM Provider)</label>
                      <input
                        type="text"
                        value={aiProvider}
                        disabled
                        className="w-full bg-stone-100 border border-stone-300 rounded px-3 py-2 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 mb-1">Động cơ Thuyết Minh (TTS Provider)</label>
                      <input
                        type="text"
                        value={ttsProvider}
                        disabled
                        className="w-full bg-stone-100 border border-stone-300 rounded px-3 py-2 font-mono"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => alert('Đã lưu cấu hình CMS thành công!')}
                  className="bg-[#7B2428] text-white px-5 py-2.5 rounded font-bold text-xs shadow hover:bg-[#5C171B]"
                >
                  Lưu Thay Đổi CMS
                </button>
              </div>
            </div>
          )}

          {activeSection === 'PRICING' && (
            <div className="space-y-4 max-w-3xl bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <h2 className="text-xl font-bold font-title text-[#7B2428]">Quản Lý Hạn Mức Gói Thành Viên</h2>
              <p className="text-xs text-stone-500 font-serif">
                Quy tắc giảm giá năm cố định 50% tổng chi phí 12 tháng theo công thức `annual_price = monthly_price * 12 * 0.5`.
              </p>
              <div className="space-y-3 pt-2 text-xs">
                <div className="p-3 bg-stone-50 border border-stone-200 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="font-bold text-[#7B2428]">VIP Cơ Bản:</span> 79.000đ / tháng | 474.000đ / năm
                  </div>
                  <span className="text-emerald-700 font-semibold">Đang kích hoạt</span>
                </div>
                <div className="p-3 bg-stone-50 border border-stone-200 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="font-bold text-[#7B2428]">VIP Nâng Cao:</span> 159.000đ / tháng | 954.000đ / năm
                  </div>
                  <span className="text-emerald-700 font-semibold">Đang kích hoạt</span>
                </div>
                <div className="p-3 bg-stone-50 border border-stone-200 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="font-bold text-[#7B2428]">VIP Cao Cấp:</span> 299.000đ / tháng | 1.794.000đ / năm
                  </div>
                  <span className="text-emerald-700 font-semibold">Đang kích hoạt</span>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'CONTENT' && (
            <div className="space-y-4 max-w-3xl bg-white p-6 rounded-xl border border-stone-200 shadow-sm text-xs">
              <h2 className="text-xl font-bold font-title text-[#7B2428]">Kiểm Duyệt Văn Bản Tín Ngưỡng</h2>
              <p className="text-stone-500">Toàn bộ văn khấn cổ truyền và bài bách khoa được bảo vệ nguồn, cấm tùy tiện sửa đổi trái phong tục.</p>
              <div className="border border-stone-200 rounded-lg p-3">
                <div className="font-bold text-stone-800">Số bài khấn hiện hành: 3 bài chuẩn</div>
                <div className="font-bold text-stone-800 mt-1">Số bài bách khoa: 3 chuyên đề nguồn gốc rõ ràng</div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
