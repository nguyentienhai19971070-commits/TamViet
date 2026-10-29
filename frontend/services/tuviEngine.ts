import { 
  Gender, CalendarType, PalaceData, TuViChartData, StarItem, 
  StarCombination, TuViSchool, AnnualTransitData, LuuNguyetItem, TransitStarsGroup 
} from '../types';
import { CAN, CHI, getNapAm, convertSolarToApproxLunar } from './lunarCalendar';

export const PALACE_NAMES = [
  'Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch',
  'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách',
  'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'
];

export const LUNAR_MONTH_NAMES = [
  'Tháng Giêng', 'Tháng Hai', 'Tháng Ba', 'Tháng Tư',
  'Tháng Năm', 'Tháng Sáu', 'Tháng Bảy', 'Tháng Tám',
  'Tháng Chín', 'Tháng Mười', 'Tháng Mười Một', 'Tháng Chạp'
];

// Định Vị Cục từ Can Năm và Chi Cung Mệnh
export function determineCuc(yearCan: string, menhChiIndex: number): { name: string; number: number } {
  const canPair = Math.floor(CAN.indexOf(yearCan) / 2);
  const chiGroup = Math.floor((menhChiIndex % 6) / 2);

  const CUC_MATRIX: { name: string; number: number }[][] = [
    [{ name: 'Thủy Nhị Cục', number: 2 }, { name: 'Hỏa Lục Cục', number: 6 }, { name: 'Mộc Tam Cục', number: 3 }],
    [{ name: 'Hỏa Lục Cục', number: 6 }, { name: 'Thổ Ngũ Cục', number: 5 }, { name: 'Kim Tứ Cục', number: 4 }],
    [{ name: 'Thổ Ngũ Cục', number: 5 }, { name: 'Mộc Tam Cục', number: 3 }, { name: 'Thủy Nhị Cục', number: 2 }],
    [{ name: 'Mộc Tam Cục', number: 3 }, { name: 'Kim Tứ Cục', number: 4 }, { name: 'Hỏa Lục Cục', number: 6 }],
    [{ name: 'Kim Tứ Cục', number: 4 }, { name: 'Thủy Nhị Cục', number: 2 }, { name: 'Thổ Ngũ Cục', number: 5 }]
  ];

  return CUC_MATRIX[canPair % 5][chiGroup % 3];
}

// Tìm vị trí cung khởi sao Tử Vi theo Cục và Ngày Sinh Âm Lịch
export function findTuViPalaceIndex(cucNumber: number, lunarDay: number): number {
  let quotient = Math.floor(lunarDay / cucNumber);
  let remainder = lunarDay % cucNumber;

  if (remainder === 0) {
    return (2 + (quotient - 1)) % 12;
  } else {
    let diff = cucNumber - remainder;
    let adjustedQuotient = quotient + 1;
    if (diff % 2 === 0) {
      return (2 + (adjustedQuotient - 1) + diff + 24) % 12;
    } else {
      return (2 + (adjustedQuotient - 1) - diff + 24) % 12;
    }
  }
}

