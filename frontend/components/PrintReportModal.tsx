import React from 'react';
import { X, Printer, ShieldCheck, Sparkles, Award } from 'lucide-react';
import { TuViChartData, FengShuiAnalysis } from '../types';

interface PrintReportModalProps {
  type: 'TUVI' | 'PHONGTHUY';
  tuViChart?: TuViChartData | null;
  fengShuiAnalysis?: Partial<FengShuiAnalysis> | null;
  onClose: () => void;
}

export const PrintReportModal: React.FC<PrintReportModalProps> = ({
  type,
  tuViChart,
  fengShuiAnalysis,
  onClose
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white max-w-4xl w-full rounded-2xl shadow-2xl relative my-6 flex flex-col max-h-[92vh]">
        {/* Top Action Bar (Không in) */}
        <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-[#FFFDF9] rounded-t-2xl print:hidden">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-[#7B2428]"></span>
            <span className="font-bold text-sm text-[#7B2428] font-title">
              XEM TRƯỚC BẢN IN TRANG TRỌNG TIÊU CHUẨN A4
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-5 py-2 rounded-xl text-xs font-bold shadow flex items-center space-x-1.5 transition"
            >
              <Printer className="w-4 h-4" />
              <span>In Ngay / Xuất PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Khung Khổ Giấy In A4 Trang Trọng Chuẩn Phong Cách Cổ Điển */}
        <div className="p-8 sm:p-12 overflow-y-auto bg-[#FDFBF7] text-[#30241D] font-serif printable-document">
          {/* Viền đôi hoa văn truyền thống */}
          <div className="border-4 border-[#7B2428] p-2 relative shadow-inner">
            <div className="border border-[#C6A56B] p-6 sm:p-8 relative">
              {/* 4 Góc Hoa Văn */}
              <div className="absolute top-2 left-2 text-[#C6A56B] text-xs font-title font-bold">❖</div>
              <div className="absolute top-2 right-2 text-[#C6A56B] text-xs font-title font-bold">❖</div>
              <div className="absolute bottom-2 left-2 text-[#C6A56B] text-xs font-title font-bold">❖</div>
              <div className="absolute bottom-2 right-2 text-[#C6A56B] text-xs font-title font-bold">❖</div>

              {/* Tiêu Đầu Báo Cáo */}
              <div className="text-center border-b-2 border-[#C6A56B]/60 pb-5 mb-6">
                <div className="text-xs uppercase tracking-widest font-bold text-[#7B2428] mb-1 font-title">
                  VIỆN NGHIÊN CỨU VĂN HÓA THUẬT SỐ PHƯƠNG ĐÔNG TÂM VIỆT
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold font-title text-[#7B2428] tracking-wider my-2">
                  {type === 'TUVI' ? 'LÁ SỐ TỬ VI ĐẨU SỐ & LUẬN ĐOÁN MỆNH LÝ' : 'BẢN THẨM ĐỊNH PHONG THỦY KHÔNG GIAN'}
                </h1>
                <div className="text-xs italic text-stone-500">
                  "Thuận Thiên Thừa Vận – Tích Thiện Phùng Thời – Tu Đức Hưng Gia"
                </div>
              </div>

              {type === 'TUVI' && tuViChart && (
                <div className="space-y-6 text-xs leading-relaxed">
                  {/* Thiên Bàn Thông Số Thân Chủ */}
                  <div className="bg-[#FFFDF9] border border-[#C6A56B]/80 p-4 rounded-lg grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>Thân Chủ: <strong className="text-sm text-[#7B2428] font-bold">{tuViChart.fullName}</strong></div>
                    <div>Giới tính: <strong>{tuViChart.yinYang}</strong></div>
                    <div>Dương lịch: <strong>{tuViChart.birthDateSolar}</strong></div>
                    <div>Âm lịch: <strong>{tuViChart.birthDateLunar}</strong></div>
                    <div>Bản mệnh: <strong className="text-[#7B2428]">{tuViChart.element}</strong></div>
                    <div>Cục số: <strong>{tuViChart.ruler}</strong></div>
                    <div>Mệnh chủ: <strong>{tuViChart.destinyMaster}</strong></div>
                    <div>Thân chủ: <strong>{tuViChart.bodyMaster}</strong></div>
                  </div>

                  {/* Bảng Tóm Lược 12 Cung Địa Bàn */}
                  <div>
                    <h4 className="font-bold font-title text-[#7B2428] uppercase text-xs mb-2">
                      I. ĐỒ HÌNH 12 CUNG ĐỊA BÀN
                    </h4>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {tuViChart.palaces.map(p => (
                        <div key={p.id} className="p-2 border border-stone-300 rounded bg-white text-[10px]">
                          <div className="font-bold text-[#7B2428] flex justify-between">
                            <span>{p.name}</span>
                            <span className="font-mono">{p.branch}</span>
                          </div>
                          <div className="text-stone-700 truncate mt-0.5">
                            {p.majorStars.map(s => s.name).join(', ') || 'Vô chính diệu'}
                          </div>
                          <div className="text-stone-400 text-[9px] mt-0.5">Hạn: {p.greatCycle}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lời Luận Giải Trọng Tâm */}
                  {tuViChart.interpretation && (
                    <div className="space-y-3 pt-2">
                      <h4 className="font-bold font-title text-[#7B2428] uppercase text-xs">
                        II. LUẬN ĐOÁN CỐT CÁCH & VẬN TRÌNH NHÂN SINH
                      </h4>
                      <div className="bg-white p-4 rounded border border-stone-300 space-y-2 text-stone-800">
                        <p><strong>1. Tổng Quan Bản Mệnh:</strong> {tuViChart.interpretation.overview}</p>
                        <p><strong>2. Công Danh Sự Nghiệp:</strong> {tuViChart.interpretation.career}</p>
                        <p><strong>3. Tài Bạch Lộc Vận:</strong> {tuViChart.interpretation.wealth}</p>
                        <p><strong>4. Phu Thê & Gia Đạo:</strong> {tuViChart.interpretation.loveMarriage}</p>
                        <p><strong>5. Di Huấn Tu Đức:</strong> {tuViChart.interpretation.advice}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {type === 'PHONGTHUY' && fengShuiAnalysis && (
                <div className="space-y-5 text-xs leading-relaxed">
                  <div className="bg-[#FFFDF9] border border-[#C6A56B] p-4 rounded-lg">
                    <p><strong>Không Gian Khảo Sát:</strong> {fengShuiAnalysis.spaceType || 'Nhà ở'}</p>
                    <p><strong>Phương Vị / Hướng:</strong> {fengShuiAnalysis.direction || 'Chưa định vị'}</p>
                    <p><strong>Tuổi Gia Chủ:</strong> {fengShuiAnalysis.birthYear || 'Gia chủ'}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold font-title text-[#7B2428] uppercase text-xs">I. KHẢO SÁT QUANG HỌC BỐ CỤC THỰC TẾ</h4>
                    <p className="bg-white p-3.5 rounded border border-stone-300 text-stone-800">{fengShuiAnalysis.observation}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold font-title text-[#7B2428] uppercase text-xs">II. DIỄN GIẢI NGUYÊN LÝ TÀNG PHONG TỤ KHÍ</h4>
                    <p className="bg-white p-3.5 rounded border border-stone-300 text-stone-800">{fengShuiAnalysis.interpretation}</p>
                  </div>

                  {fengShuiAnalysis.improvements && (
                    <div className="space-y-1.5">
                      <h4 className="font-bold font-title text-[#7B2428] uppercase text-xs">III. PHƯƠNG ÁN ĐIỀU TIẾT VƯỢNG KHÍ</h4>
                      <ul className="list-disc list-inside bg-white p-3.5 rounded border border-stone-300 space-y-1">
                        {fengShuiAnalysis.improvements.map((imp, idx) => (
                          <li key={idx}>{imp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Triện Son Tâm Việt & Chữ Ký Ban Cố Vấn */}
              <div className="mt-8 pt-6 border-t border-[#C6A56B]/40 flex justify-between items-end">
                <div className="text-[10px] text-stone-500 font-mono">
                  Mã chứng thư: TV-CERT-{Date.now().toString().slice(-6)}<br />
                  Thời điểm trích xuất: {new Date().toLocaleDateString('vi-VN')}
                </div>

                <div className="text-center relative">
                  <span className="text-xs font-title font-bold text-stone-700 block mb-1">
                    BAN CỐ VẤN TÂM VIỆT
                  </span>
                  <div className="w-20 h-20 border-2 border-red-600 rounded-sm mx-auto flex items-center justify-center text-red-600 font-serif font-black text-xs rotate-[-6deg] p-1 shadow-inner">
                    <div className="border border-red-600 p-1 w-full h-full flex flex-col items-center justify-center">
                      <span className="text-[10px] leading-tight">TÂM VIỆT</span>
                      <span className="text-[8px] tracking-tighter">BẢO CHỨNG</span>
                    </div>
                  </div>
                  <span className="text-[10px] italic text-stone-400 block mt-1">Đã kiểm duyệt đồ hình</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
