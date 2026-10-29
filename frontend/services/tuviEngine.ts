import { Gender, CalendarType, PalaceData, TuViChartData, StarItem, StarCombination, TuViSchool } from '../types';
import { CAN, CHI, getNapAm, convertSolarToApproxLunar } from './lunarCalendar';

export const PALACE_NAMES = [
  'Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch',
  'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách',
  'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'
];

// Định Vị Cục từ Can Năm và Chi Cung Mệnh (Bảng Ngũ Cục tiêu chuẩn Tử Vi Đẩu Số Toàn Thư)
export function determineCuc(yearCan: string, menhChiIndex: number): { name: string; number: number } {
  // Can Năm ghép cặp:
  // Giáp Kỷ (0), Ất Canh (1), Bính Tân (2), Đinh Nhâm (3), Mậu Quý (4)
  const canPair = Math.floor(CAN.indexOf(yearCan) / 2);
  // Chi Cung Mệnh nhóm 3:
  // [Tý, Sửu] = 0, [Dần, Mão] = 1, [Thìn, Tỵ] = 2, [Ngọ, Mùi] = 0, [Thân, Dậu] = 1, [Tuất, Hợi] = 2
  const chiGroup = Math.floor((menhChiIndex % 6) / 2);

  // Ma trận 5 Cục: [Kim: 4, Thủy: 2, Hỏa: 6, Thổ: 5, Mộc: 3]
  const CUC_MATRIX: { name: string; number: number }[][] = [
    // Giáp - Kỷ:
    [{ name: 'Thủy Nhị Cục', number: 2 }, { name: 'Hỏa Lục Cục', number: 6 }, { name: 'Mộc Tam Cục', number: 3 }],
    // Ất - Canh:
    [{ name: 'Hỏa Lục Cục', number: 6 }, { name: 'Thổ Ngũ Cục', number: 5 }, { name: 'Kim Tứ Cục', number: 4 }],
    // Bính - Tân:
    [{ name: 'Thổ Ngũ Cục', number: 5 }, { name: 'Mộc Tam Cục', number: 3 }, { name: 'Thủy Nhị Cục', number: 2 }],
    // Đinh - Nhâm:
    [{ name: 'Mộc Tam Cục', number: 3 }, { name: 'Kim Tứ Cục', number: 4 }, { name: 'Hỏa Lục Cục', number: 6 }],
    // Mậu - Quý:
    [{ name: 'Kim Tứ Cục', number: 4 }, { name: 'Thủy Nhị Cục', number: 2 }, { name: 'Thổ Ngũ Cục', number: 5 }]
  ];

  return CUC_MATRIX[canPair % 5][chiGroup % 3];
}

// Tìm vị trí cung khởi sao Tử Vi theo Cục và Ngày Sinh Âm Lịch (Quy tắc toán học chuẩn Hi Di Trần Đoàn)
export function findTuViPalaceIndex(cucNumber: number, lunarDay: number): number {
  let quotient = Math.floor(lunarDay / cucNumber);
  let remainder = lunarDay % cucNumber;

  if (remainder === 0) {
    // Nếu chia hết: Khởi từ Dần (index 2), đếm thuận (quotient - 1)
    return (2 + (quotient - 1)) % 12;
  } else {
    // Nếu dư: Lấy số Cục trừ số dư.
    let diff = cucNumber - remainder;
    let adjustedQuotient = quotient + 1;
    // Dư chẵn: cộng tiến; Dư lẻ: trừ lùi
    if (diff % 2 === 0) {
      return (2 + (adjustedQuotient - 1) + diff + 24) % 12;
    } else {
      return (2 + (adjustedQuotient - 1) - diff + 24) % 12;
    }
  }
}

// Bảng Miếu Hãm của 14 Chính Tinh trên 12 Cung Địa Chi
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

