import React, { useState } from 'react';
import { 
  UserProfile, ActiveTab, BirthProfile, SavedReport, 
  FengShuiProject, ProfileRelation, Gender, CalendarType 
} from '../types';
import { userService } from '../services/userService';
import { 
  User, Crown, Compass, Eye, Volume2, HelpCircle, 
  Calendar, ShieldCheck, ArrowUpRight, Plus, Trash2, 
  Edit3, Check, Star, CheckCircle2, Bookmark, Smartphone, 
  LogOut, Clock, Layers, Printer, BookOpen, AlertCircle, Download, ShieldAlert 
} from 'lucide-react';

interface AccountDashboardProps {
  currentUser: UserProfile;
  onSelectTab: (tab: ActiveTab) => void;
}

export const AccountDashboard: React.FC<AccountDashboardProps> = ({ currentUser, onSelectTab }) => {
  const [activeSection, setActiveSection] = useState<
    'OVERVIEW' | 'PROFILES' | 'SAVED_REPORTS' | 'FENG_SHUI' | 'AUDIO_SAVED' | 'SECURITY'
  >('OVERVIEW');

  // Birth Profile Modal
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pRelation, setPRelation] = useState<ProfileRelation>('Bản thân');
  const [pGender, setPGender] = useState<Gender>(Gender.MALE);
  const [pCalendar, setPCalendar] = useState<CalendarType>(CalendarType.SOLAR);
  const [pYear, setPYear] = useState(1996);
  const [pMonth, setPMonth] = useState(8);
  const [pDay, setPDay] = useState(18);
  const [pHour, setPHour] = useState('Thìn (07:00 - 08:59)');
  const [pPlace, setPPlace] = useState('Hà Nội');
  const [pIsDefault, setPIsDefault] = useState(false);

  // User Settings state
  const [userName, setUserName] = useState(currentUser.name);
  const [userEmail, setUserEmail] = useState(currentUser.email);
  const [favoriteVoice, setFavoriteVoice] = useState(currentUser.preferences?.favoriteVoice || 'Bắc Bộ');
  const [speechRate, setSpeechRate] = useState(currentUser.preferences?.speechRate || 1.0);
  const [notifyMemorial, setNotifyMemorial] = useState(currentUser.preferences?.notifyMemorialDays ?? true);
  const [autoFillEnabled, setAutoFillEnabled] = useState(currentUser.preferences?.autoFillBirthData ?? true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleOpenAddProfile = () => {
    setEditingProfileId(null);
    setPName('');
    setPRelation('Bản thân');
    setPGender(Gender.MALE);
    setPCalendar(CalendarType.SOLAR);
    setPYear(1996);
    setPMonth(8);
    setPDay(18);
    setPHour('Thìn (07:00 - 08:59)');
    setPPlace('Hà Nội');
    setPIsDefault(currentUser.birthProfiles.length === 0);
    setIsProfileModalOpen(true);
  };

  const handleOpenEditProfile = (profile: BirthProfile) => {
    setEditingProfileId(profile.id);
    setPName(profile.name);
    setPRelation(profile.relation);
    setPGender(profile.gender);
    setPCalendar(profile.calendarType);
    setPYear(profile.birthYear);
    setPMonth(profile.birthMonth);
    setPDay(profile.birthDay);
    setPHour(profile.birthHour);
    setPPlace(profile.birthPlace || 'Hà Nội');
    setPIsDefault(profile.isDefault);
    setIsProfileModalOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) {
      alert('Vui lòng nhập họ và tên của hồ sơ.');
      return;
    }

    if (editingProfileId) {
      userService.updateBirthProfile(editingProfileId, {
        name: pName,
        relation: pRelation,
        gender: pGender,
        calendarType: pCalendar,
        birthYear: pYear,
        birthMonth: pMonth,
        birthDay: pDay,
        birthHour: pHour,
        birthPlace: pPlace,
        isDefault: pIsDefault
      });
    } else {
      userService.addBirthProfile({
        name: pName,
        relation: pRelation,
        gender: pGender,
        calendarType: pCalendar,
        birthYear: pYear,
        birthMonth: pMonth,
        birthDay: pDay,
        birthHour: pHour,
        birthPlace: pPlace,
        timeZone: 'GMT+7',
        isDefault: pIsDefault
      });
    }

    setIsProfileModalOpen(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    userService.updateUserInfo(userName, userEmail);
    userService.updatePreferences({
      favoriteVoice,
      speechRate,
      notifyMemorialDays: notifyMemorial,
      autoFillBirthData: autoFillEnabled
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(userService.exportUserDataJson());
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `TamViet_HoSo_${currentUser.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleDeleteAllUserData = () => {
    if (confirm('CẢNH BÁO: Hành động này sẽ xóa vĩnh viễn tài khoản, toàn bộ hồ sơ sinh gia đình, lá số đã lưu và các dự án phong thủy. Bạn có chắc chắn?')) {
      userService.deleteAccountAndData();
      alert('Đã xóa vĩnh viễn toàn bộ dữ liệu người dùng khỏi hệ thống.');
      onSelectTab(ActiveTab.HOME);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* User Header Profile */}
      <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 sm:p-8 mb-8 shadow-md flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-[#7B2428] text-[#C6A56B] flex items-center justify-center text-2xl font-bold font-title border-2 border-[#C6A56B] shadow">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold font-title text-[#7B2428]">{currentUser.name}</h1>
              <span className="bg-[#C6A56B] text-[#30241D] text-xs px-2.5 py-0.5 rounded-full font-bold">
                {currentUser.planId}
              </span>
            </div>
            <p className="text-xs text-stone-500 font-mono mt-0.5">{currentUser.email}</p>
            <div className="text-xs text-stone-600 font-serif mt-1">
              Thời hạn gói: Đến hết <strong className="text-stone-900">{currentUser.planExpiresAt}</strong>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onSelectTab(ActiveTab.PRICING)}
            className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-4 py-2 rounded-xl font-bold text-xs flex items-center space-x-1.5 shadow"
          >
            <Crown className="w-4 h-4 text-[#C6A56B]" />
            <span>Nâng Cấp Gói VIP</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 mb-6 border-b border-stone-200 text-xs font-bold scrollbar-none">
        <button
          onClick={() => setActiveSection('OVERVIEW')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeSection === 'OVERVIEW' ? 'bg-[#7B2428] text-white shadow' : 'bg-white text-stone-600 hover:bg-stone-100'
          }`}
        >
          Tổng Quan & Hạn Mức
        </button>
        <button
          onClick={() => setActiveSection('PROFILES')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap flex items-center space-x-1 ${
            activeSection === 'PROFILES' ? 'bg-[#7B2428] text-white shadow' : 'bg-white text-stone-600 hover:bg-stone-100'
          }`}
        >
          <span>Hồ Sơ Sinh Gia Đình</span>
          <span className="bg-stone-200 text-stone-800 text-[10px] px-1.5 rounded-full">
            {currentUser.birthProfiles?.length || 0}
          </span>
        </button>
        <button
          onClick={() => setActiveSection('SAVED_REPORTS')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap flex items-center space-x-1 ${
            activeSection === 'SAVED_REPORTS' ? 'bg-[#7B2428] text-white shadow' : 'bg-white text-stone-600 hover:bg-stone-100'
          }`}
        >
          <span>Lá Số & Báo Cáo Đã Lưu</span>
          <span className="bg-stone-200 text-stone-800 text-[10px] px-1.5 rounded-full">
            {currentUser.savedReports?.length || 0}
          </span>
        </button>
        <button
          onClick={() => setActiveSection('FENG_SHUI')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeSection === 'FENG_SHUI' ? 'bg-[#7B2428] text-white shadow' : 'bg-white text-stone-600 hover:bg-stone-100'
          }`}
        >
          Dự Án Phong Thủy ({currentUser.fengShuiProjects?.length || 0})
        </button>
        <button
          onClick={() => setActiveSection('AUDIO_SAVED')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeSection === 'AUDIO_SAVED' ? 'bg-[#7B2428] text-white shadow' : 'bg-white text-stone-600 hover:bg-stone-100'
          }`}
        >
          Văn Khấn & Đang Nghe
        </button>
        <button
          onClick={() => setActiveSection('SECURITY')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeSection === 'SECURITY' ? 'bg-[#7B2428] text-white shadow' : 'bg-white text-stone-600 hover:bg-stone-100'
          }`}
        >
          Cài Đặt & Quyền Riêng Tư
        </button>
      </div>

      {/* 1. SECTION: OVERVIEW */}
      {activeSection === 'OVERVIEW' && (
        <div className="space-y-6">
          <h3 className="font-bold font-title text-[#7B2428] text-lg">
            Hạn Mức Sử Dụng Trong Kỳ (Tháng Hiện Tại)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex justify-between items-center text-stone-500 text-xs mb-2">
                <span>Báo Cáo Tử Vi</span>
                <Compass className="w-4 h-4 text-[#7B2428]" />
              </div>
              <div className="text-2xl font-bold font-title text-stone-900">
                {currentUser.usage.astrologyReports} <span className="text-xs text-stone-400 font-normal">/ {currentUser.usage.maxAstrologyReports} lượt</span>
              </div>
              <div className="w-full bg-stone-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-[#7B2428] h-full rounded-full" 
                  style={{ width: `${(currentUser.usage.astrologyReports / currentUser.usage.maxAstrologyReports) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex justify-between items-center text-stone-500 text-xs mb-2">
                <span>Phân Tích Không Gian</span>
                <Eye className="w-4 h-4 text-[#C6A56B]" />
              </div>
              <div className="text-2xl font-bold font-title text-stone-900">
                {currentUser.usage.fengShuiAnalyses} <span className="text-xs text-stone-400 font-normal">/ {currentUser.usage.maxFengShuiAnalyses} lượt</span>
              </div>
              <div className="w-full bg-stone-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-[#C6A56B] h-full rounded-full" 
                  style={{ width: `${(currentUser.usage.fengShuiAnalyses / currentUser.usage.maxFengShuiAnalyses) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex justify-between items-center text-stone-500 text-xs mb-2">
                <span>Câu Hỏi Chuyên Sâu</span>
                <HelpCircle className="w-4 h-4 text-indigo-700" />
              </div>
              <div className="text-2xl font-bold font-title text-stone-900">
                {currentUser.usage.detailedQuestions} <span className="text-xs text-stone-400 font-normal">/ {currentUser.usage.maxDetailedQuestions} câu</span>
              </div>
              <div className="w-full bg-stone-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-indigo-700 h-full rounded-full" 
                  style={{ width: `${(currentUser.usage.detailedQuestions / currentUser.usage.maxDetailedQuestions) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
              <div className="flex justify-between items-center text-stone-500 text-xs mb-2">
                <span>Thuyết Minh Giọng Đọc</span>
                <Volume2 className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="text-2xl font-bold font-title text-stone-900">
                {currentUser.usage.audioMinutes} <span className="text-xs text-stone-400 font-normal">/ {currentUser.usage.maxAudioMinutes} phút</span>
              </div>
              <div className="w-full bg-stone-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-emerald-700 h-full rounded-full" 
                  style={{ width: `${(currentUser.usage.audioMinutes / currentUser.usage.maxAudioMinutes) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Quick shortcuts */}
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-xl p-6">
            <h4 className="font-bold font-title text-stone-900 text-sm mb-3">Lối Tắt Nhanh Đến Phân Hệ</h4>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onSelectTab(ActiveTab.TUVI)}
                className="bg-stone-100 hover:bg-stone-200 px-4 py-2 rounded-lg text-xs font-semibold text-stone-700 flex items-center space-x-1.5"
              >
                <Compass className="w-4 h-4 text-[#7B2428]" />
                <span>Mở Bàn Tử Vi Đẩu Số</span>
              </button>
              <button
                onClick={() => onSelectTab(ActiveTab.BATTU)}
                className="bg-stone-100 hover:bg-stone-200 px-4 py-2 rounded-lg text-xs font-semibold text-stone-700 flex items-center space-x-1.5"
              >
                <span>Bát Tự Tứ Trụ</span>
              </button>
              <button
                onClick={() => onSelectTab(ActiveTab.GIAPHA)}
                className="bg-stone-100 hover:bg-stone-200 px-4 py-2 rounded-lg text-xs font-semibold text-stone-700 flex items-center space-x-1.5"
              >
                <span>Cây Phả Hệ Gia Tộc</span>
              </button>
              <button
                onClick={() => onSelectTab(ActiveTab.VANKHAN)}
                className="bg-stone-100 hover:bg-stone-200 px-4 py-2 rounded-lg text-xs font-semibold text-stone-700 flex items-center space-x-1.5"
              >
                <span>Thư Viện Văn Khấn</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. SECTION: MULTI BIRTH PROFILES */}
      {activeSection === 'PROFILES' && (
        <div className="space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <div>
              <h3 className="font-bold font-title text-[#7B2428] text-lg">
                Hồ Sơ Ngày Giờ Sinh Gia Đình
              </h3>
              <p className="text-xs text-stone-500 font-serif">
                Nhập một lần để tự động điền sẵn cho bản thân, vợ/chồng, con cái và người thân trên mọi công cụ.
              </p>
            </div>

            <button
              onClick={handleOpenAddProfile}
              className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
            >
              <Plus className="w-4 h-4 text-[#C6A56B]" />
              <span>Thêm Hồ Sơ Người Thân</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentUser.birthProfiles.map((p) => (
              <div
                key={p.id}
                className={`p-5 rounded-2xl border-2 transition relative bg-white flex flex-col justify-between ${
                  p.isDefault ? 'border-[#7B2428] shadow-md ring-2 ring-[#C6A56B]/30' : 'border-stone-200'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold bg-[#7B2428]/10 text-[#7B2428] px-2.5 py-0.5 rounded-full font-serif">
                      {p.relation}
                    </span>
                    {p.isDefault ? (
                      <span className="text-[10px] bg-[#C6A56B] text-[#30241D] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1">
                        <Check className="w-3 h-3" />
                        <span>Mặc Định</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => userService.setDefaultBirthProfile(p.id)}
                        className="text-[10px] text-stone-500 hover:text-[#7B2428] underline"
                      >
                        Đặt làm mặc định
                      </button>
                    )}
                  </div>

                  <h4 className="text-base font-bold font-title text-stone-900 mb-1">{p.name}</h4>
                  <div className="space-y-1 text-xs text-stone-600 font-serif">
                    <div>Giới tính: <strong>{p.gender === Gender.MALE ? 'Nam' : 'Nữ'}</strong></div>
                    <div>Sinh ngày: <strong>{p.birthDay}/{p.birthMonth}/{p.birthYear} ({p.calendarType === CalendarType.SOLAR ? 'Dương lịch' : 'Âm lịch'})</strong></div>
                    <div>Giờ sinh: <strong>{p.birthHour}</strong></div>
                    {p.birthPlace && <div>Nơi sinh: <strong>{p.birthPlace}</strong></div>}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex justify-between items-center text-xs">
                  <button
                    onClick={() => {
                      onSelectTab(ActiveTab.TUVI);
                    }}
                    className="text-[#7B2428] font-bold hover:underline"
                  >
                    Lập Lá Số Ngay →
                  </button>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleOpenEditProfile(p)}
                      className="p-1 text-stone-500 hover:text-stone-800"
                      title="Sửa hồ sơ"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    {currentUser.birthProfiles.length > 1 && (
                      <button
                        onClick={() => {
                          if (confirm(`Xóa hồ sơ "${p.name}"?`)) {
                            userService.deleteBirthProfile(p.id);
                          }
                        }}
                        className="p-1 text-rose-500 hover:text-rose-800"
                        title="Xóa hồ sơ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. SECTION: SAVED REPORTS */}
      {activeSection === 'SAVED_REPORTS' && (
        <div className="space-y-4">
          <div>
            <h3 className="font-bold font-title text-[#7B2428] text-lg">
              Lá Số & Báo Cáo Đã Lưu (Xem Lại Không Trừ Lượt)
            </h3>
            <p className="text-xs text-stone-500 font-serif">
              Tất cả các lá số Tử Vi, Bát Tự và chiêm nghiệm đã phân tích được lưu trữ vĩnh viễn trên tài khoản.
            </p>
          </div>

          {currentUser.savedReports.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-stone-200 text-center text-stone-400 text-xs">
              Chưa có báo cáo nào được lưu. Hãy lập lá số Tử Vi hoặc Bát Tự và chọn "Lưu Báo Cáo".
            </div>
          ) : (
            <div className="space-y-3">
              {currentUser.savedReports.map((rep) => (
                <div key={rep.id} className="p-4 rounded-xl border border-stone-200 bg-white flex flex-wrap justify-between items-center gap-3 shadow-sm">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs bg-[#7B2428] text-white px-2 py-0.5 rounded font-bold font-mono">
                        {rep.type}
                      </span>
                      <h4 className="font-bold text-sm text-stone-900">{rep.title}</h4>
                      <span className="text-[11px] text-stone-400 font-mono">({rep.createdAt})</span>
                    </div>
                    <p className="text-xs text-stone-600 font-serif max-w-2xl line-clamp-2">
                      {rep.summary}
                    </p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => {
                        if (rep.type === 'TUVI') onSelectTab(ActiveTab.TUVI);
                        else if (rep.type === 'BATTU') onSelectTab(ActiveTab.BATTU);
                      }}
                      className="bg-stone-100 hover:bg-[#7B2428] hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition text-stone-700"
                    >
                      Mở Xem Lại
                    </button>
                    <button
                      onClick={() => userService.deleteSavedReport(rep.id)}
                      className="text-stone-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. SECTION: FENG SHUI PROJECTS */}
      {activeSection === 'FENG_SHUI' && (
        <div className="space-y-4">
          <div>
            <h3 className="font-bold font-title text-[#7B2428] text-lg">
              Các Không Gian Phong Thủy Khảo Sát
            </h3>
            <p className="text-xs text-stone-500 font-serif">
              Quản lý các dự án bố cục phòng khách, bàn thờ, bàn làm việc gia đình.
            </p>
          </div>

          {currentUser.fengShuiProjects.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-stone-200 text-center text-stone-400 text-xs">
              Chưa có dự án phong thủy nào được lưu.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentUser.fengShuiProjects.map((proj) => (
                <div key={proj.id} className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <img src={proj.imageUrl} alt={proj.title} className="w-full h-36 object-cover rounded-xl mb-3" />
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-sm text-[#7B2428]">{proj.title}</h4>
                      <span className="text-[10px] font-mono text-stone-400">{proj.createdAt}</span>
                    </div>
                    <div className="text-xs text-stone-600 font-serif space-y-0.5 mb-2">
                      <div>Loại: <strong>{proj.spaceType}</strong> • Hướng: <strong>{proj.direction}</strong></div>
                      <div>Tuổi gia chủ: <strong>{proj.birthYear}</strong></div>
                    </div>
                    <p className="text-xs text-stone-500 font-serif line-clamp-2">{proj.observation}</p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-stone-100 flex justify-between items-center text-xs">
                    <button onClick={() => onSelectTab(ActiveTab.PHONGTHUY)} className="text-[#7B2428] font-bold hover:underline">
                      Mở Khảo Sát →
                    </button>
                    <button onClick={() => userService.deleteFengShuiProject(proj.id)} className="text-stone-400 hover:text-rose-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. SECTION: AUDIO & FAVORITES */}
      {activeSection === 'AUDIO_SAVED' && (
        <div className="space-y-4">
          <div>
            <h3 className="font-bold font-title text-[#7B2428] text-lg">
              Văn Khấn Yêu Thích & Nội Dung Đang Nghe
            </h3>
            <p className="text-xs text-stone-500 font-serif">
              Tiếp tục nghe lại đoạn thuyết minh đang dở dang khi quay trở lại.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-stone-500">Danh Mục Đang Nghe Gần Đây</h4>
            {currentUser.audioBookmarks.map((ab) => (
              <div key={ab.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex justify-between items-center text-xs">
                <div>
                  <div className="font-bold text-stone-900">{ab.itemTitle}</div>
                  <div className="text-[11px] text-stone-500 font-serif">Đang nghe tại: {ab.currentPositionSec}s / {ab.totalDurationSec}s • {ab.lastListenedAt}</div>
                </div>
                <button
                  onClick={() => onSelectTab(ActiveTab.VANKHAN)}
                  className="bg-[#7B2428] text-white px-3 py-1.5 rounded-lg font-bold text-xs flex items-center space-x-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Nghe Tiếp</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. SECTION: SECURITY, PRIVACY & DATA EXPORT */}
      {activeSection === 'SECURITY' && (
        <div className="space-y-6 max-w-2xl text-xs font-serif">
          {saveSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl flex items-center space-x-2 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Đã lưu thành công các cài đặt cá nhân!</span>
            </div>
          )}

          {/* Form Thông tin tài khoản & Giọng đọc */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h4 className="font-bold font-title text-[#7B2428] text-base border-b border-stone-200 pb-2">
              Cài Đặt Hồ Sơ & Trải Nghiệm
            </h4>

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Họ và tên</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full border border-stone-300 rounded px-3 py-2 bg-stone-50 font-sans"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Địa chỉ Email</label>
                  <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full border border-stone-300 rounded px-3 py-2 bg-stone-50 font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Giọng thuyết minh ưa thích</label>
                  <select
                    value={favoriteVoice}
                    onChange={(e) => setFavoriteVoice(e.target.value)}
                    className="w-full border border-stone-300 rounded px-3 py-2 bg-stone-50"
                  >
                    <option value="Bắc Bộ">Giọng Miền Bắc (Trang Trọng)</option>
                    <option value="Nam Bộ">Giọng Miền Nam (Ấm Áp)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Tốc độ phát mặc định</label>
                  <select
                    value={speechRate}
                    onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                    className="w-full border border-stone-300 rounded px-3 py-2 bg-stone-50 font-mono"
                  >
                    <option value={0.75}>0.75x (Chậm rãi, từ tốn)</option>
                    <option value={1.0}>1.0x (Tự nhiên chuẩn)</option>
                    <option value={1.25}>1.25x (Nhanh vừa)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-stone-100">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoFillEnabled}
                    onChange={(e) => setAutoFillEnabled(e.target.checked)}
                    className="rounded text-[#7B2428]"
                  />
                  <span className="font-bold text-stone-800">Tự động điền ngày giờ sinh mặc định khi mở Tử Vi / Bát Tự</span>
                </label>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyMemorial}
                    onChange={(e) => setNotifyMemorial(e.target.checked)}
                    className="rounded text-[#7B2428]"
                  />
                  <span className="font-bold text-stone-800">Nhắc nhở ngày giỗ âm lịch sắp tới của gia tộc</span>
                </label>
              </div>

              <button
                type="submit"
                className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow"
              >
                Lưu Thay Đổi
              </button>
            </form>
          </div>

          {/* Xuất dữ liệu & Xóa tài khoản vĩnh viễn */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h4 className="font-bold font-title text-[#7B2428] text-base border-b border-stone-200 pb-2 flex items-center justify-between">
              <span>Bảo Vệ Quyền Riêng Tư & Dữ Liệu</span>
              <ShieldAlert className="w-4 h-4 text-stone-400" />
            </h4>

            <p className="text-stone-500 text-xs">
              Tâm Việt tôn trọng tuyệt đối quyền kiểm soát dữ liệu cá nhân của bạn. Dữ liệu ngày giờ sinh và không gian nhà ở không bao giờ được chia sẻ hay lập chỉ mục trên công cụ tìm kiếm.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={handleExportData}
                className="bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 px-4 py-2 rounded-xl font-bold flex items-center space-x-1.5 transition"
              >
                <Download className="w-4 h-4 text-[#7B2428]" />
                <span>Xuất Bản Sao Dữ Liệu (JSON)</span>
              </button>

              <button
                type="button"
                onClick={handleDeleteAllUserData}
                className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 px-4 py-2 rounded-xl font-bold flex items-center space-x-1.5 transition"
              >
                <Trash2 className="w-4 h-4" />
                <span>Xóa Tài Khoản & Mọi Dữ Liệu</span>
              </button>
            </div>
          </div>

          {/* Quản lý các phiên đăng nhập */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-bold font-title text-[#7B2428] text-sm">Các Thiết Bị Đang Đăng Nhập</h4>
              <button
                onClick={() => {
                  userService.logoutAllDevices();
                  alert('Đã đăng xuất khỏi tất cả các thiết bị khác an toàn.');
                }}
                className="text-rose-600 hover:text-rose-900 text-xs font-bold"
              >
                Đăng Xuất Mọi Thiết Bị Khác
              </button>
            </div>

            <div className="space-y-2">
              {currentUser.sessions.map((sess) => (
                <div key={sess.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-2.5">
                    <Smartphone className="w-4 h-4 text-stone-500" />
                    <div>
                      <div className="font-bold text-stone-900 flex items-center space-x-1.5">
                        <span>{sess.deviceName}</span>
                        {sess.isCurrent && (
                          <span className="bg-emerald-100 text-emerald-800 text-[9px] px-1.5 rounded font-bold font-mono">
                            Thiết bị này
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-stone-500 font-mono">{sess.browser} • IP: {sess.ipAddress}</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-stone-400">{sess.lastActive}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Thêm & Chỉnh Sửa Hồ Sơ Sinh */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <h3 className="text-xl font-bold font-title text-[#7B2428] border-b border-[#C6A56B]/40 pb-3 mb-4">
              {editingProfileId ? 'Chỉnh Sửa Hồ Sơ Ngày Sinh' : 'Thêm Hồ Sơ Sinh Người Thân'}
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-3.5 text-xs font-serif">
              <div>
                <label className="block text-stone-700 font-bold mb-1">Họ và tên *</label>
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  placeholder="Ví dụ: Đỗ Thùy Trang"
                  className="w-full border border-stone-300 rounded px-3 py-2 bg-stone-50 font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Mối quan hệ</label>
                  <select
                    value={pRelation}
                    onChange={(e) => setPRelation(e.target.value as ProfileRelation)}
                    className="w-full border border-stone-300 rounded px-2.5 py-2 bg-stone-50 font-sans"
                  >
                    <option value="Bản thân">Bản thân</option>
                    <option value="Vợ/Chồng">Vợ / Chồng</option>
                    <option value="Bố">Bố ruột</option>
                    <option value="Mẹ">Mẹ ruột</option>
                    <option value="Con">Con cái</option>
                    <option value="Người thân khác">Người thân khác</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Giới tính</label>
                  <select
                    value={pGender}
                    onChange={(e) => setPGender(e.target.value as Gender)}
                    className="w-full border border-stone-300 rounded px-2.5 py-2 bg-stone-50 font-sans"
                  >
                    <option value={Gender.MALE}>Nam (Dương cơ)</option>
                    <option value={Gender.FEMALE}>Nữ (Âm nhu)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Ngày sinh</label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={pDay}
                    onChange={(e) => setPDay(parseInt(e.target.value, 10) || 1)}
                    className="w-full border border-stone-300 rounded px-2.5 py-2 bg-stone-50 font-mono text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Tháng</label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={pMonth}
                    onChange={(e) => setPMonth(parseInt(e.target.value, 10) || 1)}
                    className="w-full border border-stone-300 rounded px-2.5 py-2 bg-stone-50 font-mono text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Năm</label>
                  <input
                    type="number"
                    min="1920"
                    max="2035"
                    value={pYear}
                    onChange={(e) => setPYear(parseInt(e.target.value, 10) || 1996)}
                    className="w-full border border-stone-300 rounded px-2.5 py-2 bg-stone-50 font-mono text-center font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Khung giờ sinh</label>
                  <select
                    value={pHour}
                    onChange={(e) => setPHour(e.target.value)}
                    className="w-full border border-stone-300 rounded px-2.5 py-2 bg-stone-50 font-sans"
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

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Nơi sinh</label>
                  <input
                    type="text"
                    value={pPlace}
                    onChange={(e) => setPPlace(e.target.value)}
                    placeholder="VD: Hà Nội"
                    className="w-full border border-stone-300 rounded px-2.5 py-2 bg-stone-50"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pIsDefault}
                    onChange={(e) => setPIsDefault(e.target.checked)}
                    className="rounded text-[#7B2428]"
                  />
                  <span className="font-bold text-stone-800">Đặt làm hồ sơ mặc định ưu tiên</span>
                </label>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsProfileModalOpen(false)}
                  className="px-4 py-2 border border-stone-300 rounded text-stone-600 font-bold"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#7B2428] hover:bg-[#5C171B] text-white rounded font-bold shadow"
                >
                  Lưu Hồ Sơ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
