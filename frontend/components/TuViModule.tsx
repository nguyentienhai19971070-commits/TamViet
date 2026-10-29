import React, { useState, useEffect } from 'react';
import { 
  Gender, CalendarType, TuViChartData, PalaceData, 
  UserProfile, TuViSchool, StarCombination, BirthProfile, 
  LuuNguyetItem, ComprehensiveTuViReport, DetailedPalaceReport, PlanId 
} from '../types';
import { generateTuViChart } from '../services/tuviEngine';
import { generateComprehensiveTuViMonograph, askAstrologyQuestion } from '../services/geminiService';
import { ttsService } from '../services/ttsService';
import { userService } from '../services/userService';
import { PrintReportModal } from './PrintReportModal';
import { 
  Compass, Play, Pause, Volume2, Send, Printer, 
  RotateCcw, Sparkles, AlertCircle, CheckCircle2, ChevronRight, 
  User, BookOpen, Layers, ShieldCheck, Scale, Info, X, 
  BookmarkCheck, Bookmark, Calendar as CalendarIcon, ArrowRight, ShieldAlert,
  ChevronDown, ChevronUp, Lock, Award, Heart, Briefcase, Coins, Shield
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
  const [selectedTransitYear, setSelectedTransitYear] = useState<number>(2025);

  // Results State
  const [chart, setChart] = useState<TuViChartData | null>(null);
  const [selectedPalace, setSelectedPalace] = useState<PalaceData | null>(null);
  const [activeViewMode, setActiveViewMode] = useState<'NATAL' | 'BOOK_REPORT' | 'TRANSIT'>('BOOK_REPORT');
  
  // Book Report Reader State
  const [selectedChapter, setSelectedChapter] = useState<string>('overview');
  const [expandedDeepDives, setExpandedDeepDives] = useState<Record<string, boolean>>({});
  const [isInterpreting, setIsInterpreting] = useState<boolean>(false);
  const [question, setQuestion] = useState<string>('');
  const [isAsking, setIsAsking] = useState<boolean>(false);
  const [ttsPlaying, setTtsPlaying] = useState<boolean>(false);
  const [ttsCurrentChapter, setTtsCurrentChapter] = useState<string>('');
  const [ttsRate, setTtsRate] = useState<number>(1.0);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isResearchModalOpen, setIsResearchModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Auto-fill from default profile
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

  // Khởi tạo lá số
  const handleCalculateChart = (transitYear = selectedTransitYear) => {
    const newChart = generateTuViChart(
      fullName,
      gender,
      calendarType,
      birthYear,
      birthMonth,
      birthDay,
      birthHour,
      school,
      transitYear
    );
    setChart(newChart);
    setSelectedPalace(newChart.palaces.find(p => p.name === 'Mệnh') || newChart.palaces[0]);
    setIsSaved(false);
  };

  // Kích hoạt Biên Soạn Khảo Luận Tử Vi Sâu Sắc (Book Monograph)
  const handleGenerateMonograph = async () => {
    if (!chart) return;
    if (currentUser.usage.astrologyReports >= currentUser.usage.maxAstrologyReports) {
      alert('Quý khách đã sử dụng hết lượt biên soạn chuyên sâu trong kỳ hạn. Vui lòng nâng cấp gói VIP.');
      return;
    }

    setIsInterpreting(true);
    try {
      const monograph = await generateComprehensiveTuViMonograph(chart);
      setChart(prev => prev ? { 
        ...prev, 
        detailedMonograph: monograph,
        interpretation: {
          overview: monograph.summaryOverview.coreNarrative,
          personality: monograph.palacesMonograph['menh']?.sections.find(s => s.aspect === 'TINH_CACH')?.content || '',
          career: monograph.palacesMonograph['quan_loc']?.coreHighlight.description || '',
          wealth: monograph.palacesMonograph['tai_bach']?.coreHighlight.description || '',
          loveMarriage: monograph.palacesMonograph['phu_the']?.coreHighlight.description || '',
          healthFamily: monograph.palacesMonograph['phuc_duc']?.coreHighlight.description || '',
          fortuneCycles: monograph.greatCyclesAnalysis.map(gc => `${gc.cycleRange} tuổi: ${gc.theme}`).join('. '),
          combinationsAnalysis: chart.identifiedCombinations.map(c => `${c.name}: ${c.description}`).join('\n'),
          feiXingPerspective: chart.school === TuViSchool.BAC_PHAI ? 'Khí Tượng Tứ Hóa Phi Tinh tuần hoàn' : 'Nam Phái Tam Hợp tinh đẩu vững bền',
          advice: monograph.humanisticConclusion.lifePhilosophyAdvice
        }
      } : null);
      onUpdateUsage('astrologyReports');
      setActiveViewMode('BOOK_REPORT');
      setSelectedChapter('overview');
    } finally {
      setIsInterpreting(false);
    }
  };

  // Hỏi đáp chuyên sâu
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

  // Lưu lá số vào hồ sơ người dùng
  const handleSaveToProfile = () => {
    if (!chart) return;
    userService.saveReport({
      type: 'TUVI',
      title: `Khảo Luận Tử Vi – ${chart.fullName} (${chart.element})`,
      profileName: chart.fullName,
      profileId: selectedProfileId || undefined,
      summary: chart.detailedMonograph?.summaryOverview.coreNarrative || chart.interpretation?.overview || `Lá số bản mệnh ${chart.element}, Cục ${chart.ruler}.`,
      algorithmVersion: chart.ruleVersion,
      data: chart
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  // Điều khiển âm thanh Thuyết Minh từng chương
  const togglePlayChapter = (chapterId: string, speechText: string) => {
    if (ttsPlaying && ttsCurrentChapter === chapterId) {
      ttsService.stop();
      setTtsPlaying(false);
      setTtsCurrentChapter('');
    } else {
      ttsService.speak(speechText, ttsRate);
      setTtsPlaying(true);
      setTtsCurrentChapter(chapterId);
    }
  };

  const toggleAccordion = (id: string) => {
    setExpandedDeepDives(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Kiểm tra quyền VIP cho từng phần
  const hasAccessToTier = (requiredTier: PlanId): boolean => {
    if (requiredTier === PlanId.FREE) return true;
    if (currentUser.planId === PlanId.VIP_ELITE) return true;
    if (currentUser.planId === PlanId.VIP_PRO && (requiredTier === PlanId.VIP_BASIC || requiredTier === PlanId.VIP_PRO)) return true;
    if (currentUser.planId === PlanId.VIP_BASIC && requiredTier === PlanId.VIP_BASIC) return true;
    return false;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Title Header */}
      <div className="bg-[#7B2428] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B]/60 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-10">
          <Compass className="w-80 h-80" />
        </div>
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#5C171B] border border-[#C6A56B]/50 px-3 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>Hệ Thống Khảo Luận Tử Vi Đẩu Số Chuyên Sâu Độc Lập</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-title text-[#F8F4EC] tracking-wide mb-3">
            KHẢO LUẬN TỬ VI ĐẨU SỐ TOÀN THƯ
          </h1>
          <p className="text-[#E8D4AE] font-serif text-sm sm:text-base leading-relaxed">
            Phân tích vận mệnh có hệ thống như một cuốn sách cá nhân hóa. Bố cục 4 mức thông tin rõ rệt, đào sâu tương quan 12 cung, chu kỳ đại hạn và đạo học tu dưỡng cải biến số mệnh.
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
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-stone-700 mb-1">Giới tính</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender)}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans"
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
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans"
                >
                  <option value={CalendarType.SOLAR}>Dương Lịch</option>
                  <option value={CalendarType.LUNAR}>Âm Lịch</option>
                </select>
              </div>
            </div>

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
              <label className="block font-medium text-stone-700 mb-1">Giờ sinh</label>
              <select
                value={birthHour}
                onChange={(e) => setBirthHour(e.target.value)}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans"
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
              onClick={() => handleCalculateChart()}
              className="w-full bg-[#7B2428] hover:bg-[#5C171B] text-[#F8F4EC] font-bold py-3 rounded-lg shadow-md transition flex items-center justify-center space-x-2 mt-2"
            >
              <Compass className="w-5 h-5 text-[#C6A56B]" />
              <span>KHỞI TẠO THIÊN ĐỊA BÀN</span>
            </button>
          </div>
        </div>

        {/* Bàn Cờ & Báo Cáo Chuyên Sâu (Col 8) */}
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
              {/* Tóm tắt Thiên Bàn */}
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

              {/* Chế độ xem: Báo cáo Chuyên Sâu dạng Sách vs Bàn Cờ Cố Định vs Lưu Niên */}
              <div className="flex bg-stone-200/80 p-1 rounded-xl border border-stone-300 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveViewMode('BOOK_REPORT')}
                  className={`flex-1 py-2 rounded-lg transition flex items-center justify-center space-x-1.5 ${
                    activeViewMode === 'BOOK_REPORT' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-700 hover:text-black'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-[#C6A56B]" />
                  <span>Khảo Luận Chuyên Sâu (Bố Cục Cuốn Sách)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveViewMode('NATAL')}
                  className={`flex-1 py-2 rounded-lg transition ${
                    activeViewMode === 'NATAL' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-700 hover:text-black'
                  }`}
                >
                  Bàn Cờ 12 Cung Địa Bàn
                </button>

                <button
                  type="button"
                  onClick={() => setActiveViewMode('TRANSIT')}
                  className={`flex-1 py-2 rounded-lg transition flex items-center justify-center space-x-1.5 ${
                    activeViewMode === 'TRANSIT' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-700 hover:text-black'
                  }`}
                >
                  <CalendarIcon className="w-4 h-4 text-[#C6A56B]" />
                  <span>Lưu Niên & 12 Lưu Nguyệt</span>
                </button>
              </div>

              {/* =========================================================================
                  GIAO DIỆN ĐỌC KHẢO LUẬN DẠNG CUỐN SÁCH CHUYÊN SÂU (BOOK-LIKE MONOGRAPH)
                  ========================================================================= */}
              {activeViewMode === 'BOOK_REPORT' && (
                <div className="space-y-6">
                  {!chart.detailedMonograph ? (
                    <div className="bg-[#F8F4EC] border-2 border-[#C6A56B] rounded-2xl p-8 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-[#7B2428]/10 text-[#7B2428] mx-auto flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-[#7B2428]" />
                      </div>
                      <h3 className="text-xl font-bold font-title text-[#7B2428]">
                        KHỞI TẠO TẬP KHẢO LUẬN TỬ VI ĐẨU SỐ TOÀN DIỆN
                      </h3>
                      <p className="max-w-xl mx-auto text-xs text-stone-600 font-serif leading-relaxed">
                        Biên soạn bản phân tích hoàn chỉnh gồm 4 tầng thông tin: Tổng quan cốt lõi (Mức 1), Phân tích chính tinh & tam phương tứ chính (Mức 2), Giải thích quy tắc trường phái (Mức 3), Chú dẫn thuật ngữ cổ thư (Mức 4), Đại hạn, Tiểu hạn và lời khuyên tu đức.
                      </p>
                      <button
                        onClick={handleGenerateMonograph}
                        disabled={isInterpreting}
                        className="bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-white font-bold px-7 py-3 rounded-xl shadow-lg transition flex items-center space-x-2 mx-auto text-xs"
                      >
                        {isInterpreting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-[#C6A56B] border-t-transparent rounded-full animate-spin"></div>
                            <span>Đang Tinh Luyện Khảo Luận Tử Vi...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-[#C6A56B]" />
                            <span>Biên Soạn Cuốn Sách Tử Vi Thân Chủ</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Sidebar Trái: Mục lục các phần (Table of Contents) */}
                      <div className="md:col-span-4 space-y-2">
                        <div className="bg-[#FFFDF9] border border-[#C6A56B] rounded-xl p-4 shadow-sm sticky top-24">
                          <h4 className="font-bold font-title text-[#7B2428] text-xs uppercase tracking-wider border-b border-stone-200 pb-2 mb-3">
                            Mục Lục Khảo Luận
                          </h4>

                          <div className="space-y-1 text-xs font-serif">
                            <button
                              onClick={() => setSelectedChapter('overview')}
                              className={`w-full text-left px-3 py-2 rounded-lg font-bold transition flex items-center justify-between ${
                                selectedChapter === 'overview' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-700 hover:bg-stone-100'
                              }`}
                            >
                              <span>I. Tổng Quan Cốt Lõi</span>
                              <Sparkles className="w-3.5 h-3.5" />
                            </button>

                            <div className="pt-2 pb-1 text-[10px] font-bold text-stone-400 uppercase tracking-widest pl-2">
                              Luận Giải 12 Cung
                            </div>

                            {Object.entries(chart.detailedMonograph.palacesMonograph).map(([key, pal]) => {
                              const isAccessible = hasAccessToTier(pal.vipTierRequired);
                              const isCurrent = selectedChapter === key;
                              return (
                                <button
                                  key={key}
                                  onClick={() => setSelectedChapter(key)}
                                  className={`w-full text-left px-3 py-2 rounded-lg font-medium transition flex items-center justify-between ${
                                    isCurrent ? 'bg-[#7B2428] text-white shadow font-bold' : 'text-stone-700 hover:bg-stone-100'
                                  }`}
                                >
                                  <span className="truncate">{pal.palaceName} ({pal.branchStem})</span>
                                  {!isAccessible && (
                                    <Lock className="w-3 h-3 text-amber-500 flex-shrink-0 ml-1" />
                                  )}
                                </button>
                              );
                            })}

                            <div className="pt-2 pb-1 text-[10px] font-bold text-stone-400 uppercase tracking-widest pl-2">
                              Vận Trình & Tu Thân
                            </div>

                            <button
                              onClick={() => setSelectedChapter('cycles')}
                              className={`w-full text-left px-3 py-2 rounded-lg font-bold transition flex items-center justify-between ${
                                selectedChapter === 'cycles' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-700 hover:bg-stone-100'
                              }`}
                            >
                              <span>Đại Hạn & Vận Trình</span>
                              <CalendarIcon className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => setSelectedChapter('humanistic')}
                              className={`w-full text-left px-3 py-2 rounded-lg font-bold transition flex items-center justify-between ${
                                selectedChapter === 'humanistic' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-700 hover:bg-stone-100'
                              }`}
                            >
                              <span>Đạo Học & Tu Đức</span>
                              <Award className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Nội Dung Chương Đang Đọc (Col 8) */}
                      <div className="md:col-span-8 space-y-6">
                        {/* CHƯƠNG 1: TỔNG QUAN CỐT LÕI */}
                        {selectedChapter === 'overview' && (
                          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
                            <div className="flex flex-wrap justify-between items-center border-b border-[#C6A56B]/40 pb-4 gap-2">
                              <div>
                                <span className="text-[10px] bg-[#7B2428] text-white px-2.5 py-0.5 rounded font-mono font-bold uppercase">
                                  Chương I • Phân Cấp Mức 1 & 2
                                </span>
                                <h3 className="text-2xl font-bold font-title text-[#7B2428] mt-1">
                                  TỔNG QUAN CỐT LÕI BẢN MỆNH
                                </h3>
                              </div>

                              <button
                                onClick={() => togglePlayChapter('overview', chart.detailedMonograph?.summaryOverview.coreNarrative || '')}
                                className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center space-x-1.5 shadow"
                              >
                                {ttsPlaying && ttsCurrentChapter === 'overview' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                                <span>{ttsPlaying && ttsCurrentChapter === 'overview' ? 'Tạm Dừng' : 'Nghe Chương Này'}</span>
                              </button>
                            </div>

                            {/* Đoạn tóm tắt tổng quan 250 - 350 từ */}
                            <div className="text-sm font-serif leading-relaxed text-stone-800 bg-stone-50 p-5 rounded-xl border border-stone-200">
                              {chart.detailedMonograph.summaryOverview.coreNarrative}
                            </div>

                            {/* 4 Thẻ Mức 1 (Highlight Cards): Bản Mệnh, Sự Nghiệp, Tài Chính, Tình Cảm */}
                            <div>
                              <h4 className="font-bold font-title text-[#7B2428] text-sm uppercase tracking-wider mb-3">
                                4 Chủ Đề Nổi Bật Nhất Trên Đồ Hình
                              </h4>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {chart.detailedMonograph.summaryOverview.highlightCards.map((card, idx) => (
                                  <div key={idx} className="bg-white p-4 rounded-xl border-2 border-[#C6A56B]/70 shadow-sm space-y-2">
                                    <div className="flex justify-between items-center">
                                      <strong className="text-sm font-title text-[#7B2428]">{card.title}</strong>
                                      {card.badge && (
                                        <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-mono font-bold">
                                          {card.badge}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-stone-700 font-serif leading-relaxed">
                                      {card.description}
                                    </p>
                                    <div className="text-[10px] text-stone-400 font-serif pt-1 border-t border-stone-100 flex items-center space-x-1">
                                      <span className="font-bold">Căn cứ tinh đẩu:</span>
                                      <span>{card.evidenceStars.join(', ')}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Điểm Cần Lưu Tâm */}
                            {chart.detailedMonograph.summaryOverview.criticalWarnings.length > 0 && (
                              <div className="bg-amber-50/80 border-l-4 border-[#C6A56B] p-4 rounded-r-xl space-y-1 text-xs font-serif text-amber-950">
                                <strong className="font-bold text-[#7B2428] block mb-1">Những Điểm Cần Cân Nhắc & Thận Trọng:</strong>
                                <ul className="list-disc list-inside space-y-1">
                                  {chart.detailedMonograph.summaryOverview.criticalWarnings.map((w, i) => (
                                    <li key={i}>{w}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}

                        {/* CHƯƠNG CHI TIẾT 12 CUNG (THEO CUNG ĐANG CHỌN) */}
                        {selectedChapter !== 'overview' && selectedChapter !== 'cycles' && selectedChapter !== 'humanistic' && chart.detailedMonograph.palacesMonograph[selectedChapter] && (() => {
                          const pal = chart.detailedMonograph.palacesMonograph[selectedChapter];
                          const hasAccess = hasAccessToTier(pal.vipTierRequired);

                          if (!hasAccess) {
                            return (
                              <div className="bg-[#FFFDF9] border-2 border-stone-300 rounded-2xl p-10 text-center space-y-4">
                                <Lock className="w-12 h-12 text-amber-600 mx-auto" />
                                <h3 className="text-xl font-bold font-title text-[#7B2428]">
                                  NỘI DUNG THUỘC ĐẶC QUYỀN HỘI VIÊN {pal.vipTierRequired}
                                </h3>
                                <p className="text-xs text-stone-600 font-serif max-w-md mx-auto">
                                  Phân tích chuyên sâu cung {pal.palaceName} bao gồm giải đoán đa tầng, tam phương tứ chính và căn cứ quy tắc cổ học được dành riêng cho các gói hội viên trả phí.
                                </p>
                                <button
                                  onClick={() => alert('Vui lòng vào trang Bảng Giá VIP để nâng cấp gói thành viên!')}
                                  className="bg-[#7B2428] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow hover:bg-[#5C171B]"
                                >
                                  Nâng Cấp Gói VIP Ngay
                                </button>
                              </div>
                            );
                          }

                          return (
                            <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
                              {/* Header Cung */}
                              <div className="flex flex-wrap justify-between items-center border-b border-[#C6A56B]/40 pb-4 gap-2">
                                <div>
                                  <span className="text-[10px] bg-[#7B2428] text-white px-2.5 py-0.5 rounded font-mono font-bold uppercase">
                                    {pal.branchStem} • {pal.palaceName}
                                  </span>
                                  <h3 className="text-2xl font-bold font-title text-[#7B2428] mt-1">
                                    LUẬN ĐOÁN TOÀN DIỆN {pal.palaceName.toUpperCase()}
                                  </h3>
                                </div>

                                <button
                                  onClick={() => togglePlayChapter(pal.palaceKey, `${pal.palaceName}. ${pal.coreHighlight.description}. ${pal.sections.map(s => s.content).join('. ')}`)}
                                  className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center space-x-1.5 shadow"
                                >
                                  {ttsPlaying && ttsCurrentChapter === pal.palaceKey ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                                  <span>{ttsPlaying && ttsCurrentChapter === pal.palaceKey ? 'Tạm Dừng' : 'Nghe Cung Này'}</span>
                                </button>
                              </div>

                              {/* MỨC 1: KẾT LUẬN CỐT LÕI (Thẻ Nổi Bật) */}
                              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-[#C6A56B] p-5 rounded-xl space-y-2 shadow-sm">
                                <div className="flex items-center space-x-2 text-xs font-bold font-title text-[#7B2428] uppercase tracking-wider">
                                  <Sparkles className="w-4 h-4 text-[#C6A56B]" />
                                  <span>Mức 1 – Kết Luận Cốt Lõi: {pal.coreHighlight.title}</span>
                                </div>
                                <p className="text-sm font-serif leading-relaxed text-stone-900 font-medium">
                                  {pal.coreHighlight.description}
                                </p>
                              </div>

                              {/* MỨC 2: PHÂN TÍCH QUAN TRỌNG (Các mục luận giải) */}
                              <div className="space-y-4">
                                <h4 className="font-bold font-title text-stone-800 text-sm uppercase tracking-wider">
                                  Mức 2 – Phân Tích Đa Chiều & Tương Quan
                                </h4>

                                {pal.sections.map((sec, idx) => (
                                  <div key={idx} className="bg-white p-5 rounded-xl border border-stone-200 space-y-2">
                                    <h5 className="font-bold font-title text-[#7B2428] text-sm flex items-center space-x-2">
                                      <span className="w-2 h-2 rounded-full bg-[#7B2428]"></span>
                                      <span>{sec.heading}</span>
                                    </h5>
                                    <p className="text-xs font-serif leading-relaxed text-stone-700">
                                      {sec.content}
                                    </p>
                                  </div>
                                ))}
                              </div>

                              {/* MỨC 3: GIẢI THÍCH CHUYÊN SÂU (Accordion Mở Rộng) */}
                              <div className="border border-stone-200 rounded-xl overflow-hidden bg-stone-50">
                                <button
                                  type="button"
                                  onClick={() => toggleAccordion(pal.palaceKey)}
                                  className="w-full p-4 flex justify-between items-center text-left hover:bg-stone-100 transition"
                                >
                                  <div>
                                    <span className="text-[10px] text-stone-400 font-mono uppercase font-bold block">Mức 3 • Cơ Sở Biện Giải</span>
                                    <span className="text-xs font-bold font-title text-stone-800">{pal.deepDive.topic}</span>
                                  </div>
                                  {expandedDeepDives[pal.palaceKey] ? <ChevronUp className="w-4 h-4 text-stone-500" /> : <ChevronDown className="w-4 h-4 text-stone-500" />}
                                </button>

                                {expandedDeepDives[pal.palaceKey] && (
                                  <div className="p-4 pt-0 text-xs font-serif leading-relaxed text-stone-700 border-t border-stone-200 bg-white space-y-2">
                                    <p>{pal.deepDive.detailedExplanation}</p>
                                    <div className="text-[11px] text-stone-500 italic">
                                      Quy tắc trường phái: <strong>{pal.deepDive.schoolPrinciple}</strong>
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* MỨC 4: THÔNG TIN THAM KHẢO & NGUỒN */}
                              <div className="p-3.5 bg-stone-100/70 rounded-lg border border-stone-200 text-[11px] font-serif text-stone-600 space-y-1">
                                <div className="flex justify-between items-center">
                                  <span>Thuật ngữ: <strong>{pal.reference.term}</strong></span>
                                  <span>Trích dẫn: <strong>{pal.reference.source}</strong></span>
                                </div>
                                {pal.reference.limitationNote && (
                                  <div className="text-stone-400 text-[10px] italic pt-1 border-t border-stone-200">
                                    * {pal.reference.limitationNote}
                                  </div>
                                )}
                              </div>

                              {/* Lời Khuyên Hành Xử Thực Tế */}
                              <div className="bg-emerald-50/80 border-l-4 border-emerald-600 p-4 rounded-r-xl text-xs font-serif text-emerald-950">
                                <strong className="font-bold text-emerald-900 block mb-1">Gợi Ý Ứng Dụng Đời Sống:</strong>
                                <p>{pal.practicalAdvice}</p>
                              </div>
                            </div>
                          );
                        })()}

                        {/* CHƯƠNG ĐẠI HẠN & TIỂU HẠN */}
                        {selectedChapter === 'cycles' && (
                          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
                            <div className="border-b border-[#C6A56B]/40 pb-4">
                              <span className="text-[10px] bg-[#7B2428] text-white px-2.5 py-0.5 rounded font-mono font-bold uppercase">
                                Vận Trình Luân Chuyển
                              </span>
                              <h3 className="text-2xl font-bold font-title text-[#7B2428] mt-1">
                                LUẬN ĐOÁN CÁC CHU KỲ ĐẠI HẠN 10 NĂM
                              </h3>
                              <p className="text-xs text-stone-500 font-serif mt-1">
                                Phân tích thiên thời địa lợi theo từng giai đoạn thăng trầm của đời người.
                              </p>
                            </div>

                            <div className="space-y-4">
                              {chart.detailedMonograph.greatCyclesAnalysis.map((gc, idx) => (
                                <div key={idx} className="bg-white p-5 rounded-xl border border-stone-200 space-y-3 shadow-sm">
                                  <div className="flex justify-between items-center border-b border-stone-100 pb-2">
                                    <div>
                                      <span className="font-bold text-sm text-[#7B2428] font-title">
                                        Đại Hạn {gc.cycleRange} Tuổi ({gc.ageLabel})
                                      </span>
                                      <div className="text-xs text-stone-500 font-serif">Đáo nhập cung: <strong>{gc.targetPalace}</strong></div>
                                    </div>
                                    <span className="text-xs bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-1 rounded-full font-bold">
                                      {gc.theme}
                                    </span>
                                  </div>

                                  <p className="text-xs font-serif text-stone-800 leading-relaxed">{gc.overview}</p>

                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-serif text-stone-700">
                                    <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                                      <strong className="text-stone-900 block mb-0.5">Sự nghiệp & Tài lộc:</strong>
                                      {gc.careerFinance}
                                    </div>
                                    <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                                      <strong className="text-stone-900 block mb-0.5">Gia đạo & Quan hệ:</strong>
                                      {gc.relationshipsFamily}
                                    </div>
                                  </div>

                                  <div className="text-xs text-rose-900 bg-rose-50 p-2.5 rounded-lg border border-rose-200 font-serif">
                                    <strong>Điểm cần thận trọng:</strong> {gc.cautions}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* CHƯƠNG ĐẠO HỌC & TU THÂN */}
                        {selectedChapter === 'humanistic' && (
                          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
                            <div className="border-b border-[#C6A56B]/40 pb-4">
                              <span className="text-[10px] bg-[#7B2428] text-white px-2.5 py-0.5 rounded font-mono font-bold uppercase">
                                Đạo Học Nhân Sinh
                              </span>
                              <h3 className="text-2xl font-bold font-title text-[#7B2428] mt-1">
                                {chart.detailedMonograph.humanisticConclusion.corePrinciple}
                              </h3>
                            </div>

                            <div className="text-xs font-serif leading-relaxed text-stone-800 space-y-4">
                              <p className="text-sm italic font-serif leading-relaxed bg-amber-50/70 p-4 rounded-xl border border-amber-200 text-amber-950">
                                "{chart.detailedMonograph.humanisticConclusion.lifePhilosophyAdvice}"
                              </p>

                              <div>
                                <h4 className="font-bold font-title text-[#7B2428] text-sm uppercase mb-2">
                                  Kế Hoạch Hành Thiện Tích Đức Hàng Ngày:
                                </h4>
                                <div className="space-y-2">
                                  {chart.detailedMonograph.humanisticConclusion.meritActionPlan.map((act, i) => (
                                    <div key={i} className="flex items-start space-x-2 bg-white p-3 rounded-lg border border-stone-200">
                                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                                      <span>{act}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="text-[11px] text-stone-400 italic pt-3 border-t border-stone-200">
                                {chart.detailedMonograph.humanisticConclusion.ethicalLimitations}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* BÀN CỜ 12 CUNG NGUYÊN BẢN (Tab NATAL) */}
              {activeViewMode === 'NATAL' && (
                <div className="space-y-6">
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
                          <div className="flex justify-between items-start">
                            <span className={`text-xs font-bold font-title ${isMenh ? 'text-[#7B2428] underline' : 'text-stone-800'}`}>
                              {p.name}
                            </span>
                            <span className="text-[10px] font-mono text-stone-500 font-bold">{p.stem} {p.branch}</span>
                          </div>

                          <div className="my-1.5 space-y-0.5">
                            {p.majorStars.length === 0 ? (
                              <span className="text-[11px] text-stone-400 italic">Vô chính diệu</span>
                            ) : (
                              p.majorStars.map((ms, idx) => (
                                <div key={idx} className="flex justify-between items-center text-[11px]">
                                  <span className={`font-semibold ${ms.auspicious ? 'text-[#7B2428]' : 'text-indigo-900'}`}>{ms.name}</span>
                                  <span className="text-[9px] bg-stone-100 px-1 rounded">{ms.brightness}</span>
                                </div>
                              ))
                            )}
                          </div>

                          <div className="pt-1 border-t border-stone-100 flex justify-between items-center text-[10px] text-stone-500">
                            <span className="text-amber-800 truncate">{p.thaiTueCycleStar}</span>
                            <span className="font-mono font-bold text-stone-700">{p.greatCycle}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* LƯU NIÊN & 12 LƯU NGUYỆT (Tab TRANSIT) */}
              {activeViewMode === 'TRANSIT' && chart.annualTransit && (
                <div className="bg-[#FFFDF9] border border-[#C6A56B] rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                    <h4 className="font-bold font-title text-[#7B2428] text-base">
                      Lưu Niên Năm {selectedTransitYear} & Diễn Biến 12 Tháng Âm Lịch
                    </h4>
                  </div>
                  <div className="text-xs font-serif leading-relaxed text-stone-700 bg-stone-50 p-4 rounded-xl border border-stone-200">
                    {chart.annualTransit.yearOverview}
                  </div>
                </div>
              )}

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
                    placeholder="Ví dụ: Cung Mệnh của tôi có sao này thì nên lưu ý điều gì khi khởi nghiệp?"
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

      {/* Modal Đối Soát */}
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
            </div>

            <p className="mb-4 text-stone-600">
              Tâm Việt tự xây dựng bộ máy tính toán an sao và hệ thống luận giải 4 tầng độc lập từ kho tàng văn hiến công cộng, mang lại báo cáo sâu sắc, khoa học và giàu giá trị ứng dụng nhân sinh.
            </p>

            <div className="text-right">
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