// Bảng An Tứ Hóa theo Thiên Can Năm
const TU_HOA_TABLE: Record<string, { loc: string; quyen: string; khoa: string; ky: string }> = {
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

// Bảng Khởi Vị Trí Vòng Lộc Tồn theo Can Năm
const LOC_TON_POSITIONS: Record<string, number> = {
  'Giáp': 2, // Dần
  'Ất': 3,   // Mão
  'Bính': 5, // Tỵ
  'Đinh': 6, // Ngọ
  'Mậu': 5, // Tỵ
  'Kỷ': 6,   // Ngọ
  'Canh': 8, // Thân
  'Tân': 9,  // Dậu
  'Nhâm': 11,// Hợi
  'Quý': 0   // Tý
};

const LOC_TON_CYCLE_NAMES = [
  'Bác Sỹ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao',
  'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần',
  'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ'
];

const THAI_TUE_CYCLE_NAMES = [
  'Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm',
  'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức',
  'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'
];

// Tuần Không & Triệt Không
export function findTuanTriet(yearCan: string, yearChiIndex: number): { tuanBranches: number[]; trietBranches: number[] } {
  const canIndex = CAN.indexOf(yearCan);
  // Tuần Không: Vòng hoa giáp 10 can 12 chi, 2 chi dư sau cùng là Tuần Không
  const offset = (yearChiIndex - canIndex + 12) % 12;
  const tuan1 = (offset + 10) % 12;
  const tuan2 = (offset + 11) % 12;

  // Triệt Không theo Can Năm
  const trietMap: Record<string, number[]> = {
    'Giáp': [8, 9], 'Kỷ': [8, 9],    // Thân Dậu
    'Ất': [6, 7], 'Canh': [6, 7],     // Ngọ Mùi
    'Bính': [4, 5], 'Tân': [4, 5],    // Thìn Tỵ
    'Đinh': [2, 3], 'Nhâm': [2, 3],   // Dần Mão
    'Mậu': [0, 1], 'Quý': [0, 1]      // Tý Sửu
  };

  return {
    tuanBranches: [tuan1, tuan2],
    trietBranches: trietMap[yearCan] || [8, 9]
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
  school: TuViSchool = TuViSchool.NAM_PHAI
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
  // Dần khởi tháng Giêng thuận đến tháng sinh, nghịch đến giờ sinh -> Mệnh
  // Dần khởi tháng Giêng thuận đến tháng sinh, thuận đến giờ sinh -> Thân
  const hourIndex = CHI.findIndex(c => birthHour.includes(c)) >= 0 ? CHI.findIndex(c => birthHour.includes(c)) : 0;
  const menhBranchIndex = (2 + (lunar.month - 1) - hourIndex + 24) % 12;
  const thanBranchIndex = (2 + (lunar.month - 1) + hourIndex) % 12;

  // 2. Định Cục (Thủy Nhị, Mộc Tam, Kim Tứ, Thổ Ngũ, Hỏa Lục)
  const cuc = determineCuc(yearCan, menhBranchIndex);

  // 3. Khởi sao Tử Vi & Thiên Phủ
  const tuViBranchIndex = findTuViPalaceIndex(cuc.number, lunar.day);
  // Thiên Phủ đối xứng với Tử Vi qua trục Dần - Thân (index 2 và 8: tổng index = 4 hoặc 16)
  const thienPhuBranchIndex = (16 - tuViBranchIndex + 24) % 12;

  // 4. Ma trận an 14 Chính Tinh:
  // Nhóm Tử Vi (Nghịch hành): Tử Vi, Thiên Cơ, (bỏ 1), Thái Dương, Vũ Khúc, Thiên Đồng, (bỏ 2), Liêm Trinh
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

  // Nhóm Thiên Phủ (Thuận hành): Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, (bỏ 3), Phá Quân
  addMajorStar('Thiên Phủ', thienPhuBranchIndex, 'Thổ', true);
  addMajorStar('Thái Âm', (thienPhuBranchIndex + 1) % 12, 'Thủy', true);
  addMajorStar('Tham Lang', (thienPhuBranchIndex + 2) % 12, 'Thủy', true);
  addMajorStar('Cự Môn', (thienPhuBranchIndex + 3) % 12, 'Thủy', false);
  addMajorStar('Thiên Tướng', (thienPhuBranchIndex + 4) % 12, 'Thủy', true);
  addMajorStar('Thiên Lương', (thienPhuBranchIndex + 5) % 12, 'Mộc', true);
  addMajorStar('Thất Sát', (thienPhuBranchIndex + 6) % 12, 'Kim', false);
  addMajorStar('Phá Quân', (thienPhuBranchIndex + 10) % 12, 'Thủy', false);

  // 5. Tứ Hóa Năm
  const tuHoa = TU_HOA_TABLE[yearCan] || TU_HOA_TABLE['Giáp'];

  // 6. Tuần & Triệt
  const { tuanBranches, trietBranches } = findTuanTriet(yearCan, chiIndex);

  // 7. Vòng Lộc Tồn & Bác Sĩ
  const locTonBranchIndex = LOC_TON_POSITIONS[yearCan] ?? 2;
  const isYang = (canIndex % 2 === 0);
  const isMale = (gender === Gender.MALE);
  // Chiều vòng: Dương Nam Âm Nữ thuận hành (+1), Âm Nam Dương Nữ nghịch hành (-1)
  const isForward = (isYang && isMale) || (!isYang && !isMale);
  const directionMultiplier = isForward ? 1 : -1;

  // 8. Vòng Thái Tuế (Khởi từ Chi của Năm Sinh, đếm thuận)
  // Chi của Năm Sinh là chiIndex
  const thaiTueStart = chiIndex;

  // 9. Đại Hạn: Khởi từ cung Mệnh số tuổi bằng Cục, thuận hoặc nghịch
  // 10. Tạo 12 cung hoàn chỉnh
  const palaces: PalaceData[] = [];
  const startCanIndex = 2; // Canh Dần base

  for (let i = 0; i < 12; i++) {
    // Thứ tự 12 Cung luôn xếp theo chiều kim đồng hồ từ Mệnh:
    // Mệnh -> Phụ Mẫu -> Phúc Đức -> Điền Trạch -> Quan Lộc -> Nô Bộc -> Thiên Di -> Tật Ách -> Tài Bạch -> Tử Tức -> Phu Thê -> Huynh Đệ
    // Vị trí địa chi của cung i:
    const palaceBranchIndex = (menhBranchIndex + (isForward ? i : -i) + 12) % 12;
    const branchName = CHI[palaceBranchIndex];
    const palaceName = PALACE_NAMES[i];

    // Kiểm tra Thân cư
    const isBodyPalace = (palaceBranchIndex === thanBranchIndex);

    // Tính Tứ Hóa có xuất hiện trong cung này không
    const transformations: string[] = [];
    const palaceMajors = majorStarMap[palaceBranchIndex] || [];
    palaceMajors.forEach(ms => {
      if (ms.name === tuHoa.loc) transformations.push('Hóa Lộc');
      if (ms.name === tuHoa.quyen) transformations.push('Hóa Quyền');
      if (ms.name === tuHoa.khoa) transformations.push('Hóa Khoa');
      if (ms.name === tuHoa.ky) transformations.push('Hóa Kỵ');
    });

    // Vòng Thái Tuế
    const thaiTueOffset = (palaceBranchIndex - thaiTueStart + 12) % 12;
    const thaiTueStarName = THAI_TUE_CYCLE_NAMES[thaiTueOffset];

    // Vòng Lộc Tồn
    const locTonOffset = (palaceBranchIndex - locTonBranchIndex + 12) * directionMultiplier;
    const normalizedLocTon = ((locTonOffset % 12) + 12) % 12;
    const locTonStarName = LOC_TON_CYCLE_NAMES[normalizedLocTon];

    // Tuần Triệt
    const hasTuan = tuanBranches.includes(palaceBranchIndex);
    const hasTriet = trietBranches.includes(palaceBranchIndex);

    // Đại hạn tuổi
    const startAge = cuc.number + i * 10;
    const endAge = startAge + 9;

    // Phụ tinh cổ truyền bổ sung (Tả Phụ, Hữu Bật, Văn Xương, Văn Khúc, Khôi, Việt...)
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

  // 11. Nhận diện các CÁCH CỤC cổ truyền kinh điển (Star Combinations)
  const identifiedCombinations: StarCombination[] = [];
  const menhPalace = palaces.find(p => p.name === 'Mệnh') || palaces[0];
  const menhMajorNames = menhPalace.majorStars.map(s => s.name);
  const quanMajorNames = palaces.find(p => p.name === 'Quan Lộc')?.majorStars.map(s => s.name) || [];
  const taiMajorNames = palaces.find(p => p.name === 'Tài Bạch')?.majorStars.map(s => s.name) || [];
  const allSanHeMajors = [...menhMajorNames, ...quanMajorNames, ...taiMajorNames];

  // Tử Phủ Vũ Tướng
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

  // Sát Phá Tham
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

  // Cơ Nguyệt Đồng Lương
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

  // Cự Nhật Đồng Cung / Triều Viên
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

  // Mệnh Vô Chính Diệu đắc Tam Không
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
    createdAt: new Date().toLocaleDateString('vi-VN'),
    qaHistory: []
  };
}
