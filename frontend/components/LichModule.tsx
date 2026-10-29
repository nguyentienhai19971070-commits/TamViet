import React, { useState } from 'react';
import { Calendar, Clock, Star, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import { CAN, CHI, ZODIAC_HOURS, getCanChiYear, convertSolarToApproxLunar } from '../services/lunarCalendar';

export const LichModule: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filterPurpose, setFilterPurpose] = useState<string>('ALL');

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth() + 1;
  const day = selectedDate.getDate();

  const lunar = convertSolarToApproxLunar(year, month, day);
  const canChiYear = getCanChiYear(lunar.year);
  const canChiDay = `${CAN[(day + 4) % 10]} ${CHI[(day + 6) % 12]}`;

  const AUSPICIOUS_ACTIVITIES = [
    { purpose: 'CUOI_HOI', title: 'Cưới Hỏi – Nạp Cát', icon: '💍', desc: 'Chọn ngày hoàng đạo, vượng khí cho đôi lứa trăm năm hạnh phúc.' },
    { purpose: 'DONG_THO', title: 'Động Thổ – Khởi Công', icon: '🏛️', desc: 'Chọn ngày lành, tránh kim lâu và tam tai, hòa hợp với long mạch đất đai.' },
    { purpose: 'KHAI_TRUONG', title: 'Khai Trương – Mở Hàng', icon: '✨', desc: 'Nghênh đón tài lộc, khách quý tụ hội, buôn may bán đắt.' },
    { purpose: 'NHAP_TRACH', title: 'Nhập Trạch – Về Nhà Mới', icon: '🏡', desc: 'Rước vượng khí vào tổ ấm mới, an gia định trạch vững bền.' },
    { purpose: 'XUAT_HANH', title: 'Xuất Hành – Đi Xa', icon: '🚗', desc: 'Chọn hướng hỷ thần, tài thần cho chuyến đi thượng lộ bình an.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Banner */}
      <div className="bg-[#7B2428] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B] shadow-xl">
        <div className="inline-flex items-center space-x-2 bg-[#5C171B] border border-[#C6A56B]/40 px-3 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
          <Calendar className="w-3.5 h-3.5 text-[#C6A56B]" />
          <span>Lịch Pháp Cổ Truyền Việt Nam</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-title tracking-wide mb-2">
          LỊCH VẠN NIÊN & CHỌN NGÀY LÀNH
        </h1>
        <p className="text-[#E8D4AE] font-serif text-sm sm:text-base max-w-2xl leading-relaxed">
          Tra cứu âm dương lịch, tiết khí, can chi ngày giờ, giờ hoàng đạo và các nghi thức cổ truyền theo bộ quy tắc lịch pháp phương Đông thuần khiết.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Tờ lịch ngày phong cách truyền thống (Col 5) */}
        <div className="lg:col-span-5">
          <div className="bg-[#FFFDF9] border-4 border-[#7B2428] rounded-2xl p-6 shadow-xl relative overflow-hidden">
            {/* Header bloc lịch */}
            <div className="text-center border-b-2 border-[#C6A56B]/40 pb-4 mb-4">
              <div className="text-sm font-title font-bold text-stone-500 uppercase tracking-widest">
                Tháng {month} Năm {year} (Dương Lịch)
              </div>
              <div className="text-7xl font-title font-black text-[#7B2428] my-2 tracking-tighter">
                {day < 10 ? `0${day}` : day}
              </div>
              <div className="text-sm font-semibold text-stone-700">
                Thứ {selectedDate.getDay() === 0 ? 'Chủ Nhật' : selectedDate.getDay() + 1}
              </div>
            </div>

            {/* Thông tin Âm Lịch nổi bật */}
            <div className="bg-[#F8F4EC] border border-[#C6A56B]/60 rounded-xl p-4 text-center my-4">
              <div className="text-xs uppercase tracking-wider text-stone-500 font-bold mb-1">
                Lịch Âm Dân Gian
              </div>
              <div className="text-3xl font-bold font-title text-[#30241D]">
                Ngày {lunar.day} Tháng {lunar.month}
              </div>
              <div className="text-sm font-serif text-[#7B2428] font-bold mt-1">
                Năm {canChiYear}
              </div>
            </div>

            {/* Chi tiết can chi & Tiết khí */}
            <div className="space-y-2.5 text-xs font-serif text-stone-700 border-t border-stone-200 pt-3">
              <div className="flex justify-between">
                <span className="text-stone-500">Can Chi Ngày:</span>
                <strong className="text-stone-900">{canChiDay}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Trực:</span>
                <strong className="text-emerald-800">Trực Khai (Tốt cho mưu sự, khởi sự)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Tiết Khí:</span>
                <strong className="text-stone-900">Kinh Trập (Sâu bọ thức giấc, vạn vật hồi sinh)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Hướng Hỷ Thần:</span>
                <strong className="text-[#7B2428]">Hướng Đông Nam</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Hướng Tài Thần:</span>
                <strong className="text-amber-800">Hướng Chính Nam</strong>
              </div>
            </div>

            {/* Giờ Hoàng Đạo */}
            <div className="mt-5 pt-3 border-t-2 border-[#C6A56B]/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B2428] mb-2 flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C6A56B]" />
                <span>Giờ Hoàng Đạo Trong Ngày:</span>
              </h4>
              <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                {ZODIAC_HOURS.slice(0, 6).map((h, i) => (
                  <div key={i} className="bg-stone-50 px-2 py-1 rounded border border-stone-200 text-stone-700">
                    <span className="font-bold text-[#7B2428]">{h.name}:</span> {h.time}
                  </div>
                ))}
              </div>
            </div>

            {/* Bộ chọn ngày nhanh */}
            <div className="mt-5 pt-3 border-t border-stone-200 flex justify-between items-center text-xs">
              <button
                onClick={() => setSelectedDate(new Date(selectedDate.getTime() - 86400000))}
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-3 py-1.5 rounded"
              >
                ← Ngày Trước
              </button>
              <button
                onClick={() => setSelectedDate(new Date())}
                className="text-[#7B2428] font-bold underline"
              >
                Hôm Nay
              </button>
              <button
                onClick={() => setSelectedDate(new Date(selectedDate.getTime() + 86400000))}
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-3 py-1.5 rounded"
              >
                Ngày Sau →
              </button>
            </div>
          </div>
        </div>

        {/* Phân hệ Chọn Ngày Theo Phong Tục (Col 7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#FFFDF9] border border-[#C6A56B]/40 rounded-xl p-6 shadow-md">
            <h3 className="font-bold font-title text-[#7B2428] text-lg mb-2 flex items-center space-x-2">
              <Filter className="w-5 h-5 text-[#C6A56B]" />
              <span>Chọn Ngày Lành Theo Phong Tục Dân Gian</span>
            </h3>
            <p className="text-xs text-stone-600 font-serif mb-4">
              Lựa chọn việc đại sự để xem ngày hoàng đạo phù hợp nhất trong tháng.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {AUSPICIOUS_ACTIVITIES.map((act) => {
                const isSelected = filterPurpose === act.purpose;
                return (
                  <div
                    key={act.purpose}
                    onClick={() => setFilterPurpose(act.purpose)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition ${
                      isSelected
                        ? 'bg-[#7B2428] text-[#F8F4EC] border-[#C6A56B] shadow-md'
                        : 'bg-stone-50 border-stone-200 hover:border-[#C6A56B] text-stone-800'
                    }`}
                  >
                    <div className="flex items-center space-x-2 font-bold text-sm mb-1">
                      <span>{act.icon}</span>
                      <span>{act.title}</span>
                    </div>
                    <div className={`text-xs ${isSelected ? 'text-[#E8D4AE]' : 'text-stone-500'}`}>
                      {act.desc}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Danh sách ngày gợi ý hoàng đạo */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-3">
                Ngày Đẹp Đề Xuất Trong Tháng {month}/{year}:
              </h4>

              <div className="space-y-3">
                {[
                  { d: 18, lunar: '10/02', weekday: 'Thứ Ba', note: 'Ngày Hoàng Đạo Kim Quỹ, thuận buôn bán và hội đàm' },
                  { d: 22, lunar: '14/02', weekday: 'Thứ Bảy', note: 'Ngày Bảo Quang, hợp cưới hỏi, cầu phúc an gia' },
                  { d: 26, lunar: '18/02', weekday: 'Thứ Tư', note: 'Ngày Ngọc Đường, đại cát cho động thổ và khởi công' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-3.5 rounded-lg border border-stone-200 flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-[#7B2428] text-sm">
                        Ngày {item.d}/{month}/{year} ({item.weekday}) – Âm lịch: {item.lunar}
                      </div>
                      <div className="text-stone-600 font-serif mt-0.5">{item.note}</div>
                    </div>
                    <button
                      onClick={() => setSelectedDate(new Date(year, month - 1, item.d))}
                      className="bg-stone-100 hover:bg-[#7B2428] hover:text-white px-3 py-1.5 rounded transition text-[11px] font-semibold"
                    >
                      Xem Chi Tiết
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