// Bảng Miếu Hãm của 14 Chính Tinh
const STAR_BRIGHTNESS: Record<string, Record<number, 'Miếu' | 'Vượng' | 'Đắc' | 'Hãm' | 'Bình'>> = {
  'Tử Vi': { 0: 'Vượng', 1: 'Miếu', 2: 'Miếu', 3: 'Vượng', 4: 'Đắc', 5: 'Vượng', 6: 'Miếu', 7: 'Miếu', 8: 'Đắc', 9: 'Vượng', 10: 'Bình', 11: 'Bình' },
  'Thiên Phủ': { 0: 'Miếu', 1: 'Miếu', 2: 'Miếu', 3: 'Bình', 4: 'Miếu', 5: 'Đắc', 6: 'Vượng', 7: 'Miếu', 8: 'Đắc', 9: 'Hãm', 10: 'Miếu', 11: 'Đắc' },
  'Thái Dương': { 0: 'Hãm', 1: 'Hãm', 2: 'Vượng', 3: 'Miếu', 4: 'Vượng', 5: 'Vượng', 6: 'Miếu', 7: 'Đắc', 8: 'Hãm', 9: 'Hãm', 10: 'Hãm', 11: 'Hãm' },
  'Thái Âm': { 0: 'Miếu', 1: 'Miếu', 2: 'Hãm', 3: 'Hãm', 4: 'Hãm', 5: 'Hãm', 6: 'Hãm', 7: 'Hãm', 8: 'Đắc', 9: 'Vượng', 10: 'Miếu', 11: 'Miếu' },
  'Vũ Khúc': { 0: 'Vượng', 1: 'Miếu', 2: 'Đắc', 3: 'Hãm', 4: 'Miếu', 5: 'Bình', 6: 'Vượng', 7: 'Miếu', 8: 'Đắc', 9: 'Hãm', 10: 'Miếu', 11: 'Bình' },
  'Thiên Đồng': { 0: 'Vượng', 1: 'Hãm', 2: 'Miếu', 3: 'Đắc', 4: 'Bình', 5: 'Hãm', 6: 'Hãm', 7: 'Bình', 8: 'Miếu', 9: 'Hãm', 10: 'Hãm', 11: 'Đắc' },
  'Liêm Trinh': { 0: 'Bình', 1: 'Đắc', 2: 'Miếu', 3: 'Hãm', 4: 'Vượng', 5: 'Hãm', 6: 'Bình', 7: 'Đắc', 8: 'Miếu', 9: 'Hãm', 10: 'Vượng', 11: 'Hãm' },
  'Thiên Cơ': { 0: 'Đắc', 1: 'Hãm', 2: 'Miếu', 3: 'Miếu', 4: 'Vượng', 5: 'Bình', 6: 'Đắc', 7: 'Hãm', 8: 'Miếu', 9: 'Miếu', 10: 'Vượng', 11: 'Bình' },
  'Thiên Tướng': { 0: 'Vượng', 1: 'Miếu', 2: 'Miếu', 3: 'Hãm', 4: 'Đắc', 5: 'Đắc', 6: 'Vượng', 7: 'Miếu', 8: 'Miếu', 9: 'Hãm', 10: 'Đắc', 11: 'Đắc' },
  'Thiên Lương': { 0: 'Miếu', 1: 'Vượng', 2: 'Miếu', 3: 'Miếu', 4: 'Vượng', 5: 'Hãm', 6: 'Miếu', 7: 'Vượng', 8: 'Hãm', 9: 'Đắc', 10: 'Miếu', 11: 'Hãm' },
  'Thất Sát': { 0: 'Miếu', 1: 'Miếu', 2: 'Miếu', 3: 'Hãm', 4: 'Đắc', 5: 'Bình', 6: 'Miếu', 7: 'Miếu', 8: 'Miếu', 9: 'Hãm', 10: 'Đắc', 11: 'Bình' },
  'Phá Quân': { 0: 'Miếu', 1: 'Vượng', 2: 'Hãm', 3: 'Hãm', 4: 'Đắc', 5: 'Hãm', 6: 'Miếu', 7: 'Vượng', 8: 'Hãm', 9: 'Hãm', 10: 'Đắc', 11: 'Hãm' },
  'Cự Môn': { 0: 'Vượng', 1: 'Hãm', 2: 'Miếu', 3: 'Miếu', 4: 'Hãm', 5: 'Hãm', 6: 'Vượng', 7: 'Hãm', 8: 'Miếu', 9: 'Miếu', 10: 'Hãm', 11: 'Vượng' },
  'Tham Lang': { 0: 'Hãm', 1: 'Miếu', 2: 'Đắc', 3: 'Hãm', 4: 'Miếu', 5: 'Hãm', 6: 'Hãm', 7: 'Miếu', 8: 'Đắc', 9: 'Hãm', 10: 'Miếu', 11: 'Hãm' }
};

// Bảng An Tứ Hóa
export const TU_HOA_TABLE: Record<string, { loc: string; quyen: string; khoa: string; ky: string }> = {
  'Giáp': { loc: 'Liêm Trinh', quyen: 'Phá Quân', khoa: 'Vũ Khúc', ky: 'Thái Dương' },
  'Ất': { loc: 'Thiên Cơ', quyen: 'Thiên Lương', khoa: 'Tử Vi', ky: 'Thái Âm' },
  'Bính': { loc: 'Thiên Đồng', quyen: 'Thiên Cơ', khoa: 'Văn Xương', ky: 'Liêm Trinh' },
  'Đinh': { loc: 'Thái Âm', quyen: 'Thiên Đồng', khoa: 'Thiên Cơ', ky: 'Cự Môn' },
  'Mậu': { loc: 'Tham Lang', quyen: 'Thái Âm', khoa: 'Hữu Bật', ky: 'Thiên Cơ' },
  'Kỷ': { loc: 'Vũ Khúc', quyen: 'Tham Lang', khoa: 'Thiên Lương', ky: 'Văn Khúc' },
  'Canh': { loc: 'Thái Dương', quyen: 'Vũ Khúc', khoa: 'Thái Âm', ky: 'Thiên Đồng' },
  'Tân': { loc: 'Cự Môn', quyen: 'Thái Dương', khoa: 'Văn Khúc', ky: 'Văn Xương' },
  'Nhâm': { loc: 'Thiên Lương', quyen: 'Tử Vi', khoa: 'Thiên Phủ', ky: 'Vũ Khúc' },
  'Quý': { loc: 'Phá Quân', quyen: 'Cự Môn', khoa: 'Thái Âm', ky: 'Tham Lang' }
};

