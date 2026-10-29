import React, { useState, useEffect } from 'react';
import { 
  Gender, CalendarType, TuViChartData, PalaceData, 
  UserProfile, TuViSchool, StarCombination, BirthProfile 
} from '../types';
import { generateTuViChart } from '../services/tuviEngine';
import { generateTuViInterpretation, askAstrologyQuestion } from '../services/geminiService';
import { ttsService } from '../services/ttsService';
import { userService } from '../services/userService';
import { PrintReportModal } from './PrintReportModal';
import { 
  Compass, Play, Pause, Volume2, Send, Printer, 
  RotateCcw, Sparkles, AlertCircle, CheckCircle2, ChevronRight, 
  User, BookOpen, Layers, ShieldCheck, Scale, Info, X, BookmarkCheck, Bookmark 
} from 'lucide-react';

interface TuViModuleProps {
  currentUser: UserProfile;
  onUpdateUsage: (type: 'astrologyReports' | 'detailedQuestions') => void;
}

export const TuViModule: React.FC<TuViModuleProps> = ({ currentUser, onUpdateUsage }) => {
  // Input Form States
  const [fullName, setFullName] = useState('Nguyễn Văn An');
  const [gender, setGender] = useState<Gender>(Gender.MALE);
  const [calendarType, setCalendarType] = useState<CalendarType>(CalendarType.SOLAR);
  const [school, setSchool] = useState<TuViSchool>(TuViSchool.NAM_PHAI);
  const [birthYear, setBirthYear] = useState<number>(1996);
  const [birthMonth, setBirthMonth] = useState<number>(8);
  const [birthDay, setBirthDay] = useState<number>(18);
  const [birthHour, setBirthHour] = useState<string>('Thìn (07:00 - 08:59)');
  const [selectedProfileId, setSelectedProfileId] = useState<string>('');

  // Results State
  const [chart, setChart] = useState<TuViChartData | null>(null);
  const [selectedPalace, setSelectedPalace] = useState<PalaceData | null>(null);
  const [isInterpreting, setIsInterpreting] = useState<boolean>(false);
  const [question, setQuestion] = useState<string>('');
  const [isAsking, setIsAsking] = useState<boolean>(false);
  const [ttsPlaying, setTtsPlaying] = useState<boolean>(false);
  const [ttsRate, setTtsRate] = useState<number>(1.0);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isResearchModalOpen, setIsResearchModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Tự động nạp hồ sơ sinh mặc định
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
    setPYear(p.birthYear);
    setPMonth(p.birthMonth);
    setPDay(p.birthDay);
    setPHour(p.birthHour);
  };

  const handleProfileSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const profId = e.target.value;
    setSelectedProfileId(profId);
    const found = currentUser.birthProfiles?.find(bp => bp.id === profId);
    if (found) {
      applyProfile(found);
    }
  };

  // Xử lý Lập Lá Số
  const handleCalculateChart = () => {
    const newChart = generateTuViChart(
      fullName,
      gender,
      calendarType,
      birthYear,
      birthMonth,
      birthDay,
      birthHour,
      school
    );
    setChart(newChart);
    setSelectedPalace(newChart.palaces.find(p => p.name === 'Mệnh') || newChart.palaces[0]);
    setIsSaved(false);
  };

  // Lưu lá số vào hồ sơ tài khoản
  const handleSaveToProfile = () => {
    if (!chart) return;
    userService.saveReport({
      type: 'TUVI',
      title: `Lá Số Tử Vi – ${chart.fullName} (${chart.element})`,
      profileName: chart.fullName,
      profileId: selectedProfileId || undefined,
      summary: chart.interpretation?.overview || `Lá số bản mệnh ${chart.element}, Cục ${chart.ruler}. Thân cư ${chart.bodyPalaceName}.`,
      algorithmVersion: chart.ruleVersion,
      data: chart
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  // Kích hoạt Luận Giải Chuyên Sâu
  const handleGenerateInterpretation = async () => {
    if (!chart) return;
    if (currentUser.usage.astrologyReports >= currentUser.usage.maxAstrologyReports) {
      alert('Quý khách đã sử dụng hết lượt luận giải chuyên sâu trong kỳ hạn. Vui lòng nâng cấp gói VIP để tiếp tục.');
      return;
    }

    setIsInterpreting(true);
    try {
      const result = await generateTuViInterpretation(chart);
      setChart(prev => prev ? { ...prev, interpretation: result } : null);
      onUpdateUsage('astrologyReports');
    } finally {
      setIsInterpreting(false);
    }
  };

  // Hỏi đáp lá số
  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !chart) return;
    if (currentUser.usage.detailedQuestions >= currentUser.usage.maxDetailedQuestions) {
      alert('Quý khách đã dùng hết hạn mức câu hỏi chuyên sâu trong tháng.');
      return;
    }

    setIsAsking(true);
    try {
      const answer = await askAstrologyQuestion(chart, question);
      setChart(prev => {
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

  // Điều khiển âm thanh Thuyết Minh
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
      {/* Module Title Banner */}
      <div className="bg-[#7B2428] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B]/60 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-10">
          <Compass className="w-80 h-80" />
        </div>
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#5C171B] border border-[#C6A56B]/50 px-3 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>Khoa Học Thuật Số Cổ Truyền – Kế Thừa Tinh Hoa Cổ Học</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-title text-[#F8F4EC] tracking-wide mb-3">
            LẬP LÁ SỐ TỬ VI ĐẨU SỐ TOÀN THƯ
          </h1>
          <p className="text-[#E8D4AE] font-serif text-sm sm:text-base leading-relaxed">
            Hệ thống an sao 12 cung độc lập theo toán học thiên văn phương Đông. Tích hợp phân phái Nam Phái (Tam Hợp Tinh Đẩu) và Bắc Phái (Tứ Hóa Phi Tinh), tự động nhận diện các Cách Cục Thượng Phẩm và luận giải vận mệnh nhân văn.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setIsResearchModalOpen(true)}
              className="bg-[#C6A56B] hover:bg-[#b5955a] text-[#30241D] text-xs font-bold px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 shadow transition"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Đối Soát Khoa Học: Cổ Học vs Tâm Việt</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form nhập thông tin (Col 4) */}
        <div className="lg:col-span-4 bg-[#FFFDF9] border border-[#C6A56B]/40 rounded-xl p-6 shadow-md h-fit">
          <div className="flex justify-between items-center border-b border-[#C6A56B]/30 pb-3 mb-4">
            <h2 className="text-lg font-bold font-title text-[#7B2428] flex items-center space-x-1.5">
              <User className="w-4 h-4 text-[#C6A56B]" />
              <span>Thông Tin Thân Chủ</span>
            </h2>
          </div>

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
                placeholder="Nhập đầy đủ họ tên..."
                className="w-full border border-stone-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#7B2428] focus:border-transparent outline-none bg-stone-50 font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-stone-700 mb-1">Giới tính</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender)}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 focus:ring-2 focus:ring-[#7B2428] outline-none font-sans"
                >
                  <option value={Gender.MALE}>Nam (Dương cơ)</option>
                  <option value={Gender.FEMALE}>Nữ (Âm nhu)</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Lịch pháp</label>
                <select
                  value={calendarType}
                  onChange={(e) => setCalendarType(e.target.value as CalendarType)}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 focus:ring-2 focus:ring-[#7B2428] outline-none font-sans"
                >
                  <option value={CalendarType.SOLAR}>Dương Lịch</option>
                  <option value={CalendarType.LUNAR}>Âm Lịch</option>
                </select>
              </div>
            </div>

            {/* Trường phái khảo cứu */}
            <div>
              <label className="block font-medium text-stone-700 mb-1">Trường phái khảo cứu:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSchool(TuViSchool.NAM_PHAI)}
                  className={`p-2 rounded-lg border text-xs font-bold transition text-center ${
                    school === TuViSchool.NAM_PHAI
                      ? 'bg-[#7B2428] text-white border-[#7B2428]'
                      : 'bg-stone-50 text-stone-700 border-stone-300 hover:bg-stone-100'
                  }`}
                >
                  <div>Nam Phái</div>
                  <div className="text-[9px] font-normal opacity-80">Tam Hợp & Tinh Đẩu</div>
                </button>
                <button
                  type="button"
                  onClick={() => setSchool(TuViSchool.BAC_PHAI)}
                  className={`p-2 rounded-lg border text-xs font-bold transition text-center ${
                    school === TuViSchool.BAC_PHAI
                      ? 'bg-[#7B2428] text-white border-[#7B2428]'
                      : 'bg-stone-50 text-stone-700 border-stone-300 hover:bg-stone-100'
                  }`}
                >
                  <div>Bắc Phái</div>
                  <div className="text-[9px] font-normal opacity-80">Tứ Hóa Phi Tinh</div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Ngày sinh</label>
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
                <label className="block text-xs font-medium text-stone-700 mb-1">Tháng sinh</label>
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
                <label className="block text-xs font-medium text-stone-700 mb-1">Năm sinh</label>
                <input
                  type="number"
                  min="1920"
                  max="2035"
                  value={birthYear}
                  onChange={(e) => setBirthYear(parseInt(e.target.value, 10) || 1996)}
                  className="w-full border border-stone-300 rounded-lg px-2 py-2 text-center bg-stone-50 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-stone-700 mb-1">Giờ sinh (Chi/Khung giờ)</label>
              <select
                value={birthHour}
                onChange={(e) => setBirthHour(e.target.value)}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 focus:ring-2 focus:ring-[#7B2428] outline-none font-sans"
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
              onClick={handleCalculateChart}
              className="w-full bg-[#7B2428] hover:bg-[#5C171B] text-[#F8F4EC] font-bold py-3 rounded-lg shadow-md transition transform active:scale-95 flex items-center justify-center space-x-2 mt-2"
            >
              <Compass className="w-5 h-5 text-[#C6A56B]" />
              <span>KHỞI TẠO THIÊN ĐỊA BÀN</span>
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-200 text-xs text-stone-500 space-y-1">
            <div className="flex justify-between items-center">
              <span>Quy tắc Engine:</span>
              <span className="font-mono font-bold text-[#7B2428]">Hi Di Trần Đoàn v2025</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Hạn mức chuyên sâu còn lại:</span>
              <span className="font-bold text-[#7B2428]">
                {currentUser.usage.astrologyReports}/{currentUser.usage.maxAstrologyReports}
              </span>
            </div>
          </div>
        </div>

        {/* Bàn cờ 12 Cung Lá Số & Chi Tiết (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          {!chart ? (
            <div className="bg-[#FFFDF9] border border-[#C6A56B]/30 rounded-xl p-12 text-center text-stone-500 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
              <Compass className="w-16 h-16 text-[#C6A56B] mb-4 animate-spin-slow opacity-80" />
              <h3 className="text-xl font-bold font-title text-[#7B2428] mb-2">Chưa Khởi Tạo Lá Số</h3>
              <p className="max-w-md text-stone-600 font-serif text-sm">
                Vui lòng điền họ tên, ngày tháng năm sinh hoặc chọn hồ sơ người thân đã lưu, sau đó nhấn "Khởi Tạo Thiên Địa Bàn".
              </p>
            </div>
          ) : (
            <>
              {/* Thẻ tóm tắt Thiên Bàn */}
              <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-xl p-5 shadow-md">
                <div className="flex flex-wrap justify-between items-center border-b border-[#C6A56B]/30 pb-3 gap-2">
                  <div>
                    <span className="text-xl font-bold font-title text-[#7B2428]">{chart.fullName}</span>
                    <span className="ml-3 text-xs bg-[#7B2428] text-white px-2.5 py-0.5 rounded-full font-semibold">
                      {chart.yinYang} ({chart.direction} hành)
                    </span>
                    <span className="ml-2 text-xs bg-[#C6A56B]/20 text-[#7B2428] border border-[#C6A56B] px-2 py-0.5 rounded font-bold">
                      {chart.school === TuViSchool.NAM_PHAI ? 'Nam Phái Tam Hợp' : 'Bắc Phái Phi Tinh'}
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
                      <span>{isSaved ? 'Đã Lưu Vào Hồ Sơ' : 'Lưu Lá Số'}</span>
                    </button>

                    <button
                      onClick={() => setIsPrintModalOpen(true)}
                      className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 shadow transition"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>In Bản Cứng A4</span>
                    </button>
                    <span className="text-xs text-stone-500 font-mono">Mã: {chart.id}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 text-xs font-serif">
                  <div>
                    <span className="text-stone-500">Dương lịch:</span> <strong className="text-stone-800">{chart.birthDateSolar}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500">Âm lịch:</span> <strong className="text-stone-800">{chart.birthDateLunar}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500">Bản mệnh:</span> <strong className="text-[#7B2428]">{chart.element}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500">Cục số:</span> <strong className="text-stone-800">{chart.ruler}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500">Mệnh chủ:</span> <strong className="text-stone-800">{chart.destinyMaster}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500">Thân chủ:</span> <strong className="text-stone-800">{chart.bodyMaster}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500">Thân cư:</span> <strong className="text-stone-800">{chart.bodyPalaceName}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500">Giờ sinh:</span> <strong className="text-stone-800">{chart.birthHour}</strong>
                  </div>
                </div>
              </div>

              {/* Nhận Diện Các Cách Cục Cổ Truyền (Star Combinations) */}
              {chart.identifiedCombinations.length > 0 && (
                <div className="bg-[#F8F4EC] border-2 border-[#C6A56B] rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold font-title text-[#7B2428] text-xs uppercase tracking-wider mb-2 flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#C6A56B]" />
                    <span>Cách Cục Cổ Truyền Nhận Diện ({chart.identifiedCombinations.length} cách cục)</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {chart.identifiedCombinations.map((comb, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-lg border border-stone-200 text-xs font-serif">
                        <div className="flex justify-between items-center mb-1">
                          <strong className="text-[#7B2428] font-title">{comb.name}</strong>
                          <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-mono font-bold">
                            {comb.classification}
                          </span>
                        </div>
                        <p className="text-stone-600 line-clamp-2 text-[11px]">{comb.description}</p>
                        <div className="text-[10px] text-stone-400 mt-1 italic">Nguồn: {comb.historicalReference}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bàn Cờ 12 Cung Lưới 4x3 truyền thống */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#7B2428]">
                    Địa Bàn 12 Cung (Nhấn để chọn cung quan sát)
                  </h3>
                  <span className="text-xs text-stone-500">Cung đang xem: <strong className="text-[#7B2428]">{selectedPalace?.name}</strong> ({selectedPalace?.stem} {selectedPalace?.branch})</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {chart.palaces.map((p) => {
                    const isSelected = selectedPalace?.id === p.id;
                    const isMenh = p.name === 'Mệnh';

                    return (
                      <div
                        key={p.id}
                        onClick={() => setSelectedPalace(p)}
                        className={`p-3 rounded-xl border cursor-pointer transition relative min-h-[140px] flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#C6A56B]/20 border-2 border-[#7B2428] shadow-md ring-2 ring-[#7B2428]/30'
                            : 'bg-[#FFFDF9] border-stone-200 hover:border-[#C6A56B]'
                        }`}
                      >
                        {/* Header Cung */}
                        <div className="flex justify-between items-start">
                          <div className="flex items-center space-x-1">
                            <span className={`text-xs font-bold font-title ${isMenh ? 'text-[#7B2428] text-sm underline' : 'text-stone-800'}`}>
                              {p.name}
                            </span>
                            {p.isBodyPalace && (
                              <span className="text-[9px] bg-amber-200 text-amber-900 px-1 rounded font-bold">Thân</span>
                            )}
                          </div>
                          <span className="text-[10px] font-mono text-stone-500 font-bold">{p.stem} {p.branch}</span>
                        </div>

                        {/* Chính tinh & Miếu hãm */}
                        <div className="my-1.5 space-y-0.5">
                          {p.majorStars.length === 0 ? (
                            <span className="text-[11px] text-stone-400 italic">Vô chính diệu</span>
                          ) : (
                            p.majorStars.map((ms, idx) => (
                              <div key={idx} className="flex justify-between items-center text-[11px]">
                                <span className={`font-semibold ${ms.auspicious ? 'text-[#7B2428]' : 'text-indigo-900'}`}>
                                  {ms.name}
                                </span>
                                <span className={`text-[9px] px-1 rounded ${
                                  ms.brightness === 'Miếu' ? 'bg-amber-100 text-amber-900 font-bold' :
                                  ms.brightness === 'Vượng' ? 'bg-emerald-50 text-emerald-800 font-bold' :
                                  ms.brightness === 'Hãm' ? 'bg-rose-50 text-rose-800' : 'bg-stone-100 text-stone-600'
                                }`}>
                                  {ms.brightness}
                                </span>
                              </div>
                            ))
                          )}
                        </div>

                        {/* Tứ Hóa & Tuần / Triệt */}
                        <div className="flex flex-wrap gap-1 my-1">
                          {p.transformations.map((t, idx) => (
                            <span key={idx} className="text-[9px] bg-[#7B2428] text-white px-1 rounded font-bold">
                              {t}
                            </span>
                          ))}
                          {p.tuanKhong && (
                            <span className="text-[9px] bg-stone-700 text-white px-1 rounded font-mono">Tuần</span>
                          )}
                          {p.trietKhong && (
                            <span className="text-[9px] bg-red-700 text-white px-1 rounded font-mono">Triệt</span>
                          )}
                        </div>

                        {/* Vòng Thái Tuế & Đại Hạn */}
                        <div className="pt-1 border-t border-stone-100 flex justify-between items-center text-[10px] text-stone-500 font-serif">
                          <span className="text-amber-800 truncate">{p.thaiTueCycleStar}</span>
                          <span className="font-mono font-bold text-stone-700">{p.greatCycle}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Thông tin chi tiết cung được chọn */}
              {selectedPalace && (
                <div className="bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-xl p-5 shadow-sm space-y-3">
                  <h4 className="font-bold text-[#7B2428] font-title flex items-center justify-between border-b border-stone-200 pb-2">
                    <span>Chi Tiết Cung: {selectedPalace.name} ({selectedPalace.stem} {selectedPalace.branch})</span>
                    <span className="text-xs font-normal text-stone-500">
                      Tam hợp: {selectedPalace.triad} | Xung chiếu: {selectedPalace.opposite}
                    </span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-serif">
                    <div>
                      <div className="font-semibold text-stone-700 mb-1">Chính Tinh Tọa Thủ:</div>
                      <div className="space-y-1">
                        {selectedPalace.majorStars.length === 0 ? (
                          <div className="text-stone-400 italic">Không có chính tinh tọa thủ (Vô chính diệu). Cần mượn tinh đẩu từ cung xung chiếu {selectedPalace.opposite}.</div>
                        ) : (
                          selectedPalace.majorStars.map((s, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <span className="w-2 h-2 rounded-full bg-[#7B2428]"></span>
                              <strong className="text-stone-800">{s.name}</strong>
                              <span className="text-stone-500 font-bold">({s.brightness})</span>
                              <span className="text-[10px] bg-stone-100 px-1.5 py-0.5 rounded text-stone-600">Hành {s.element}</span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <div>
                      <div className="font-semibold text-stone-700 mb-1">Các Vòng Tinh Đẩu & Tứ Hóa:</div>
                      <div className="space-y-1 text-stone-600">
                        <div>Vòng Thái Tuế: <strong>{selectedPalace.thaiTueCycleStar}</strong></div>
                        <div>Vòng Lộc Tồn: <strong>{selectedPalace.locTonCycleStar}</strong></div>
                        <div>Vòng Tràng Sinh: <strong>{selectedPalace.trangSinhCycleStar}</strong></div>
                        {selectedPalace.transformations.length > 0 && (
                          <div className="text-[#7B2428] font-bold">Khí Tượng Tứ Hóa: {selectedPalace.transformations.join(', ')}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Khu vực kích hoạt Luận Giải Chuyên Sâu */}
              <div className="bg-[#F8F4EC] border-2 border-[#C6A56B] rounded-xl p-6 shadow-md">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold font-title text-[#7B2428] flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-[#C6A56B]" />
                      <span>Luận Giải Chuyên Sâu & Cốt Cách Bản Mệnh</span>
                    </h3>
                    <p className="text-xs text-stone-600 font-serif">
                      Chiêm nghiệm tổng hòa 12 cung, phân tích cách cục cổ truyền và định hướng phương pháp tu thân tích đức.
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setIsPrintModalOpen(true)}
                      className="bg-white hover:bg-stone-100 text-[#7B2428] border border-[#7B2428] px-4 py-2.5 rounded-lg font-bold text-xs shadow-sm transition flex items-center space-x-1.5"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Bản In Khổ A4</span>
                    </button>

                    <button
                      onClick={handleGenerateInterpretation}
                      disabled={isInterpreting}
                      className="bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-[#F8F4EC] px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition flex items-center space-x-2"
                    >
                      {isInterpreting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#C6A56B] border-t-transparent rounded-full animate-spin"></div>
                          <span>Đang Chiêm Nghiệm & Luận Giải...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-[#C6A56B]" />
                          <span>{chart.interpretation ? 'Luận Giải Lại' : 'Nhận Luận Giải Chuyên Sâu'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {chart.interpretation && (
                  <div className="space-y-5 mt-4 pt-4 border-t border-[#C6A56B]/30 font-serif text-sm leading-relaxed text-stone-800">
                    {/* Thanh công cụ Audio Thuyết Minh */}
                    <div className="bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-lg p-3 flex flex-wrap justify-between items-center gap-3">
                      <div className="flex items-center space-x-2">
                        <Volume2 className="w-5 h-5 text-[#7B2428]" />
                        <span className="font-semibold text-xs text-stone-700">Nghe Thuyết Minh Bài Luận Giải</span>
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
                          onClick={() => toggleTTS(chart.interpretation?.overview + '. ' + chart.interpretation?.career)}
                          className="bg-[#7B2428] hover:bg-[#5C171B] text-[#F8F4EC] px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 shadow"
                        >
                          {ttsPlaying ? (
                            <>
                              <Pause className="w-3.5 h-3.5" />
                              <span>Tạm Dừng</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>Nghe Thuyết Minh</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">I. Tổng Quan Căn Bản Vận Mệnh</h5>
                        <p>{chart.interpretation.overview}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">II. Khí Chất & Tính Cách Cốt Lõi</h5>
                        <p>{chart.interpretation.personality}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">III. Cung Quan Lộc – Sự Nghiệp & Lãnh Đạo</h5>
                        <p>{chart.interpretation.career}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">IV. Cung Tài Bạch – Lộc Vận & Tích Lũy</h5>
                        <p>{chart.interpretation.wealth}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">V. Cung Phu Thê – Hôn Nhân & Gia Đạo</h5>
                        <p>{chart.interpretation.loveMarriage}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">VI. Đại Hạn & Vận Trình Luân Chuyển</h5>
                        <p>{chart.interpretation.fortuneCycles}</p>
                      </div>
                    </div>

                    {chart.interpretation.combinationsAnalysis && (
                      <div className="bg-white p-4 rounded-lg border border-amber-300">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">VII. Luận Giải Chi Tiết Các Cách Cục Đặc Biệt</h5>
                        <p>{chart.interpretation.combinationsAnalysis}</p>
                      </div>
                    )}

                    {chart.interpretation.feiXingPerspective && (
                      <div className="bg-white p-4 rounded-lg border border-stone-200">
                        <h5 className="font-bold font-title text-[#7B2428] mb-2 text-base">VIII. Góc Nhìn Khảo Cứu: {chart.school === TuViSchool.BAC_PHAI ? 'Bắc Phái Phi Tinh' : 'Nam Phái Tam Hợp'}</h5>
                        <p>{chart.interpretation.feiXingPerspective}</p>
                      </div>
                    )}

                    <div className="bg-amber-50/80 border-l-4 border-[#C6A56B] p-4 rounded-r-lg text-amber-950">
                      <h5 className="font-bold font-title mb-1 text-sm text-[#7B2428]">Lời Khuyên Tu Dưỡng Cốt Lõi:</h5>
                      <p className="italic">{chart.interpretation.advice}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Phần Hỏi Đáp Lá Số */}
              <div className="bg-[#FFFDF9] border border-[#C6A56B]/50 rounded-xl p-5 shadow-sm">
                <h3 className="font-bold font-title text-[#7B2428] text-base mb-2">Hỏi Đáp Chuyên Đề Về Lá Số</h3>
                <p className="text-xs text-stone-600 mb-4 font-serif">
                  Đặt câu hỏi về các cung, sao cụ thể, thời điểm hanh thông hay các thắc mắc về định hướng sự nghiệp.
                </p>

                {chart.qaHistory.length > 0 && (
                  <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-1">
                    {chart.qaHistory.map((qa, index) => (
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
                    placeholder="Ví dụ: Cung Quan Lộc của tôi có cách cục này thì nên lưu ý điều gì khi hợp tác?"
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

      {/* Modal Bảng Đối Soát Nghiên Cứu: tuvi.cohoc.net vs Tâm Việt */}
      {isResearchModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative my-8 text-xs font-serif leading-relaxed">
            <button
              onClick={() => setIsResearchModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-[#C6A56B]/40 pb-3 mb-4">
              <span className="text-[10px] bg-[#7B2428] text-white px-2 py-0.5 rounded font-mono uppercase">
                Báo Cáo Nghiên Cứu Thuật Số Học Thuật
              </span>
              <h3 className="text-xl font-bold font-title text-[#7B2428] mt-1">
                BẢNG SO SÁNH CHỨC NĂNG THAM KHẢO VÀ ENGINE TỰ PHÁT TRIỂN
              </h3>
              <p className="text-stone-500 text-[11px] mt-0.5">
                Đối chiếu giữa nền tảng tham khảo (tuvi.cohoc.net) và giải pháp độc lập Tâm Việt.
              </p>
            </div>

            <div className="overflow-x-auto mb-4">
              <table className="w-full text-left border border-stone-200">
                <thead>
                  <tr className="bg-stone-100 text-stone-800 font-bold uppercase text-[10px] border-b">
                    <th className="p-2.5">Tiêu Chí Khảo Sát</th>
                    <th className="p-2.5">Tham Khảo (Cohoc.net)</th>
                    <th className="p-2.5 text-[#7B2428]">Tâm Việt (Tự Phát Triển)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  <tr>
                    <td className="p-2.5 font-bold">1. Engine An Sao 12 Cung</td>
                    <td className="p-2.5 text-stone-600">Dựa trên thư viện truyền thống cơ bản</td>
                    <td className="p-2.5 text-emerald-800 font-semibold">Thuật toán ma trận toán học Cục, Tử Vi, Tuần/Triệt, 14 Chính Tinh miếu hãm chuẩn Hi Di Trần Đoàn</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">2. Phân Tách Trường Phái</td>
                    <td className="p-2.5 text-stone-600">Chủ yếu thuần Nam Phái tam hợp</td>
                    <td className="p-2.5 text-emerald-800 font-semibold">Tùy chọn Nam Phái (Tam Hợp Tinh Đẩu) và Bắc Phái (Tứ Hóa Phi Tinh luân chuyển)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">3. Nhận Diện Cách Cục</td>
                    <td className="p-2.5 text-stone-600">Người xem tự quan sát</td>
                    <td className="p-2.5 text-emerald-800 font-semibold">Tự động phát hiện Tử Phủ Vũ Tướng, Sát Phá Tham, Cơ Nguyệt Đồng Lương, Cự Nhật...</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">4. Luận Giải & Hỏi Đáp</td>
                    <td className="p-2.5 text-stone-600">Đoạn văn tĩnh đóng khung sẵn</td>
                    <td className="p-2.5 text-emerald-800 font-semibold">Luận giải chuyên sâu cá nhân hóa 8 phương diện và đối thoại hỏi đáp tương tác</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">5. Thuyết Minh Giọng Đọc</td>
                    <td className="p-2.5 text-stone-600">Chưa hỗ trợ</td>
                    <td className="p-2.5 text-emerald-800 font-semibold">Tích hợp thuyết minh giọng tiếng Việt tự động với nhiều tốc độ nghe</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">6. Xuất Bản In Ấn A4</td>
                    <td className="p-2.5 text-stone-600">Ảnh chụp màn hình thô sơ</td>
                    <td className="p-2.5 text-emerald-800 font-semibold">Chứng thư in ấn khổ A4 viền hoa văn truyền thống, triện son bảo chứng</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 text-amber-950 text-[11px]">
              <strong>Cam kết bản quyền & Minh bạch:</strong> Tâm Việt tự biên soạn toàn bộ bộ thuật toán tính toán và kho ngữ liệu luận giải từ các văn bản cổ điển thuộc phạm vi công cộng (Tử Vi Đẩu Số Toàn Thư, Tử Vi Cương Mục). Tuyệt đối không sao chép nguyên trạng mã nguồn hay dữ liệu độc quyền của bất kỳ website nào.
            </div>

            <div className="mt-4 text-right">
              <button
                onClick={() => setIsResearchModalOpen(false)}
                className="bg-[#7B2428] text-white px-5 py-2 rounded-lg font-bold text-xs"
              >
                Đã Hiểu & Đóng Lại
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal In Ấn Bản Cứng Trang Trọng */}
      {isPrintModalOpen && chart && (
        <PrintReportModal
          type="TUVI"
          tuViChart={chart}
          onClose={() => setIsPrintModalOpen(false)}
        />
      )}
    </div>
  );
};
