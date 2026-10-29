import React, { useState } from 'react';
import { VanKhanItem } from '../types';
import { INITIAL_PRAYERS } from '../services/mockDatabase';
import { ttsService } from '../services/ttsService';
import { 
  ScrollText, Search, Play, Pause, Copy, Heart, 
  Volume2, Check, Sparkles, User, MapPin, Calendar 
} from 'lucide-react';

export const VanKhanModule: React.FC = () => {
  const [prayers, setPrayers] = useState<VanKhanItem[]>(INITIAL_PRAYERS);
  const [selectedPrayer, setSelectedPrayer] = useState<VanKhanItem>(INITIAL_PRAYERS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [ttsPlaying, setTtsPlaying] = useState(false);

  // Form Cá nhân hóa bài khấn
  const [familyHead, setFamilyHead] = useState('Nguyễn Văn An');
  const [fullNames, setFullNames] = useState('Nguyễn Văn An cùng toàn thể gia quyến');
  const [address, setAddress] = useState('Số 18 Phố Cổ Thăng Long, Hoàn Kiếm, Hà Nội');
  const [occasionDate, setOccasionDate] = useState('Mùng Một tháng Giêng');
  const [customNameDeceased, setCustomNameDeceased] = useState('Cụ Cố Nguyễn Văn Khang');

  // Lọc bài khấn
  const filteredPrayers = prayers.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Điền thông tin cá nhân hóa vào văn bản
  const getPersonalizedContent = (rawContent: string) => {
    return rawContent
      .replace(/{HO_TEN_CHU}/g, familyHead)
      .replace(/{TIN_CHU}/g, fullNames)
      .replace(/{DIA_CHI}/g, address)
      .replace(/{NGAY_LE}/g, occasionDate)
      .replace(/{TEN_NGUOI_MAT}/g, customNameDeceased);
  };

  const handleCopyText = () => {
    const text = getPersonalizedContent(selectedPrayer.content);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleTTS = () => {
    const text = getPersonalizedContent(selectedPrayer.content);
    if (ttsPlaying) {
      ttsService.stop();
      setTtsPlaying(false);
    } else {
      ttsService.speak(text, 1.0);
      setTtsPlaying(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="bg-[#7B2428] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B] shadow-xl">
        <div className="inline-flex items-center space-x-2 bg-[#5C171B] border border-[#C6A56B]/40 px-3 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
          <ScrollText className="w-3.5 h-3.5 text-[#C6A56B]" />
          <span>Kho Tàng Văn Khấn Cổ Truyền Chuẩn Xác</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-title tracking-wide mb-2">
          THƯ VIỆN VĂN KHẤN DÂN GIAN
        </h1>
        <p className="text-[#E8D4AE] font-serif text-sm sm:text-base max-w-2xl leading-relaxed">
          Tổng hợp các bài văn khấn gia tiên, sóc vọng, thần tài, khai trương, ngày giỗ theo nghi thức chuẩn mực. Cho phép cá nhân hóa tín chủ và nghe đọc trang nghiêm.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Danh mục văn khấn bên trái (Col 4) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#FFFDF9] border border-[#C6A56B]/40 rounded-xl p-4 shadow-sm">
            {/* Thanh tìm kiếm */}
            <div className="relative mb-3">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm bài khấn (mùng một, rằm, giỗ...)"
                className="w-full pl-9 pr-3 py-2 text-xs border border-stone-300 rounded-lg bg-stone-50 outline-none focus:ring-2 focus:ring-[#7B2428]"
              />
            </div>

            {/* List bài khấn */}
            <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {filteredPrayers.map((prayer) => {
                const isSelected = selectedPrayer.id === prayer.id;
                return (
                  <div
                    key={prayer.id}
                    onClick={() => {
                      setSelectedPrayer(prayer);
                      if (ttsPlaying) {
                        ttsService.stop();
                        setTtsPlaying(false);
                      }
                    }}
                    className={`p-3 rounded-lg border cursor-pointer transition ${
                      isSelected
                        ? 'bg-[#7B2428] text-[#F8F4EC] border-[#C6A56B]'
                        : 'bg-white border-stone-200 hover:border-[#C6A56B] text-stone-800'
                    }`}
                  >
                    <div className="text-xs font-semibold leading-snug">{prayer.title}</div>
                    <div className={`text-[10px] mt-1 ${isSelected ? 'text-[#E8D4AE]' : 'text-stone-500'}`}>
                      {prayer.category}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form Cá nhân hóa thông tin tín chủ */}
          <div className="bg-[#FFFDF9] border border-[#C6A56B]/40 rounded-xl p-4 shadow-sm text-xs space-y-3">
            <h4 className="font-bold font-title text-[#7B2428] uppercase border-b border-stone-200 pb-2">
              Cá Nhân Hóa Bài Khấn
            </h4>
            <div>
              <label className="block text-stone-600 mb-1">Dòng họ / Tộc</label>
              <input
                type="text"
                value={familyHead}
                onChange={(e) => setFamilyHead(e.target.value)}
                className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-stone-50"
              />
            </div>
            <div>
              <label className="block text-stone-600 mb-1">Tín chủ dâng lễ</label>
              <input
                type="text"
                value={fullNames}
                onChange={(e) => setFullNames(e.target.value)}
                className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-stone-50"
              />
            </div>
            <div>
              <label className="block text-stone-600 mb-1">Địa chỉ gia cư</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-stone-50"
              />
            </div>
            <div>
              <label className="block text-stone-600 mb-1">Dịp lễ / Ngày cúng</label>
              <input
                type="text"
                value={occasionDate}
                onChange={(e) => setOccasionDate(e.target.value)}
                className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-stone-50"
              />
            </div>
          </div>
        </div>

        {/* Nội dung bài khấn chi tiết (Col 8) */}
        <div className="lg:col-span-8">
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 sm:p-8 shadow-lg">
            {/* Header bài khấn */}
            <div className="border-b-2 border-[#C6A56B]/40 pb-4 mb-6">
              <span className="text-xs bg-[#7B2428]/10 text-[#7B2428] px-2.5 py-0.5 rounded-full font-bold">
                {selectedPrayer.category}
              </span>
              <h2 className="text-2xl font-bold font-title text-[#7B2428] mt-2 mb-1">
                {selectedPrayer.title}
              </h2>
              <p className="text-xs font-serif text-stone-500 italic">
                Thời điểm: {selectedPrayer.occasion}
              </p>
            </div>

            {/* Thanh công cụ phát giọng đọc & sao chép */}
            <div className="bg-[#F8F4EC] border border-[#C6A56B]/50 rounded-xl p-3 flex flex-wrap justify-between items-center gap-3 mb-6">
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleTTS}
                  className="bg-[#7B2428] hover:bg-[#5C171B] text-[#F8F4EC] px-4 py-2 rounded-lg text-xs font-semibold flex items-center space-x-2 shadow transition"
                >
                  {ttsPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Tạm Dừng Giọng Đọc</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Nghe Đọc Văn Khấn</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopyText}
                  className="bg-white hover:bg-stone-100 text-stone-700 border border-stone-300 px-3 py-2 rounded-lg text-xs font-medium flex items-center space-x-1.5 shadow-sm transition"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Đã Sao Chép' : 'Sao Chép Bài Khấn'}</span>
                </button>
              </div>
            </div>

            {/* Thân bài khấn */}
            <div className="font-serif text-stone-800 leading-loose text-sm sm:text-base whitespace-pre-line bg-stone-50/50 p-6 rounded-xl border border-stone-200">
              {getPersonalizedContent(selectedPrayer.content)}
            </div>

            {/* Ghi chú lễ vật */}
            <div className="mt-6 pt-4 border-t border-stone-200 text-xs text-stone-600 font-serif">
              <strong className="text-[#7B2428]">Ý nghĩa & Lưu ý chuẩn bị:</strong> {selectedPrayer.notes}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