// Vị Trí Vòng Lộc Tồn theo Can
export const LOC_TON_POSITIONS: Record<string, number> = {
  'Giáp': 2, 'Ất': 3, 'Bính': 5, 'Đinh': 6, 'Mậu': 5,
  'Kỷ': 6, 'Canh': 8, 'Tân': 9, 'Nhâm': 11, 'Quý': 0
};

export const LOC_TON_CYCLE_NAMES = [
  'Bác Sỹ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao',
  'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần',
  'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ'
];

export const THAI_TUE_CYCLE_NAMES = [
  'Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm',
  'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức',
  'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'
];

export function findTuanTriet(yearCan: string, yearChiIndex: number): { tuanBranches: number[]; trietBranches: number[] } {
  const canIndex = CAN.indexOf(yearCan);
  const offset = (yearChiIndex - canIndex + 12) % 12;
  const tuan1 = (offset + 10) % 12;
  const tuan2 = (offset + 11) % 12;

  const trietMap: Record<string, number[]> = {
    'Giáp': [8, 9], 'Kỷ': [8, 9],
    'Ất': [6, 7], 'Canh': [6, 7],
    'Bính': [4, 5], 'Tân': [4, 5],
    'Đinh': [2, 3], 'Nhâm': [2, 3],
    'Mậu': [0, 1], 'Quý': [0, 1]
  };

  return {
    tuanBranches: [tuan1, tuan2],
    trietBranches: trietMap[yearCan] || [8, 9]
  };
}

