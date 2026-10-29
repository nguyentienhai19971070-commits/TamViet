import React, { useState, useEffect } from 'react';
import { Gender, CalendarType, BaziChartData, UserProfile, BirthProfile } from '../types';
import { generateBaziChart } from '../services/baziEngine';
import { generateBaziInterpretation, askBaziQuestion } from '../services/geminiService';
import { ttsService } from '../services/ttsService';
import { userService } from '../services/userService';
import { 
  Flame, Sparkles, Send, Play, Pause, Volume2, 
  RotateCcw, ShieldCheck, CheckCircle2, ChevronRight, User, Compass, Info, Bookmark, BookmarkCheck 
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

interface BaziModuleProps {
  currentUser: UserProfile;
  onUpdateUsage: (type: 'astrologyReports' | 'detailedQuestions') => void;
}

export const BaziModule: React.FC<BaziModuleProps> = ({ currentUser, onUpdateUsage }) => {
  const [fullName, setFullName] = useState('Trần Hoàng Nam');
  const [gender, setGender] = useState<Gender>(Gender.MALE);
  const [calendarType, setCalendarType] = useState<CalendarType>(CalendarType.SOLAR);
  const [birthYear, setBirthYear] = useState<number>(1992);
  const [birthMonth, setBirthMonth] = useState<number>(5);
  const [birthDay, setBirthDay] = useState<number>(14);
  const [birthHour, setBirthHour] = useState<string>('Thìn (07:00 - 08:59)');
  const [selectedProfileId, setSelectedProfileId] = useState<string>('');

  const [baziChart, setBaziChart] = useState<BaziChartData | null>(null);
  const [isInterpreting, setIsInterpreting] = useState<boolean>(false);
  const [question, setQuestion] = useState<string>('');
  const [isAsking, setIsAsking] = useState<boolean>(false);
  const [ttsPlaying, setTtsPlaying] = useState<boolean>(false);
  const [ttsRate, setTtsRate] = useState<number>(1.0);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const defaultProfile = userService.getDefaultBirthProfile();
    if (defaultProfile && currentUser.preferences?.autoFillBirthData) {
      applyProfile(defaultProfile);
    }
  }, []);

  const applyProfile = (p: BirthProfile) => {
    setSelectedProfileId(p.id);
    setFullName(p.name);
    setGender(p.gender);
    setCalendarType(p.calendarType);
    setBirthYear(p.birthYear);
    setBirthMonth(p.birthMonth);
    setBirthDay(p.birthDay);
    setBirthHour(p.birthHour);
  };

  const handleProfileSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const profId = e.target.value;
    setSelectedProfileId(profId);
    const found = currentUser.birthProfiles?.find(bp => bp.id === profId);
    if (found) {
      applyProfile(found);
    }
  };

  // Lập Bát Tự
  const handleCalculateBazi = () => {
    const chart = generateBaziChart(
      fullName,
      gender,
      calendarType,
      birthYear,
      birthMonth,
      birthDay,
      birthHour
    );
    setBaziChart(chart);
    setIsSaved(false);
  };

  const handleSaveToProfile = () => {
    if (!baziChart) return;
    userService.saveReport({
      type: 'BATTU',
      title: `Bát Tự Tứ Trụ – ${baziChart.fullName} (Nhật Chủ ${baziChart.dayMaster.can})`,
      profileName: baziChart.fullName,
      profileId: selectedProfileId || undefined,
      summary: baziChart.interpretation?.overview || `Nhật chủ ${baziChart.dayMaster.can} (${baziChart.dayMaster.element}). Dụng thần ${baziChart.usefulGods.dungThan}.`,
      algorithmVersion: 'BT-ZIPING-2025.2',
      data: baziChart
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  // Luận giải chuyên sâu Bát tự
  const handleGenerateInterpretation = async () => {
    if (!baziChart) return;
    if (currentUser.usage.astrologyReports >= currentUser.usage.maxAstrologyReports) {
      alert('Quý khách đã sử dụng hết lượt phân tích chuyên sâu trong kỳ hạn. Vui lòng nâng cấp gói VIP.');
      return;
    }

    setIsInterpreting(true);
    try {
      const result = await generateBaziInterpretation(baziChart);
      setBaziChart(prev => prev ? { ...prev, interpretation: result } : null);
      onUpdateUsage('astrologyReports');
    } finally {
      setIsInterpreting(false);
    }
  };

  // Hỏi đáp Bát tự
  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !baziChart) return;
    if (currentUser.usage.detailedQuestions >= currentUser.usage.maxDetailedQuestions) {
      alert('Quý khách đã dùng hết hạn mức câu hỏi chuyên sâu trong tháng.');
      return;
    }

    setIsAsking(true);
    try {
      const answer = await askBaziQuestion(baziChart, question);
      setBaziChart(prev => {
        if (!prev) return null;
        return {
          ...prev,
          qaHistory: [
            ...prev.qaHistory,
            { question, answer, timestamp: new Date().toLocaleTimeString('vi-VN') }
          ]
        };
      });
      setQuestion('');
      onUpdateUsage('detailedQuestions');
    } finally {
      setIsAsking(false);
    }
  };

  // Phát âm thanh
  const toggleTTS = (text: string) => {
    if (ttsPlaying) {
      ttsService.stop();
      setTtsPlaying(false);
    } else {
      ttsService.speak(text, ttsRate);
      setTtsPlaying(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Banner */}
      <div className="bg-[#5C171B] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B]/60 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#7B2428] border border-[#C6A56B]/50 px-3 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
            <Flame className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>Thuật Số Tứ Trụ – Uyên Hải Tử Bình Cổ Truyền</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-title text-[#F8F4EC] tracking-wide mb-3">
            BÁT TỰ – TỨ TRỤ MỆNH LÝ
          </h1>
          <p className="text-[#E8D4AE] font-serif text-sm sm:text-base leading-relaxed">
            Khám phá 4 trụ Năm, Tháng, Ngày, Giờ. Định hình cốt cách Nhật Chủ, thẩm định ngũ hành khuyết vượng, luận giải Thập Thần và tìm Dụng Thần điều hầu tương trợ bản mệnh trọn đời.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form nhập liệu (Col 4) */}
        <div className="lg:col-span-4 bg-[#FFFDF9] border border-[#C6A56B]/40 rounded-xl p-6 shadow-md h-fit">
          <h2 className="text-lg font-bold font-title text-[#7B2428] border-b border-[#C6A56B]/30 pb-3 mb-4 flex items-center justify-between">
            <span>Thông Tin Lập Bát Tự</span>
            <User className="w-4 h-4 text-[#C6A56B]" />
          </h2>

          {/* Chọn hồ sơ đã lưu */}
          {currentUser.birthProfiles && currentUser.birthProfiles.length > 0 && (
            <div className="mb-4 bg-amber-50/60 p-2.5 rounded-xl border border-amber-200">
              <label className="block text-stone-700 font-bold text-xs mb-1">
                Tự động điền từ Hồ Sơ Đã Lưu:
              </label>
              <select
                value={selectedProfileId}
                onChange={handleProfileSelectChange}
                className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white text-xs font-semibold"
              >
                {currentUser.birthProfiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.relation}) {p.isDefault ? '★ Mặc định' : ''}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="space-y-4 text-sm font-serif">
            <div>
              <label className="block font-medium text-stone-700 mb-1">Họ và tên thân chủ</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nhập tên..."
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none focus:ring-2 focus:ring-[#7B2428] font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-stone-700 mb-1">Giới tính</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender)}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none font-sans"
                >
                  <option value={Gender.MALE}>Nam (Dương Nam)</option>
                  <option value={Gender.FEMALE}>Nữ (Âm Nữ)</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Lịch pháp</label>
                <select
                  value={calendarType}
                  onChange={(e) => setCalendarType(e.target.value as CalendarType)}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none font-sans"
                >
                  <option value={CalendarType.SOLAR}>Dương Lịch</option>
                  <option value={CalendarType.LUNAR}>Âm Lịch</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Ngày</label>
                <input
                  type="number"
                  min="1"
                  max="31"
                  value={birthDay}
                  onChange={(e) => setBirthDay(parseInt(e.target.value, 10) || 1)}
                  className="w-full border border-stone-300 rounded-lg px-2.5 py-2 text-center bg-stone-50 font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Tháng</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={birthMonth}
                  onChange={(e) => setBirthMonth(parseInt(e.target.value, 10) || 1)}
                  className="w-full border border-stone-300 rounded-lg px-2.5 py-2 text-center bg-stone-50 font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Năm</label>
                <input
                  type="number"
                  min="1920"
                  max="2035"
                  value={birthYear}
                  onChange={(e) => setBirthYear(parseInt(e.target.value, 10) || 1992)}
                  className="w-full border border-stone-300 rounded-lg px-2 py-2 text-center bg-stone-50 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-stone-700 mb-1">Giờ sinh (Chi/Khung giờ)</label>
              <select
                value={birthHour}
                onChange={(e) => setBirthHour(e.target.value)}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none font-sans"
              >
                <option value="Tý (23:00 - 00:59)">Giờ Tý (23:00 - 00:59)</option>
                <option value="Sửu (01:00 - 02:59)">Giờ Sửu (01:00 - 02:59)</option>
                <option value="Dần (03:00 - 04:59)">Giờ Dần (03:00 - 04:59)</option>
                <option value="Mão (05:00 - 06:59)">Giờ Mão (05:00 - 06:59)</option>
                <option value="Thìn (07:00 - 08:59)">Giờ Thìn (07:00 - 08:59)</option>
                <option value="Tỵ (09:00 - 10:59)">Giờ Tỵ (09:00 - 10:59)</option>
                <option value="Ngọ (11:00 - 12:59)">Giờ Ngọ (11:00 - 12:59)</option>
                <option value="Mùi (13:00 - 14:59)">Giờ Mùi (13:00 - 14:59)</option>
                <option value="Thân (15:00 - 16:59)">Giờ Thân (15:00 - 16:59)</option>
                <option value="Dậu (17:00 - 18:59)">Giờ Dậu (17:00 - 18:59)</option>
                <option value="Tuất (19:00 - 20:59)">Giờ Tuất (19:00 - 20:59)</option>
                <option value="Hợi (21:00 - 22:59)">Giờ Hợi (21:00 - 22:59)</option>
              </select>
            </div>

            <button
              onClick={handleCalculateBazi}
              className="w-full bg-[#7B2428] hover:bg-[#5C171B] text-[#F8F4EC] font-bold py-3 rounded-lg shadow-md transition flex items-center justify-center space-x-2 mt-2"
            >
              <Flame className="w-5 h-5 text-[#C6A56B]" />
              <span>KHỞI LẬP TỨ TRỤ BÁT TỰ</span>
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-200 text-xs text-stone-500">
            <div className="flex justify-between items-center mb-1">
              <span>Lượt Luận Giải Bát Tự Còn Lại:</span>
              <span className="font-bold text-[#7B2428]">
                {currentUser.usage.astrologyReports}/{currentUser.usage.maxAstrologyReports}
              </span>
            </div>
          </div>
        </div>

        {/* Kết quả Bát tự (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          {!baziChart ? (
            <div className="bg-[#FFFDF9] border border-[#C6A56B]/30 rounded-xl p-12 text-center text-stone-500 shadow-sm flex flex-col items-center justify-center min-h-[420px]">
              <Flame className="w-16 h-16 text-[#C6A56B] mb-4 opacity-75" />
              <h3 className="text-xl font-bold font-title text-[#7B2428] mb-2">Chưa Khởi Tạo Bát Tự</h3>
              <p className="max-w-md text-stone-600 font-serif text-sm">
                Điền ngày giờ sinh hoặc chọn hồ sơ người thân đã lưu và nhấn "Khởi Lập Tứ Trụ Bát Tự".
              </p>
            </div>
          ) : (
            <>
              {/* Bảng 4 Trụ Năm - Tháng - Ngày - Giờ */}
              <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 shadow-md overflow-x-auto">
                <div className="flex flex-wrap justify-between items-center border-b border-[#C6A56B]/30 pb-3 mb-4 gap-2">
                  <div>
                    <span className="text-2xl font-bold font-title text-[#7B2428]">{baziChart.fullName}</span>
                    <span className="ml-3 text-xs bg-[#7B2428] text-white px-2.5 py-0.5 rounded-full font-semibold">
                      {baziChart.gender === Gender.MALE ? 'Dương Nam' : 'Âm Nữ'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleSaveToProfile}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 shadow transition ${
                        isSaved ? 'bg-emerald-700 text-white' : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                      <span>{isSaved ? 'Đã Lưu Báo Cáo' : 'Lưu Báo Cáo'}</span>
                    </button>
                    <span className="text-xs text-stone-500 font-mono">Mã: {baziChart.id}</span>
                  </div>
                </div>

                {/* Bảng 4 cột Tứ Trụ chuẩn truyền thống */}
                <div className="grid grid-cols-4 gap-3 text-center min-w-[500px]">
                  {[
                    { label: 'TRỤ GIỜ', pillar: baziChart.pillars.hour },
                    { label: 'TRỤ NGÀY (NHẬT TRỤ)', pillar: baziChart.pillars.day, isMaster: true },
                    { label: 'TRỤ THÁNG (NGUYỆT LỆNH)', pillar: baziChart.pillars.month },
                    { label: 'TRỤ NĂM', pillar: baziChart.pillars.year }
                  ].map((col, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border flex flex-col justify-between ${
                        col.isMaster
                          ? 'bg-[#C6A56B]/20 border-2 border-[#7B2428] shadow-md'
                          : 'bg-stone-50 border-stone-200'
                      }`}
                    >
                      <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-2">
                        {col.label}
                      </div>

                      {/* Thập thần Thiên Can */}
                      <div className="text-[11px] font-semibold text-amber-800 mb-1">
                        {col.pillar.canTenGod}
                      </div>

                      {/* Thiên can to */}
                      <div className="text-3xl font-extrabold font-title text-[#7B2428] my-1">
                        {col.pillar.can}
                      </div>

                      {/* Địa chi to */}
                      <div className="text-2xl font-bold font-title text-stone-800 my-1">
                        {col.pillar.chi}
                      </div>

                      {/* Nạp âm */}
                      <div className="text-[11px] text-stone-600 font-serif italic my-1">
                        {col.pillar.napAm}
                      </div>

                      {/* Tàng can & Thập thần */}
                      <div className="pt-2 border-t border-stone-200/80 mt-2 text-[10px] space-y-1 text-left">
                        <div className="text-stone-400 font-bold uppercase text-[9px]">Tàng Can:</div>
                        {col.pillar.hiddenCans.map((h, i) => (
                          <div key={i} className="flex justify-between text-stone-700">
                            <span className="font-semibold">{h.can}</span>
                            <span className="text-stone-500">{h.tenGod}</span>
                          </div>
                        ))}
                      </div>

                      {/* Vòng Trường sinh */}
                      <div className="mt-2 pt-1 border-t border-stone-200 text-[10px] text-[#7B2428] font-semibold">
                        {col.pillar.trangSinh}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Thông tin Nhật Chủ & Dụng Thần */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-xl p-5 shadow-sm">
                  <h4 className="font-bold font-title text-[#7B2428] text-sm mb-2 flex items-center space-x-2">
                    <User className="w-4 h-4 text-[#C6A56B]" />
                    <span>Nhật Chủ – Tâm Điểm Vận Mệnh</span>
                  </h4>
                  <div className="text-xs space-y-2 text-stone-700 font-serif">
                    <div>
                      Nhật Nguyên: <strong className="text-base text-[#7B2428]">{baziChart.dayMaster.can}</strong> ({baziChart.dayMaster.element} {baziChart.dayMaster.polarity})
                    </div>
                    <div>
                      Khí Thế Bản Thân: <span className="bg-[#7B2428] text-white px-2 py-0.5 rounded font-bold text-[11px]">{baziChart.dayMaster.strength}</span>
                    </div>
                    <div className="text-stone-600 italic">
                      Tượng trưng: {baziChart.dayMaster.nature}
                    </div>
                  </div>
                </div>

                <div className="bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-xl p-5 shadow-sm">
                  <h4 className="font-bold font-title text-[#7B2428] text-sm mb-2 flex items-center space-x-2">
                    <Compass className="w-4 h-4 text-[#C6A56B]" />
                    <span>Hệ Thống Dụng Thần Khai Vận</span>
                  </h4>
                  <div className="text-xs space-y-1.5 text-stone-700 font-serif">
                    <div>
                      <span className="font-semibold text-emerald-800">Dụng Thần:</span> {baziChart.usefulGods.dungThan}
                    </div>
                    <div>
                      <span className="font-semibold text-teal-800">Hỷ Thần:</span> {baziChart.usefulGods.hyThan}
                    </div>
                    <div>
                      <span className="font-semibold text-rose-800">Kỵ Thần:</span> {baziChart.usefulGods.kyThan}
                    </div>
                    <div>
                      <span className="font-semibold text-stone-600">Cừu Thần:</span> {baziChart.usefulGods.cuuThan}
                    </div>
                  </div>
                </div>
              </div>

              {/* Biểu Đồ Ngũ Hành Khuyết Vượng (Recharts) */}
              <div className="bg-[#FFFDF9] border border-stone-200 rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold font-title text-[#7B2428] text-sm">
                    Tỷ Lệ Ngũ Hành Khuyết Vượng (Kim - Mộc - Thủy - Hỏa - Thổ)
                  </h4>
                  <span className="text-xs text-stone-500">Đơn vị: % Khí trường</span>
                </div>

                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={baziChart.elementBalances}>
                      <XAxis dataKey="element" tick={{ fontSize: 12, fill: '#30241D' }} />
                      <YAxis unit="%" />
                      <Tooltip formatter={(val: number) => [`${val}%`, 'Tỷ lệ']} />
                      <Bar dataKey="percentage" radius={[6, 6, 0, 0]}>
                        {baziChart.elementBalances.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-5 gap-2 mt-4 text-center text-xs">
                  {baziChart.elementBalances.map((item, idx) => (
                    <div key={idx} className="p-2 rounded bg-stone-50 border border-stone-200">
                      <div className="font-bold text-stone-800">{item.element}</div>
                      <div className="text-xs font-semibold" style={{ color: item.color }}>{item.percentage}%</div>
                      <div className="text-[10px] text-stone-500 mt-0.5">{item.status}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Báo Cáo Luận Giải Chuyên Sâu */}
              <div className="bg-[#F8F4EC] border-2 border-[#C6A56B] rounded-xl p-6 shadow-md">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold font-title text-[#7B2428] flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-[#C6A56B]" />
                      <span>Luận Giải Bát Tự Chuyên Sâu – Tử Bình Mệnh Lý</span>
                    </h3>
                    <p className="text-xs text-stone-600 font-serif">
                      Phân tích cốt cách, thời vận công danh, tiền tài, gia đạo và phương pháp cải vận bằng dụng thần.
                    </p>
                  </div>

                  <button
                    onClick={handleGenerateInterpretation}
                    disabled={isInterpreting}
                    className="bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-[#F8F4EC] px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition flex items-center space-x-2"
                  >
                    {isInterpreting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#C6A56B] border-t-transparent rounded-full animate-spin"></div>
                        <span>Đang Chiêm Nghiệm Khí Số Bát Tự...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-[#C6A56B]" />
                        <span>{baziChart.interpretation ? 'Luận Giải Lại' : 'Nhận Luận Giải Bát Tự'}</span>
                      </>
                    )}
                  </button>
                </div>

                {baziChart.interpretation && (
                  <div className="space-y-5 mt-4 pt-4 border-t border-[#C6A56B]/30 font-serif text-sm leading-relaxed text-stone-800">
                    {/* Thanh Audio Thuyết Minh */}
                    <div className="bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-lg p-3 flex flex-wrap justify-between items-center gap-3">
                      <div className="flex items-center space-x-2">
                        <Volume2 className="w-5 h-5 text-[#7B2428]" />
                        <span className="font-semibold text-xs text-stone-700">Nghe Thuyết Minh Báo Cáo Bát Tự</span>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="text-xs text-stone-500 flex items-center space-x-1">
                          <span>Tốc độ:</span>
                          {[0.75, 1.0, 1.25].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => {
                                setTtsRate(rate);
                                ttsService.setRate(rate);
                              }}
                              className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                                ttsRate === rate ? 'bg-[#7B2428] text-white font-bold' : 'bg-stone-200 text-stone-700'
                              }`}
                            >
                              {rate}x
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={() => toggleTTS(baziChart.interpretation?.overview + '. ' + baziChart.interpretation?.careerAndWealth)}
                          className="bg-[#7B2428] hover:bg-[#5C171B] text-[#F8F4EC] px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 shadow"
                        >
                          {ttsPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                          <span>{ttsPlaying ? 'Tạm Dừng' : 'Nghe Thuyết Minh'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">I. Phối Hợp Tứ Trụ & Khí Số</h5>
                        <p>{baziChart.interpretation.overview}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">II. Cốt Cách Nhật Chủ Bản Mệnh</h5>
                        <p>{baziChart.interpretation.dayMasterAnalysis}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">III. Cách Cục Thập Thần</h5>
                        <p>{baziChart.interpretation.tenGodsAnalysis}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">IV. Công Danh, Sự Nghiệp & Tài Khố</h5>
                        <p>{baziChart.interpretation.careerAndWealth}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">V. Hôn Nhân, Phu Thê & Gia Đạo</h5>
                        <p>{baziChart.interpretation.loveAndFamily}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">VI. Dụng Thần Điều Hầu & Cải Vận</h5>
                        <p>{baziChart.interpretation.remedyAndFengShui}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Hỏi Đáp Bát Tự */}
              <div className="bg-[#FFFDF9] border border-[#C6A56B]/50 rounded-xl p-5 shadow-sm">
                <h3 className="font-bold font-title text-[#7B2428] text-base mb-2">Hỏi Đáp Chuyên Sâu Về Bát Tự</h3>
                <p className="text-xs text-stone-600 mb-4 font-serif">
                  Hỏi về Dụng thần, ngành nghề phù hợp, thời điểm đại vận chuyển tiếp hoặc cách cân bằng ngũ hành khuyết vượng.
                </p>

                {baziChart.qaHistory.length > 0 && (
                  <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-1">
                    {baziChart.qaHistory.map((qa, index) => (
                      <div key={index} className="bg-stone-50 border border-stone-200 rounded-lg p-3 text-xs space-y-1">
                        <div className="font-bold text-[#7B2428] flex justify-between">
                          <span>Hỏi: {qa.question}</span>
                          <span className="text-[10px] text-stone-400 font-normal">{qa.timestamp}</span>
                        </div>
                        <div className="text-stone-700 font-serif leading-relaxed pt-1 border-t border-stone-200/60">
                          {qa.answer}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleAskQuestion} className="flex gap-2">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ví dụ: Dụng thần của tôi là gì và nên dùng vật phẩm màu gì để cải vận?"
                    className="flex-1 border border-stone-300 rounded-lg px-3 py-2 text-sm bg-stone-50 outline-none focus:ring-2 focus:ring-[#7B2428]"
                  />
                  <button
                    type="submit"
                    disabled={isAsking || !question.trim()}
                    className="bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-[#F8F4EC] px-4 py-2 rounded-lg text-sm font-semibold flex items-center space-x-1.5 transition"
                  >
                    {isAsking ? (
                      <div className="w-4 h-4 border-2 border-[#C6A56B] border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Gửi Câu Hỏi</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
