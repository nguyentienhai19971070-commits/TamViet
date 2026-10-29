import React, { useState, useMemo } from 'react';
import { FamilyMember, Gender, MemorialReminder, ActiveTab } from '../types';
import { INITIAL_MEMBERS } from '../services/mockDatabase';
import { ImageUploader } from './ImageUploader';
import { 
  Users, Plus, Calendar, MapPin, Search, Heart, 
  Sparkles, Award, Bell, Shield, ChevronDown, ChevronRight, 
  ExternalLink, ZoomIn, ZoomOut, RotateCcw, X, Edit3, Image, 
  UserCheck, BookOpen, AlertCircle, CheckCircle2 
} from 'lucide-react';

interface GiaPhaModuleProps {
  onSelectTab?: (tab: ActiveTab) => void;
}

export const GiaPhaModule: React.FC<GiaPhaModuleProps> = ({ onSelectTab }) => {
  const [members, setMembers] = useState<FamilyMember[]>(INITIAL_MEMBERS);
  const [selectedMember, setSelectedMember] = useState<FamilyMember>(INITIAL_MEMBERS[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBranch, setSelectedBranch] = useState<string>('ALL');
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);

  // Modal thêm / chỉnh sửa thành viên
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);

  // Form states (ĐÃ XÓA HOÀN TOÀN TRƯỜNG NHẬP URL - THAY BẰNG UPLOAD TRỰC TIẾP)
  const [formFullName, setFormFullName] = useState('');
  const [formGender, setFormGender] = useState<Gender>(Gender.MALE);
  const [formGeneration, setFormGeneration] = useState(1);
  const [formRelationship, setFormRelationship] = useState('');
  const [formBranch, setFormBranch] = useState('Chi Trưởng');
  const [formBirthYear, setFormBirthYear] = useState('');
  const [formDeathYear, setFormDeathYear] = useState('');
  const [formIsDeceased, setFormIsDeceased] = useState(false);
  const [formMemorialDay, setFormMemorialDay] = useState('');
  const [formBurialPlace, setFormBurialPlace] = useState('');
  const [formBirthPlace, setFormBirthPlace] = useState('');
  const [formBiography, setFormBiography] = useState('');
  const [formAvatarUrl, setFormAvatarUrl] = useState('');
  const [formParentId, setFormParentId] = useState<string>('');
  const [formSpouseId, setFormSpouseId] = useState<string>('');

  // Danh sách các chi phái
  const branches = useMemo(() => {
    const list = new Set<string>();
    members.forEach(m => {
      if (m.branchName) list.add(m.branchName);
    });
    return Array.from(list);
  }, [members]);

  // Phân tầng thế hệ (Generations: 1, 2, 3, 4, 5...)
  const generationGroups = useMemo(() => {
    const map: Record<number, FamilyMember[]> = {};
    members.forEach(m => {
      if (selectedBranch !== 'ALL' && m.branchName && m.branchName !== selectedBranch) {
        return;
      }
      if (searchTerm) {
        const query = searchTerm.toLowerCase();
        const matchesName = m.fullName.toLowerCase().includes(query);
        const matchesRel = m.relationship.toLowerCase().includes(query);
        if (!matchesName && !matchesRel) return;
      }
      if (!map[m.generation]) map[m.generation] = [];
      map[m.generation].push(m);
    });
    return map;
  }, [members, selectedBranch, searchTerm]);

  const generations = Object.keys(generationGroups)
    .map(Number)
    .sort((a, b) => a - b);

  // Thuật toán tính ngày giỗ âm lịch sắp tới
  const upcomingMemorials: MemorialReminder[] = useMemo(() => {
    const currentLunarMonth = 2;
    const currentLunarDay = 18;

    return members
      .filter(m => m.isDeceased && m.lunarMemorialDay)
      .map(m => {
        const parts = m.lunarMemorialDay!.split('/');
        const mDay = parseInt(parts[0], 10) || 1;
        const mMonth = parseInt(parts[1], 10) || 1;

        let diffDays = (mMonth - currentLunarMonth) * 30 + (mDay - currentLunarDay);
        if (diffDays < 0) diffDays += 354;

        return {
          member: m,
          daysRemaining: diffDays,
          formattedDate: `Ngày ${mDay} tháng ${mMonth} (Âm Lịch)`,
          isUpcomingSoon: diffDays <= 45
        };
      })
      .sort((a, b) => a.daysRemaining - b.daysRemaining);
  }, [members]);

  // Mở modal thêm thành viên mới
  const handleOpenAddModal = (parentId?: string) => {
    const parent = parentId ? members.find(m => m.id === parentId) : null;
    setEditingMember(null);
    setFormFullName('');
    setFormGender(Gender.MALE);
    setFormGeneration(parent ? parent.generation + 1 : 1);
    setFormRelationship(parent ? 'Hậu Duệ' : 'Tiền Nhân');
    setFormBranch(parent?.branchName || 'Chi Trưởng');
    setFormBirthYear('');
    setFormDeathYear('');
    setFormIsDeceased(false);
    setFormMemorialDay('');
    setFormBurialPlace('');
    setFormBirthPlace('Hà Nội');
    setFormBiography('');
    setFormAvatarUrl(''); // Rỗng để người dùng tải lên ảnh thực tế
    setFormParentId(parentId || '');
    setFormSpouseId('');
    setIsModalOpen(true);
  };

  // Mở modal sửa thông tin
  const handleOpenEditModal = (member: FamilyMember) => {
    setEditingMember(member);
    setFormFullName(member.fullName);
    setFormGender(member.gender);
    setFormGeneration(member.generation);
    setFormRelationship(member.relationship);
    setFormBranch(member.branchName || 'Chi Trưởng');
    setFormBirthYear(member.birthYear || '');
    setFormDeathYear(member.deathYear || '');
    setFormIsDeceased(member.isDeceased);
    setFormMemorialDay(member.lunarMemorialDay || '');
    setFormBurialPlace(member.burialPlace || '');
    setFormBirthPlace(member.birthPlace || '');
    setFormBiography(member.biography || '');
    setFormAvatarUrl(member.avatarUrl || '');
    setFormParentId(member.parentId || '');
    setFormSpouseId(member.spouseId || '');
    setIsModalOpen(true);
  };

  // Lưu thành viên (Thêm mới hoặc Cập nhật)
  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formFullName.trim()) {
      alert('Vui lòng nhập họ và tên thành viên.');
      return;
    }

    if (editingMember) {
      const updated = members.map(m => {
        if (m.id === editingMember.id) {
          return {
            ...m,
            fullName: formFullName,
            gender: formGender,
            generation: formGeneration,
            relationship: formRelationship,
            branchName: formBranch,
            birthYear: formBirthYear,
            deathYear: formDeathYear,
            isDeceased: formIsDeceased,
            lunarMemorialDay: formIsDeceased ? formMemorialDay : undefined,
            burialPlace: formIsDeceased ? formBurialPlace : undefined,
            birthPlace: formBirthPlace,
            biography: formBiography,
            avatarUrl: formAvatarUrl,
            parentId: formParentId || undefined,
            spouseId: formSpouseId || undefined
          };
        }
        return m;
      });
      setMembers(updated);
      setSelectedMember(updated.find(m => m.id === editingMember.id) || updated[0]);
    } else {
      const newId = 'mem-' + (Date.now() % 100000);
      const newMember: FamilyMember = {
        id: newId,
        fullName: formFullName,
        gender: formGender,
        generation: formGeneration,
        relationship: formRelationship,
        branchName: formBranch,
        birthYear: formBirthYear,
        deathYear: formDeathYear,
        isDeceased: formIsDeceased,
        lunarMemorialDay: formIsDeceased ? formMemorialDay : undefined,
        burialPlace: formIsDeceased ? formBurialPlace : undefined,
        birthPlace: formBirthPlace,
        biography: formBiography,
        avatarUrl: formAvatarUrl,
        parentId: formParentId || undefined,
        spouseId: formSpouseId || undefined,
        linkedPrayerId: 'vk-3'
      };

      let updatedMembers = [...members, newMember];
      if (formSpouseId) {
        updatedMembers = updatedMembers.map(m => {
          if (m.id === formSpouseId) {
            return { ...m, spouseId: newId };
          }
          return m;
        });
      }

      setMembers(updatedMembers);
      setSelectedMember(newMember);
    }

    setIsModalOpen(false);
  };

  const currentSpouse = useMemo(() => {
    if (!selectedMember || !selectedMember.spouseId) return null;
    return members.find(m => m.id === selectedMember.spouseId);
  }, [selectedMember, members]);

  const currentParent = useMemo(() => {
    if (!selectedMember || !selectedMember.parentId) return null;
    return members.find(m => m.id === selectedMember.parentId);
  }, [selectedMember, members]);

  const currentChildren = useMemo(() => {
    if (!selectedMember) return [];
    return members.filter(m => m.parentId === selectedMember.id);
  }, [selectedMember, members]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Banner Khí Sắc Gia Tộc */}
      <div className="bg-[#30241D] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B] shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 opacity-5 pointer-events-none">
          <Users className="w-full h-full text-[#C6A56B]" />
        </div>
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#7B2428] border border-[#C6A56B]/60 px-3.5 py-1 rounded-full text-xs text-[#E8D4AE] mb-3 shadow">
            <Shield className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>Phả Hệ Số Dòng Tộc – Vạn Đại Trường Tồn</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-title text-[#F8F4EC] tracking-wide mb-3">
            CÂY GIA PHẢ SỐ & NHẮC NGÀY GIỖ TỔ TIÊN
          </h1>
          <p className="text-stone-300 font-serif text-sm sm:text-base leading-relaxed">
            Sơ đồ cây phả hệ đa thế hệ tương tác trực quan. Gắn kết huyết thống từ Cụ Thủy Tổ đến hậu duệ kế thừa, tải ảnh chân dung trực tiếp từ điện thoại hoặc máy tính và nhắc nhở ngày kỵ nhật phụng sự tổ tiên.
          </p>
        </div>
      </div>

      {/* Thanh Nhắc Nhở Ngày Giỗ Sắp Tới */}
      <div className="bg-gradient-to-r from-amber-950 via-[#441114] to-[#30241D] border-2 border-[#C6A56B] rounded-2xl p-5 mb-8 shadow-xl text-[#F8F4EC]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C6A56B]/30 pb-3 mb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-full bg-[#7B2428] border border-[#C6A56B] flex items-center justify-center text-[#C6A56B]">
              <Bell className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h3 className="font-bold font-title text-[#E8D4AE] text-base">
                Nhắc Nhở Ngày Giỗ Cổ Truyền (Sắp Tới Trong Dòng Họ)
              </h3>
              <p className="text-xs text-stone-300 font-serif">
                Hệ thống tự động quy đổi lịch sóc vọng để cháu con chuẩn bị lễ vật và văn khấn chu toàn.
              </p>
            </div>
          </div>
          <span className="text-xs font-serif bg-[#C6A56B]/20 text-[#E8D4AE] border border-[#C6A56B]/40 px-3 py-1 rounded-full">
            Hôm nay: Tiết Kinh Trập (Tháng 2 Âm Lịch)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {upcomingMemorials.slice(0, 3).map((item, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedMember(item.member)}
              className="bg-black/30 hover:bg-black/50 border border-[#C6A56B]/40 rounded-xl p-3.5 cursor-pointer transition flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#C6A56B] flex-shrink-0 bg-[#7B2428]">
                  {item.member.avatarUrl ? (
                    <img
                      src={item.member.avatarUrl}
                      alt={item.member.fullName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#E8D4AE] font-bold text-xs">
                      {item.member.fullName.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <div className="font-bold text-sm text-[#F8F4EC] leading-tight flex items-center space-x-1.5">
                    <span>{item.member.fullName}</span>
                    <span className="text-[10px] bg-[#7B2428] text-amber-200 px-1.5 py-0.2 rounded font-sans">
                      Đời {item.member.generation}
                    </span>
                  </div>
                  <div className="text-xs text-[#C6A56B] font-serif mt-0.5">
                    {item.formattedDate}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  item.daysRemaining <= 15
                    ? 'bg-rose-900/80 text-rose-200 border border-rose-500 animate-pulse'
                    : 'bg-[#7B2428]/60 text-amber-200 border border-[#C6A56B]/30'
                }`}>
                  {item.daysRemaining === 0 ? 'Hôm nay!' : `Còn ${item.daysRemaining} ngày`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Thanh Điều Khiển Cây Phả Hệ */}
      <div className="bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-xl p-4 shadow-sm mb-6 flex flex-wrap justify-between items-center gap-4">
        {/* Tìm kiếm & Lọc Chi */}
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative min-w-[220px]">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm theo họ tên, quan hệ..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-stone-300 rounded-lg bg-stone-50 outline-none focus:ring-2 focus:ring-[#7B2428]"
            />
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-stone-500 font-medium">Lọc Chi/Nhánh:</span>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="border border-stone-300 rounded-lg px-2.5 py-1.5 bg-stone-50 text-xs font-semibold text-stone-800 outline-none"
            >
              <option value="ALL">Toàn Thể Gia Tộc ({members.length} người)</option>
              {branches.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Zoom & Thêm Thành Viên */}
        <div className="flex items-center space-x-2.5">
          <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50 p-0.5">
            <button
              onClick={() => setZoomLevel(prev => Math.max(0.7, prev - 0.1))}
              className="p-1.5 hover:bg-stone-200 rounded text-stone-600"
              title="Thu nhỏ sơ đồ"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono px-2 text-stone-600 font-semibold">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel(prev => Math.min(1.4, prev + 0.1))}
              className="p-1.5 hover:bg-stone-200 rounded text-stone-600"
              title="Phóng to sơ đồ"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoomLevel(1.0)}
              className="p-1.5 hover:bg-stone-200 rounded text-stone-600 border-l border-stone-200 ml-0.5"
              title="Đặt lại kích thước"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => handleOpenAddModal()}
            className="bg-[#7B2428] hover:bg-[#5C171B] text-[#F8F4EC] px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow transition transform active:scale-95"
          >
            <Plus className="w-4 h-4 text-[#C6A56B]" />
            <span>Thêm Tiền Nhân / Thành Viên</span>
          </button>
        </div>
      </div>

      {/* Khu vực chính: Sơ Đồ Cây Tương Tác & Bảng Hồ Sơ Chi Tiết */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Canvas Sơ Đồ Cây Phân Tầng Thế Hệ (Col 8) */}
        <div className="lg:col-span-8 bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 shadow-xl min-h-[600px] overflow-x-auto relative">
          <div 
            className="transition-transform duration-200 origin-top-left space-y-12 py-4"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            {generations.map((gen) => {
              const genMembers = generationGroups[gen] || [];
              return (
                <div key={gen} className="relative">
                  {/* Tiêu đề Thế Hệ */}
                  <div className="flex items-center space-x-3 mb-5">
                    <span className="bg-[#7B2428] text-[#F8F4EC] text-xs font-title font-bold px-3 py-1 rounded-full border border-[#C6A56B] shadow-sm flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-[#C6A56B]" />
                      <span>THẾ HỆ THỨ {gen}</span>
                    </span>
                    <div className="h-px bg-gradient-to-r from-[#C6A56B] to-transparent flex-1"></div>
                    <span className="text-[11px] text-stone-400 font-serif italic">
                      {genMembers.length} thành viên
                    </span>
                  </div>

                  {/* Thẻ thành viên trong cùng một thế hệ */}
                  <div className="flex flex-wrap gap-4 items-center justify-start pl-4">
                    {genMembers.map((member) => {
                      const isSelected = selectedMember.id === member.id;
                      const spouse = member.spouseId ? members.find(m => m.id === member.spouseId) : null;

                      return (
                        <div key={member.id} className="flex items-center space-x-1.5 relative group">
                          {/* Card Chính */}
                          <div
                            onClick={() => setSelectedMember(member)}
                            className={`w-64 p-3.5 rounded-xl border-2 cursor-pointer transition transform active:scale-95 shadow-md flex items-center space-x-3 relative overflow-hidden ${
                              isSelected
                                ? 'bg-gradient-to-br from-[#7B2428] to-[#5C171B] text-[#F8F4EC] border-[#C6A56B] ring-2 ring-[#C6A56B]/50'
                                : member.isDeceased
                                ? 'bg-stone-50 border-stone-300 text-stone-800 hover:border-[#7B2428]'
                                : 'bg-white border-stone-200 text-stone-800 hover:border-[#C6A56B]'
                            }`}
                          >
                            {/* Avatar */}
                            <div className="relative w-12 h-12 flex-shrink-0">
                              <div className={`w-full h-full rounded-full overflow-hidden border-2 flex items-center justify-center ${
                                isSelected ? 'border-[#C6A56B] bg-[#5C171B]' : 'border-stone-300 bg-stone-100'
                              }`}>
                                {member.avatarUrl ? (
                                  <img
                                    src={member.avatarUrl}
                                    alt={member.fullName}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <span className={`font-title font-bold text-sm ${isSelected ? 'text-[#E8D4AE]' : 'text-[#7B2428]'}`}>
                                    {member.fullName.charAt(0)}
                                  </span>
                                )}
                              </div>
                              {member.isDeceased && (
                                <span className="absolute -bottom-1 -right-1 bg-stone-700 text-white text-[9px] px-1 rounded-full font-serif border border-white">
                                  Tạ thế
                                </span>
                              )}
                            </div>

                            {/* Thông tin vắn tắt */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-1">
                                <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-[#F8F4EC]' : 'text-stone-900'}`}>
                                  {member.fullName}
                                </h4>
                              </div>

                              <p className={`text-[10px] truncate ${isSelected ? 'text-[#E8D4AE]' : 'text-[#7B2428] font-semibold'}`}>
                                {member.relationship}
                              </p>

                              <div className={`text-[10px] font-mono mt-0.5 ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                                {member.birthYear || '—'} {member.isDeceased ? `– ${member.deathYear || '?'}` : '(Hiện tiền)'}
                              </div>

                              {member.lunarMemorialDay && member.isDeceased && (
                                <div className={`text-[9px] font-serif font-bold mt-1 ${isSelected ? 'text-amber-200' : 'text-rose-900'}`}>
                                  Giỗ: {member.lunarMemorialDay} AL
                                </div>
                              )}
                            </div>

                            {/* Nút thêm nhánh con trực tiếp */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenAddModal(member.id);
                              }}
                              title="Thêm hậu duệ trực hệ"
                              className={`absolute right-1 top-1 p-1 rounded-full opacity-0 group-hover:opacity-100 transition ${
                                isSelected ? 'bg-[#5C171B] text-[#C6A56B]' : 'bg-stone-200 text-stone-700 hover:bg-[#7B2428] hover:text-white'
                              }`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Thẻ Phối Ngẫu (Vợ / Chồng) kết nối song hành */}
                          {spouse && (
                            <div
                              onClick={() => setSelectedMember(spouse)}
                              title={`Phối ngẫu: ${spouse.fullName}`}
                              className={`w-14 h-14 p-1 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition ${
                                selectedMember.id === spouse.id
                                  ? 'bg-[#7B2428] border-[#C6A56B] text-white shadow'
                                  : 'bg-rose-50/70 border-rose-300 hover:border-[#7B2428] text-rose-900'
                              }`}
                            >
                              <Heart className="w-3 h-3 text-rose-500 fill-current mb-0.5" />
                              <div className="w-7 h-7 rounded-full overflow-hidden border border-rose-400 bg-white flex items-center justify-center">
                                {spouse.avatarUrl ? (
                                  <img
                                    src={spouse.avatarUrl}
                                    alt={spouse.fullName}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <span className="text-[10px] font-bold text-rose-700">
                                    {spouse.fullName.charAt(0)}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bảng Chi Tiết Thành Viên Đang Chọn & Phụ Mẫu / Hậu Duệ (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 shadow-xl sticky top-24">
            {/* Header Member Profile */}
            <div className="flex items-start justify-between border-b border-[#C6A56B]/30 pb-4 mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#C6A56B] shadow-md flex-shrink-0 bg-stone-100 flex items-center justify-center">
                  {selectedMember.avatarUrl ? (
                    <img
                      src={selectedMember.avatarUrl}
                      alt={selectedMember.fullName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-xl font-bold font-title text-[#7B2428]">
                      {selectedMember.fullName.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <span className="text-[10px] bg-[#7B2428] text-[#F8F4EC] px-2 py-0.5 rounded font-bold font-title">
                    Thế hệ thứ {selectedMember.generation}
                  </span>
                  <h3 className="text-xl font-bold font-title text-[#7B2428] mt-1 leading-tight">
                    {selectedMember.fullName}
                  </h3>
                  <div className="text-xs text-stone-600 font-serif">
                    {selectedMember.relationship} {selectedMember.branchName && `• ${selectedMember.branchName}`}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleOpenEditModal(selectedMember)}
                className="p-2 rounded-lg bg-stone-100 hover:bg-[#7B2428] hover:text-white transition text-stone-600"
                title="Chỉnh sửa thông tin"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            {/* Chi tiết dữ liệu nhân thân */}
            <div className="space-y-3 text-xs font-serif text-stone-700">
              <div className="grid grid-cols-2 gap-2 bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                <div>
                  <span className="text-stone-400 block text-[10px]">Năm sinh – Mất</span>
                  <strong className="text-stone-900 text-xs">
                    {selectedMember.birthYear || '—'} {selectedMember.isDeceased ? `– ${selectedMember.deathYear || '?'}` : '(Hiện tiền)'}
                  </strong>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px]">Giới tính</span>
                  <strong className="text-stone-900 text-xs">
                    {selectedMember.gender === Gender.MALE ? 'Nam (Dương cơ)' : 'Nữ (Âm nhu)'}
                  </strong>
                </div>
              </div>

              {selectedMember.isDeceased && (
                <div className="bg-amber-50/80 border border-amber-300 p-3 rounded-lg text-amber-950 space-y-1">
                  <div className="flex items-center space-x-1.5 font-bold text-xs text-[#7B2428]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Ngày Giỗ Kỵ Nhật: Ngày {selectedMember.lunarMemorialDay || 'Chưa cập nhật'} (Âm Lịch)</span>
                  </div>
                  {selectedMember.burialPlace && (
                    <div className="text-[11px] text-stone-600 flex items-start space-x-1 pt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C6A56B] flex-shrink-0 mt-0.5" />
                      <span>Từ đường / Nơi an nghỉ: {selectedMember.burialPlace}</span>
                    </div>
                  )}

                  {onSelectTab && (
                    <button
                      onClick={() => onSelectTab(ActiveTab.VANKHAN)}
                      className="mt-2 text-[11px] bg-[#7B2428] hover:bg-[#5C171B] text-white px-3 py-1 rounded-md font-bold flex items-center space-x-1 w-full justify-center transition shadow-sm"
                    >
                      <BookOpen className="w-3 h-3 text-[#C6A56B]" />
                      <span>Mở Văn Khấn Ngày Giỗ Cho {selectedMember.fullName}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Tiểu sử tiền nhân */}
              <div>
                <span className="text-stone-500 font-bold block mb-1">Tiểu sử & Công đức:</span>
                <p className="bg-stone-50 p-3 rounded-lg border border-stone-200 text-stone-800 leading-relaxed text-[11px]">
                  {selectedMember.biography || 'Đang cập nhật công đức và gia phong của tiền nhân...'}
                </p>
              </div>

              {/* Mối quan hệ thân tộc lân cận */}
              <div className="pt-2 border-t border-stone-200 space-y-2">
                <span className="text-stone-500 font-bold block text-[11px]">Quan Hệ Huyết Thống Gần Nhất:</span>

                {currentSpouse && (
                  <div 
                    onClick={() => setSelectedMember(currentSpouse)}
                    className="flex items-center justify-between p-2 rounded-lg bg-rose-50/60 border border-rose-200 cursor-pointer hover:bg-rose-100/70 transition"
                  >
                    <div className="flex items-center space-x-2">
                      <Heart className="w-3.5 h-3.5 text-rose-600 fill-current" />
                      <span className="font-semibold text-rose-950">Phối ngẫu (Vợ/Chồng): {currentSpouse.fullName}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-rose-600" />
                  </div>
                )}

                {currentParent && (
                  <div 
                    onClick={() => setSelectedMember(currentParent)}
                    className="flex items-center justify-between p-2 rounded-lg bg-stone-100 border border-stone-200 cursor-pointer hover:bg-stone-200 transition"
                  >
                    <div className="flex items-center space-x-2">
                      <Award className="w-3.5 h-3.5 text-[#7B2428]" />
                      <span className="font-semibold text-stone-800">Tiền bối trực hệ: {currentParent.fullName}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
                  </div>
                )}

                {currentChildren.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[10px] text-stone-400 font-bold uppercase">Hậu duệ (Các con):</span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentChildren.map(child => (
                        <span
                          key={child.id}
                          onClick={() => setSelectedMember(child)}
                          className="bg-stone-100 hover:bg-[#7B2428] hover:text-white px-2.5 py-1 rounded text-[11px] font-semibold border border-stone-200 cursor-pointer transition"
                        >
                          {child.fullName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Nút thêm con nhanh từ panel */}
              <div className="pt-2">
                <button
                  onClick={() => handleOpenAddModal(selectedMember.id)}
                  className="w-full bg-[#FFFDF9] hover:bg-stone-100 border border-[#7B2428] text-[#7B2428] font-bold py-2 rounded-lg text-xs flex items-center justify-center space-x-1.5 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm Hậu Duệ Cho {selectedMember.fullName}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Thêm & Chỉnh Sửa Thành Viên Gia Phả (ĐÃ BỎ Ô URL VÀ THAY BẰNG UPLOADER) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl max-w-xl w-full p-6 shadow-2xl relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold font-title text-[#7B2428] border-b border-[#C6A56B]/40 pb-3 mb-5 flex items-center space-x-2">
              <Users className="w-5 h-5 text-[#C6A56B]" />
              <span>{editingMember ? 'Cập Nhật Hồ Sơ Thành Viên' : 'Thêm Thành Viên Vào Phả Hệ'}</span>
            </h3>

            <form onSubmit={handleSaveMember} className="space-y-4 text-xs font-serif">
              {/* MỤC UPLOAD ẢNH CHÂN DUNG TRỰC TIẾP (HOÀN TOÀN KHÔNG DÙNG URL) */}
              <ImageUploader
                currentImageUrl={formAvatarUrl}
                gender={formGender}
                title="Ảnh Chân Dung Thành Viên Gia Phả"
                onImageChange={(newUrl) => setFormAvatarUrl(newUrl)}
                onImageRemove={() => setFormAvatarUrl('')}
              />

              <div>
                <label className="block font-bold text-stone-700 mb-1">Họ và tên thành viên *</label>
                <input
                  type="text"
                  required
                  value={formFullName}
                  onChange={(e) => setFormFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn Khang..."
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-stone-50 font-sans outline-none focus:ring-2 focus:ring-[#7B2428]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Giới tính</label>
                  <select
                    value={formGender}
                    onChange={(e) => setFormGender(e.target.value as Gender)}
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none"
                  >
                    <option value={Gender.MALE}>Nam (Dương cơ)</option>
                    <option value={Gender.FEMALE}>Nữ (Âm nhu)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-stone-700 mb-1">Thuộc Thế Hệ Thứ</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={formGeneration}
                    onChange={(e) => setFormGeneration(parseInt(e.target.value, 10) || 1)}
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 text-center font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Quan hệ gia đình / Vai vế</label>
                  <input
                    type="text"
                    value={formRelationship}
                    onChange={(e) => setFormRelationship(e.target.value)}
                    placeholder="VD: Cụ Cố, Bác Trưởng, Thân Chủ..."
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                  />
                </div>

                <div>
                  <label className="block font-medium text-stone-700 mb-1">Chi / Nhánh dòng tộc</label>
                  <input
                    type="text"
                    value={formBranch}
                    onChange={(e) => setFormBranch(e.target.value)}
                    placeholder="VD: Chi Trưởng, Chi Thứ Hai..."
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Năm sinh</label>
                  <input
                    type="text"
                    value={formBirthYear}
                    onChange={(e) => setFormBirthYear(e.target.value)}
                    placeholder="VD: 1945"
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                  />
                </div>

                <div className="flex flex-col justify-end">
                  <label className="flex items-center space-x-2 cursor-pointer pb-2">
                    <input
                      type="checkbox"
                      checked={formIsDeceased}
                      onChange={(e) => setFormIsDeceased(e.target.checked)}
                      className="rounded text-[#7B2428] w-4 h-4"
                    />
                    <span className="font-bold text-stone-800">Đã tạ thế (Có ngày giỗ)</span>
                  </label>
                </div>
              </div>

              {formIsDeceased && (
                <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-300 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-[#7B2428] mb-1">Ngày Giỗ (Âm Lịch) *</label>
                      <input
                        type="text"
                        value={formMemorialDay}
                        onChange={(e) => setFormMemorialDay(e.target.value)}
                        placeholder="Định dạng: Ngày/Tháng (vd: 15/07)"
                        className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white font-mono font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Năm mất</label>
                      <input
                        type="text"
                        value={formDeathYear}
                        onChange={(e) => setFormDeathYear(e.target.value)}
                        placeholder="VD: 2020"
                        className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Từ đường / Nơi an táng</label>
                    <input
                      type="text"
                      value={formBurialPlace}
                      onChange={(e) => setFormBurialPlace(e.target.value)}
                      placeholder="VD: Nghĩa trang gia tộc, Làng Cổ Hà Tây..."
                      className="w-full border border-stone-300 rounded px-2.5 py-1.5 bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Kết nối Phối Ngẫu & Cha Mẹ */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Trực hệ thuộc cha/mẹ:</label>
                  <select
                    value={formParentId}
                    onChange={(e) => setFormParentId(e.target.value)}
                    className="w-full border border-stone-300 rounded-lg px-2.5 py-2 bg-stone-50"
                  >
                    <option value="">(Không có / Cụ Thủy Tổ)</option>
                    {members
                      .filter(m => !editingMember || m.id !== editingMember.id)
                      .map(m => (
                        <option key={m.id} value={m.id}>
                          Đời {m.generation}: {m.fullName}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-stone-700 mb-1">Phối ngẫu (Vợ / Chồng):</label>
                  <select
                    value={formSpouseId}
                    onChange={(e) => setFormSpouseId(e.target.value)}
                    className="w-full border border-stone-300 rounded-lg px-2.5 py-2 bg-stone-50"
                  >
                    <option value="">(Chưa liên kết phối ngẫu)</option>
                    {members
                      .filter(m => !editingMember || m.id !== editingMember.id)
                      .map(m => (
                        <option key={m.id} value={m.id}>
                          {m.fullName} ({m.relationship})
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Tiểu sử, công đức và gia phong</label>
                <textarea
                  value={formBiography}
                  onChange={(e) => setFormBiography(e.target.value)}
                  rows={3}
                  placeholder="Ghi lại hành trạng, sự nghiệp, đức độ và di huấn của tiền nhân cho con cháu đời sau..."
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 text-xs"
                />
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-stone-300 rounded-lg font-bold text-stone-600 hover:bg-stone-100"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-lg bg-[#7B2428] hover:bg-[#5C171B] text-white font-bold shadow-md transition"
                >
                  Lưu Vào Phả Hệ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