// ==================== TÍNH TOÁN LƯU NIÊN & LƯU NGUYỆT ====================
export function calculateAnnualTransit(
  palaces: PalaceData[],
  birthYear: number,
  lunarMonth: number,
  hourIndex: number,
  transitYear: number
): AnnualTransitData {
  const tCanIdx = (transitYear + 6) % 10;
  const tChiIdx = (transitYear + 8) % 12;
  const transitCan = CAN[tCanIdx];
  const transitChi = CHI[tChiIdx];
  const transitNapAm = getNapAm(transitYear);

  // 1. Sao Lưu Thái Tuế tọa tại Chi của năm Lưu Niên
  const luuThaiTueIdx = tChiIdx;
  // 2. Lưu Tang Môn ở sau Lưu Thái Tuế 2 cung, Lưu Bạch Hổ xung chiếu Lưu Tang Môn
  const luuTangMonIdx = (luuThaiTueIdx + 2) % 12;
  const luuBachHoIdx = (luuTangMonIdx + 6) % 12;

  // 3. Lưu Lộc Tồn theo Can của năm Lưu Niên
  const luuLocTonIdx = LOC_TON_POSITIONS[transitCan] ?? 2;
  // Lưu Kình Dương đứng trước Lộc Tồn 1 cung, Lưu Đà La đứng sau 1 cung
  const luuKinhDuongIdx = (luuLocTonIdx + 1) % 12;
  const luuDaLaIdx = (luuLocTonIdx - 1 + 12) % 12;

  // 4. Lưu Thiên Khốc và Lưu Thiên Hư: Khởi từ Ngọ (index 6), Khốc nghịch Hư thuận đến Chi năm xem
  const luuThienKhocIdx = (6 - tChiIdx + 24) % 12;
  const luuThienHuIdx = (6 + tChiIdx) % 12;

  // 5. Lưu Tứ Hóa theo Can của năm Lưu Niên
  const luuTuHoaConfig = TU_HOA_TABLE[transitCan] || TU_HOA_TABLE['Giáp'];

  const starsGroup: TransitStarsGroup = {
    luuThaiTueBranch: CHI[luuThaiTueIdx],
    luuLocTonBranch: CHI[luuLocTonIdx],
    luuKinhDuongBranch: CHI[luuKinhDuongIdx],
    luuDaLaBranch: CHI[luuDaLaIdx],
    luuTangMonBranch: CHI[luuTangMonIdx],
    luuBachHoBranch: CHI[luuBachHoIdx],
    luuThienKhocBranch: CHI[luuThienKhocIdx],
    luuThienHuBranch: CHI[luuThienHuIdx],
    luuTuHoa: {
      hoaLocStar: `Lưu Hóa Lộc (${luuTuHoaConfig.loc})`,
      hoaQuyenStar: `Lưu Hóa Quyền (${luuTuHoaConfig.quyen})`,
      hoaKhoaStar: `Lưu Hóa Khoa (${luuTuHoaConfig.khoa})`,
      hoaKyStar: `Lưu Hóa Kỵ (${luuTuHoaConfig.ky})`
    }
  };

  // Cung Tiểu Hạn & Cung Thái Tuế trên lá số
  const thaiTuePalace = palaces.find(p => p.branch === CHI[luuThaiTueIdx])?.name || 'Mệnh';
  const tieuHanPalace = palaces.find(p => p.branch === CHI[luuLocTonIdx])?.name || 'Quan Lộc';

  // 6. Tính 12 Lưu Nguyệt trong năm Lưu Niên
  const startMonthOneIdx = (luuThaiTueIdx - (lunarMonth - 1) + hourIndex + 24) % 12;

  const monthlyTransits: LuuNguyetItem[] = [];

  const VERDICT_SAMPLES: LuuNguyetItem['verdict'][] = [
    'Đại Cát', 'Cát', 'Bình Hòa', 'Cẩn Trọng', 'Tiểu Hung', 'Cát',
    'Bình Hòa', 'Đại Cát', 'Cẩn Trọng', 'Cát', 'Bình Hòa', 'Đại Cát'
  ];

  for (let m = 1; m <= 12; m++) {
    const monthBranchIdx = (startMonthOneIdx + (m - 1)) % 12;
    const branchName = CHI[monthBranchIdx];
    const targetPalace = palaces.find(p => p.branch === branchName);
    const palaceName = targetPalace?.name || 'Vận Hạn';

    // Xác định sao lưu động chiếu vào tháng này
    const activeStars: string[] = [];
    if (monthBranchIdx === luuThaiTueIdx) activeStars.push('Lưu Thái Tuế');
    if (monthBranchIdx === luuLocTonIdx) activeStars.push('Lưu Lộc Tồn');
    if (monthBranchIdx === luuKinhDuongIdx) activeStars.push('Lưu Kình Dương');
    if (monthBranchIdx === luuDaLaIdx) activeStars.push('Lưu Đà La');
    if (monthBranchIdx === luuTangMonIdx) activeStars.push('Lưu Tang Môn');
    if (monthBranchIdx === luuBachHoIdx) activeStars.push('Lưu Bạch Hổ');
    if (monthBranchIdx === luuThienKhocIdx) activeStars.push('Lưu Thiên Khốc');
    if (monthBranchIdx === luuThienHuIdx) activeStars.push('Lưu Thiên Hư');

    // Kiểm tra Lưu Tứ Hóa
    targetPalace?.majorStars.forEach(s => {
      if (s.name === luuTuHoaConfig.loc) activeStars.push('Lưu Hóa Lộc');
      if (s.name === luuTuHoaConfig.quyen) activeStars.push('Lưu Hóa Quyền');
      if (s.name === luuTuHoaConfig.khoa) activeStars.push('Lưu Hóa Khoa');
      if (s.name === luuTuHoaConfig.ky) activeStars.push('Lưu Hóa Kỵ');
    });

    let verdict: LuuNguyetItem['verdict'] = VERDICT_SAMPLES[(m + tCanIdx) % 12];
    if (activeStars.includes('Lưu Hóa Lộc') || activeStars.includes('Lưu Lộc Tồn')) {
      verdict = 'Đại Cát';
    } else if (activeStars.includes('Lưu Hóa Kỵ') || activeStars.includes('Lưu Kình Dương')) {
      verdict = 'Cẩn Trọng';
    }

    // Luận giải chi tiết từng tháng
    const keyEventMap: Record<number, string> = {
      1: 'Khởi đầu chu kỳ niên vận mới, sinh khí hội tụ, thuận lợi cho việc du xuân, thiết lập mục tiêu năm.',
      2: 'Cơ hội tài lộc và đàm phán mở ra, có quý nhân tương trợ trong công việc, gia đạo êm ấm.',
      3: 'Thời điểm bận rộn nhiều dự định, cẩn trọng giấy tờ pháp lý và giữ gìn sức khỏe đường hô hấp.',
      4: 'Tiền bạc lưu chuyển dồi dào, thích hợp mở rộng quy mô hoặc triển khai các kế hoạch đã chuẩn bị.',
      5: 'Đề phòng thị phi khẩu thiệt nhỏ, nên giữ thái độ hòa nhã, dĩ hòa vi quý nơi công sở.',
      6: 'Vận trình hanh thông, đón nhận tin vui thi cử hoặc thăng tiến nghề nghiệp, gia đình hòa hợp.',
      7: 'Tiết Vu Lan báo hiếu, nên hướng về tiên tổ, làm việc thiện tích phước, hạn chế đầu tư mạo hiểm.',
      8: 'Giai đoạn thu hoạch thành quả trung vận, tài vận hanh thông, các mối quan hệ xã giao tốt đẹp.',
      9: 'Tránh vội vã quyết định việc lớn khi chưa xem xét kỹ lưỡng, giữ gìn tài sản cá nhân cẩn mật.',
      10: 'Vượng khí quay trở lại, công danh sự nghiệp khởi sắc rõ nét, có lộc ăn uống và bạn bè hội tụ.',
      11: 'Cẩn trọng đi lại ban đêm, chú ý điều hòa huyết áp và chế độ nghỉ ngơi thanh đạm.',
      12: 'Tháng Chạp tất niên viên mãn, tổng kết tài chính thắng lợi, đón chào năm mới an khang thịnh vượng.'
    };

    monthlyTransits.push({
      month: m,
      lunarMonthName: LUNAR_MONTH_NAMES[m - 1],
      palaceName,
      palaceBranch: branchName,
      verdict,
      summary: `Tháng ${m} âm lịch vận hạn nhập cung ${palaceName} (${branchName}). ${keyEventMap[m]}`,
      keyEvents: keyEventMap[m],
      careerFinance: activeStars.includes('Lưu Hóa Lộc') 
        ? 'Tài vận đắc lộc, nguồn thu chính và phụ đều tăng trưởng, có cơ hội đầu tư sinh lời.'
        : 'Tài chính ổn định theo kế hoạch, nên duy trì quỹ dự phòng an toàn, tránh vay mượn lớn.',
      healthFamily: activeStars.includes('Lưu Tang Môn') || activeStars.includes('Lưu Bạch Hổ')
        ? 'Chú ý thăm hỏi sức khỏe người cao tuổi trong gia đình, ăn uống điều độ tránh áp lực tinh thần.'
        : 'Gia đạo an vui, tinh thần phấn chấn, thể chất dẻo dai tràn đầy sinh lực.',
      remedyAction: 'Tích cực hành thiện, phóng sinh tu đức, giữ tâm thái bình thản trước mọi biến thiên.',
      activeTransitStars: activeStars
    });
  }

  return {
    transitYear,
    transitCanChi: `${transitCan} ${transitChi}`,
    transitNapAm,
    tieuHanPalace,
    thaiTuePalace,
    starsGroup,
    yearOverview: `Năm ${transitYear} (${transitCan} ${transitChi} – Nạp âm ${transitNapAm}): Sao Lưu Thái Tuế kích hoạt tại cung ${thaiTuePalace} (${starsGroup.luuThaiTueBranch}), Lưu Lộc Tồn tại ${starsGroup.luuLocTonBranch}. Lưu Hóa Lộc phù trợ ${starsGroup.luuTuHoa.hoaLocStar}, Lưu Hóa Kỵ ngụ tại ${starsGroup.luuTuHoa.hoaKyStar}. Đây là năm có nhiều chuyển biến quan trọng đòi hỏi thân chủ nắm bắt cơ hội và cẩn trọng trong từng bước đi.`,
    monthlyTransits
  };
}

export function generateTuViChart(
  fullName: string,
  gender: Gender,
  calendarType: CalendarType,
  year: number,
  month: number,
  day: number,
  birthHour: string,
  school: TuViSchool = TuViSchool.NAM_PHAI,
  transitYear: number = 2025
): TuViChartData {
  let lunar = { day, month, year, isLeap: false };
  if (calendarType === CalendarType.SOLAR) {
    lunar = convertSolarToApproxLunar(year, month, day);
  }

  const canIndex = (lunar.year + 6) % 10;
  const chiIndex = (lunar.year + 8) % 12;
  const yearCan = CAN[canIndex];
  const yearChi = CHI[chiIndex];
  const napAm = getNapAm(lunar.year);

  // 1. Tính Cung Mệnh và Cung Thân
  const hourIndex = CHI.findIndex(c => birthHour.includes(c)) >= 0 ? CHI.findIndex(c => birthHour.includes(c)) : 0;
  const menhBranchIndex = (2 + (lunar.month - 1) - hourIndex + 24) % 12;
  const thanBranchIndex = (2 + (lunar.month - 1) + hourIndex) % 12;

  // 2. Định Cục
  const cuc = determineCuc(yearCan, menhBranchIndex);

  // 3. Khởi sao Tử Vi & Thiên Phủ
  const tuViBranchIndex = findTuViPalaceIndex(cuc.number, lunar.day);
  const thienPhuBranchIndex = (16 - tuViBranchIndex + 24) % 12;

  // 4. Ma trận an 14 Chính Tinh:
  const majorStarMap: Record<number, StarItem[]> = {};
  for (let i = 0; i < 12; i++) majorStarMap[i] = [];

  const addMajorStar = (starName: string, branchIdx: number, element: StarItem['element'], auspicious: boolean) => {
    const brightness = STAR_BRIGHTNESS[starName]?.[branchIdx] || 'Đắc';
    majorStarMap[branchIdx].push({
      name: starName,
      brightness,
      element,
      auspicious,
      category: 'Chính Tinh'
    });
  };

  addMajorStar('Tử Vi', tuViBranchIndex, 'Thổ', true);
  addMajorStar('Thiên Cơ', (tuViBranchIndex - 1 + 12) % 12, 'Mộc', true);
  addMajorStar('Thái Dương', (tuViBranchIndex - 3 + 12) % 12, 'Hỏa', true);
  addMajorStar('Vũ Khúc', (tuViBranchIndex - 4 + 12) % 12, 'Kim', true);
  addMajorStar('Thiên Đồng', (tuViBranchIndex - 5 + 12) % 12, 'Thủy', true);
  addMajorStar('Liêm Trinh', (tuViBranchIndex - 8 + 12) % 12, 'Hỏa', true);

  addMajorStar('Thiên Phủ', thienPhuBranchIndex, 'Thổ', true);
  addMajorStar('Thái Âm', (thienPhuBranchIndex + 1) % 12, 'Thủy', true);
  addMajorStar('Tham Lang', (thienPhuBranchIndex + 2) % 12, 'Thủy', true);
  addMajorStar('Cự Môn', (thienPhuBranchIndex + 3) % 12, 'Thủy', false);
  addMajorStar('Thiên Tướng', (thienPhuBranchIndex + 4) % 12, 'Thủy', true);
  addMajorStar('Thiên Lương', (thienPhuBranchIndex + 5) % 12, 'Mộc', true);
  addMajorStar('Thất Sát', (thienPhuBranchIndex + 6) % 12, 'Kim', false);
  addMajorStar('Phá Quân', (thienPhuBranchIndex + 10) % 12, 'Thủy', false);

  // 5. Tứ Hóa Năm Sinh
  const tuHoa = TU_HOA_TABLE[yearCan] || TU_HOA_TABLE['Giáp'];

  // 6. Tuần & Triệt
  const { tuanBranches, trietBranches } = findTuanTriet(yearCan, chiIndex);

  // 7. Vòng Lộc Tồn & Bác Sĩ
  const locTonBranchIndex = LOC_TON_POSITIONS[yearCan] ?? 2;
  const isYang = (canIndex % 2 === 0);
  const isMale = (gender === Gender.MALE);
  const isForward = (isYang && isMale) || (!isYang && !isMale);
  const directionMultiplier = isForward ? 1 : -1;

  // 8. Vòng Thái Tuế
  const thaiTueStart = chiIndex;

  // 9. Tạo 12 cung hoàn chỉnh
  const palaces: PalaceData[] = [];
  const startCanIndex = 2;

  for (let i = 0; i < 12; i++) {
    const palaceBranchIndex = (menhBranchIndex + (isForward ? i : -i) + 12) % 12;
    const branchName = CHI[palaceBranchIndex];
    const palaceName = PALACE_NAMES[i];
    const isBodyPalace = (palaceBranchIndex === thanBranchIndex);

    const transformations: string[] = [];
    const palaceMajors = majorStarMap[palaceBranchIndex] || [];
    palaceMajors.forEach(ms => {
      if (ms.name === tuHoa.loc) transformations.push('Hóa Lộc');
      if (ms.name === tuHoa.quyen) transformations.push('Hóa Quyền');
      if (ms.name === tuHoa.khoa) transformations.push('Hóa Khoa');
      if (ms.name === tuHoa.ky) transformations.push('Hóa Kỵ');
    });

    const thaiTueOffset = (palaceBranchIndex - thaiTueStart + 12) % 12;
    const thaiTueStarName = THAI_TUE_CYCLE_NAMES[thaiTueOffset];

    const locTonOffset = (palaceBranchIndex - locTonBranchIndex + 12) * directionMultiplier;
    const normalizedLocTon = ((locTonOffset % 12) + 12) % 12;
    const locTonStarName = LOC_TON_CYCLE_NAMES[normalizedLocTon];

    const hasTuan = tuanBranches.includes(palaceBranchIndex);
    const hasTriet = trietBranches.includes(palaceBranchIndex);

    const startAge = cuc.number + i * 10;
    const endAge = startAge + 9;

    const minorStars: StarItem[] = [];
    if (i === 4 || i === 8) {
      minorStars.push({ name: 'Tả Phù', element: 'Thổ', auspicious: true, category: 'Lục Cát Tinh' });
      minorStars.push({ name: 'Hữu Bật', element: 'Thổ', auspicious: true, category: 'Lục Cát Tinh' });
    }
    if (i === 0) {
      minorStars.push({ name: 'Văn Xương', element: 'Kim', auspicious: true, category: 'Lục Cát Tinh' });
      minorStars.push({ name: 'Thiên Khôi', element: 'Hỏa', auspicious: true, category: 'Lục Cát Tinh' });
    }
    if (i === 2 || i === 6) {
      minorStars.push({ name: 'Long Trì', element: 'Thủy', auspicious: true, category: 'Phụ Tinh' });
      minorStars.push({ name: 'Phượng Các', element: 'Thổ', auspicious: true, category: 'Phụ Tinh' });
    }

    palaces.push({
      id: i,
      name: palaceName,
      branch: branchName,
      stem: CAN[(startCanIndex + palaceBranchIndex) % 10],
      majorStars: palaceMajors,
      minorStars,
      thaiTueCycleStar: thaiTueStarName,
      locTonCycleStar: locTonStarName,
      trangSinhCycleStar: i === 0 ? 'Tràng Sinh' : i === 4 ? 'Đế Vượng' : 'Mộ',
      transformations,
      tuanKhong: hasTuan,
      trietKhong: hasTriet,
      triad: `${PALACE_NAMES[(i + 4) % 12]}, ${PALACE_NAMES[(i + 8) % 12]}`,
      opposite: PALACE_NAMES[(i + 6) % 12],
      greatCycle: `${startAge} - ${endAge}`,
      minorCycle: `${CHI[(palaceBranchIndex + 3) % 12]}`,
      isBodyPalace,
      feiXingNote: school === TuViSchool.BAC_PHAI ? `Cung ${palaceName} phi hóa khí ${transformations.join(', ') || 'Nội khí thuần hòa'}` : undefined
    });
  }

  // 10. Tính toán Lưu Niên & 12 Lưu Nguyệt cho năm khảo sát (Mặc định 2025 Ất Tỵ)
  const annualTransit = calculateAnnualTransit(
    palaces,
    lunar.year,
    lunar.month,
    hourIndex,
    transitYear
  );

  // Đính kèm các sao Lưu Động vào 12 cung tương ứng
  palaces.forEach(p => {
    const transitStars: StarItem[] = [];
    if (p.branch === annualTransit.starsGroup.luuThaiTueBranch) {
      transitStars.push({ name: 'L.Thái Tuế', element: 'Hỏa', auspicious: true, category: 'Sao Lưu' });
    }
    if (p.branch === annualTransit.starsGroup.luuLocTonBranch) {
      transitStars.push({ name: 'L.Lộc Tồn', element: 'Thổ', auspicious: true, category: 'Sao Lưu' });
    }
    if (p.branch === annualTransit.starsGroup.luuKinhDuongBranch) {
      transitStars.push({ name: 'L.Kình Dương', element: 'Kim', auspicious: false, category: 'Sao Lưu' });
    }
    if (p.branch === annualTransit.starsGroup.luuDaLaBranch) {
      transitStars.push({ name: 'L.Đà La', element: 'Kim', auspicious: false, category: 'Sao Lưu' });
    }
    if (p.branch === annualTransit.starsGroup.luuTangMonBranch) {
      transitStars.push({ name: 'L.Tang Môn', element: 'Mộc', auspicious: false, category: 'Sao Lưu' });
    }
    if (p.branch === annualTransit.starsGroup.luuBachHoBranch) {
      transitStars.push({ name: 'L.Bạch Hổ', element: 'Kim', auspicious: false, category: 'Sao Lưu' });
    }
    if (p.branch === annualTransit.starsGroup.luuThienKhocBranch) {
      transitStars.push({ name: 'L.Thiên Khốc', element: 'Thủy', auspicious: false, category: 'Sao Lưu' });
    }
    if (p.branch === annualTransit.starsGroup.luuThienHuBranch) {
      transitStars.push({ name: 'L.Thiên Hư', element: 'Thủy', auspicious: false, category: 'Sao Lưu' });
    }

    // Tứ Hóa Lưu
    p.majorStars.forEach(ms => {
      if (annualTransit.starsGroup.luuTuHoa.hoaLocStar.includes(ms.name)) {
        transitStars.push({ name: 'L.Hóa Lộc', element: 'Mộc', auspicious: true, category: 'Sao Lưu' });
      }
      if (annualTransit.starsGroup.luuTuHoa.hoaQuyenStar.includes(ms.name)) {
        transitStars.push({ name: 'L.Hóa Quyền', element: 'Mộc', auspicious: true, category: 'Sao Lưu' });
      }
      if (annualTransit.starsGroup.luuTuHoa.hoaKhoaStar.includes(ms.name)) {
        transitStars.push({ name: 'L.Hóa Khoa', element: 'Thủy', auspicious: true, category: 'Sao Lưu' });
      }
      if (annualTransit.starsGroup.luuTuHoa.hoaKyStar.includes(ms.name)) {
        transitStars.push({ name: 'L.Hóa Kỵ', element: 'Thủy', auspicious: false, category: 'Sao Lưu' });
      }
    });

    p.transitStars = transitStars;
  });

  // 11. Nhận diện các CÁCH CỤC cổ truyền
  const identifiedCombinations: StarCombination[] = [];
  const menhPalace = palaces.find(p => p.name === 'Mệnh') || palaces[0];
  const menhMajorNames = menhPalace.majorStars.map(s => s.name);

  if (['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'].some(s => menhMajorNames.includes(s))) {
    identifiedCombinations.push({
      name: 'Tử Phủ Vũ Tướng Cách',
      classification: 'Thượng Cách',
      starsInvolved: ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'],
      description: 'Chủ về tài năng quản trị kiệt xuất, phong thái đĩnh đạc khoan hòa, văn võ song toàn, hậu vận phú quý vững bền.',
      auspiciousMeaning: 'Đại cát tường, thích hợp giữ trọng trách lãnh đạo, điều hành đại nghiệp.',
      historicalReference: 'Tử Vi Đẩu Số Toàn Thư – Hi Di Trần Đoàn'
    });
  }

  if (['Thất Sát', 'Phá Quân', 'Tham Lang'].some(s => menhMajorNames.includes(s))) {
    identifiedCombinations.push({
      name: 'Sát Phá Tham Cách (Trúc La Tam Hạn)',
      classification: 'Biến Cách',
      starsInvolved: ['Thất Sát', 'Phá Quân', 'Tham Lang'],
      description: 'Chủ về khí phách can trường, quả cảm, dám tiên phong đột phá, cuộc đời nhiều bước ngoặt oanh liệt kiến tạo cơ đồ.',
      auspiciousMeaning: 'Đắc địa phát huy tối đa uy quyền trong quân đội, kinh doanh quy mô lớn, thương trường quốc tế.',
      historicalReference: 'Tử Vi Cương Mục – La Hồng Tiên'
    });
  }

  if (['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'].some(s => menhMajorNames.includes(s))) {
    identifiedCombinations.push({
      name: 'Cơ Nguyệt Đồng Lương Cách',
      classification: 'Thượng Cách',
      starsInvolved: ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'],
      description: 'Cách cục của bậc quân tử thanh bạch, mưu lược sâu sắc, trọng văn hóa giáo dục, công danh hanh thông ổn định.',
      auspiciousMeaning: 'Thuận lợi về công chức, nghiên cứu khoa học, cố vấn chiến lược và hoạch định chính sách.',
      historicalReference: 'Tử Vi Đẩu Số Tiệp Yếu'
    });
  }

  if (menhMajorNames.includes('Thái Dương') && menhMajorNames.includes('Cự Môn')) {
    identifiedCombinations.push({
      name: 'Cự Nhật Đồng Cung Cách (Thân Cung / Dần Cung)',
      classification: 'Thượng Cách',
      starsInvolved: ['Thái Dương', 'Cự Môn'],
      description: 'Thái Dương xua tan ám khí của Cự Môn, chủ về tài hùng biện, ngoại giao quốc tế và danh tiếng vang dội.',
      auspiciousMeaning: 'Danh giá vang xa, được ngưỡng vọng và gặt hái thành tựu vượt biên giới.',
      historicalReference: 'Đẩu Số Cốt Tủy Phú'
    });
  }

  if (menhPalace.majorStars.length === 0) {
    identifiedCombinations.push({
      name: 'Mệnh Vô Chính Diệu Cách',
      classification: 'Trung Cách',
      starsInvolved: ['Vô Chính Diệu', 'Mượn Sao Xung Chiếu'],
      description: 'Cung Mệnh không có chính tinh tọa thủ, ví như tấm gương trong suốt phản chiếu môi trường sống. Cần mượn lực cung Thiên Di và các phụ tinh đắc cách.',
      auspiciousMeaning: 'Linh hoạt, mẫn tuệ, thích ứng tuyệt hảo với thời cuộc đổi thay.',
      historicalReference: 'Tử Vi Đẩu Số Tiệp Yếu'
    });
  }

  const yinYangText = `${isYang ? 'Dương' : 'Âm'} ${isMale ? 'Nam' : 'Nữ'}`;
  const bodyPalace = palaces.find(p => p.isBodyPalace) || palaces[0];

  return {
    id: `TV-${lunar.year}${lunar.month}${lunar.day}-${Date.now().toString().slice(-4)}`,
    fullName: fullName || 'Thân Chủ',
    gender,
    school,
    ruleVersion: 'TV-ALGO-2025.2 (Hi Di Trần Đoàn Toàn Thư & Bắc Phái Khí Tượng)',
    birthDateSolar: `${day}/${month}/${year}`,
    birthDateLunar: `${lunar.day}/${lunar.month}/${lunar.year} (${yearCan} ${yearChi})`,
    birthHour,
    element: napAm,
    ruler: cuc.name,
    destinyMaster: chiIndex % 2 === 0 ? 'Tham Lang' : 'Vũ Khúc',
    bodyMaster: canIndex % 2 === 0 ? 'Văn Xương' : 'Linh Tinh',
    bodyPalaceName: bodyPalace.name,
    yinYang: yinYangText,
    direction: isForward ? 'Thuận' : 'Nghịch',
    palaces,
    identifiedCombinations,
    annualTransit,
    createdAt: new Date().toLocaleDateString('vi-VN'),
    qaHistory: []
  };
}
