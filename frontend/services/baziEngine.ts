import { Gender, CalendarType, BaziChartData, PillarData, ElementBalance } from '../types';
import { CAN, CHI, getNapAm, convertSolarToApproxLunar } from './lunarCalendar';

// Bảng Ngũ hành của Can
const CAN_ELEMENT_MAP: Record<string, { element: string; polarity: 'Dương' | 'Âm'; nature: string }> = {
  'Giáp': { element: 'Mộc', polarity: 'Dương', nature: 'Đại thụ tùng bách, kiên cường bất khuất' },
  'Ất': { element: 'Mộc', polarity: 'Âm', nature: 'Dây leo hoa thảo, uyển chuyển nhu thuận' },
  'Bính': { element: 'Hỏa', polarity: 'Dương', nature: 'Thái dương rực rỡ, quang minh chính đại' },
  'Đinh': { element: 'Hỏa', polarity: 'Âm', nature: 'Ánh đèn ngọn nến, ấm áp tinh tế' },
  'Mậu': { element: 'Thổ', polarity: 'Dương', nature: 'Đất thành trì núi non, đôn hậu vững chãi' },
  'Kỷ': { element: 'Thổ', polarity: 'Âm', nature: 'Đất phù sa điền viên, bao dung nhu hòa' },
  'Canh': { element: 'Kim', polarity: 'Dương', nature: 'Thép gươm đao rìu búa, cương trực quyết đoán' },
  'Tân': { element: 'Kim', polarity: 'Âm', nature: 'Vàng bạc ngọc châu, thanh tú nhuệ khí' },
  'Nhâm': { element: 'Thủy', polarity: 'Dương', nature: 'Sông lớn biển rộng, trí tuệ hào sảng' },
  'Quý': { element: 'Thủy', polarity: 'Âm', nature: 'Mưa móc sương mai, trầm tĩnh mẫn cảm' }
};

// Bảng Tàng Can trong 12 Địa Chi
const CHI_HIDDEN_CANS: Record<string, string[]> = {
  'Tý': ['Quý'],
  'Sửu': ['Kỷ', 'Quý', 'Tân'],
  'Dần': ['Giáp', 'Bính', 'Mậu'],
  'Mão': ['Ất'],
  'Thìn': ['Mậu', 'Ất', 'Quý'],
  'Tỵ': ['Bính', 'Mậu', 'Canh'],
  'Ngọ': ['Đinh', 'Kỷ'],
  'Mùi': ['Kỷ', 'Đinh', 'Ất'],
  'Thân': ['Canh', 'Nhâm', 'Mậu'],
  'Dậu': ['Tân'],
  'Tuất': ['Mậu', 'Tân', 'Đinh'],
  'Hợi': ['Nhâm', 'Giáp']
};

// Bảng 12 Trường Sinh
const TRANG_SINH_CYCLES = [
  'Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan',
  'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'
];

// Quan hệ sinh khắc ngũ hành
const ELEMENT_RELATION: Record<string, { generates: string; isGeneratedBy: string; overcomes: string; isOvercomeBy: string }> = {
  'Mộc': { generates: 'Hỏa', isGeneratedBy: 'Thủy', overcomes: 'Thổ', isOvercomeBy: 'Kim' },
  'Hỏa': { generates: 'Thổ', isGeneratedBy: 'Mộc', overcomes: 'Kim', isOvercomeBy: 'Thủy' },
  'Thổ': { generates: 'Kim', isGeneratedBy: 'Hỏa', overcomes: 'Thủy', isOvercomeBy: 'Mộc' },
  'Kim': { generates: 'Thủy', isGeneratedBy: 'Thổ', overcomes: 'Mộc', isOvercomeBy: 'Hỏa' },
  'Thủy': { generates: 'Mộc', isGeneratedBy: 'Kim', overcomes: 'Hỏa', isOvercomeBy: 'Thổ' }
};

// Tính Thập Thần từ Nhật Chủ đối với Can mục tiêu
export function getTenGod(dayMasterCan: string, targetCan: string): string {
  const dm = CAN_ELEMENT_MAP[dayMasterCan];
  const tg = CAN_ELEMENT_MAP[targetCan];

  if (!dm || !tg) return 'Tỷ Kiên';

  const samePolarity = dm.polarity === tg.polarity;

  if (dm.element === tg.element) {
    return samePolarity ? 'Tỷ Kiên' : 'Kiếp Tài';
  }

  // Nhật chủ sinh ra mục tiêu (Sinh xuất)
  if (ELEMENT_RELATION[dm.element].generates === tg.element) {
    return samePolarity ? 'Thực Thần' : 'Thương Quan';
  }

  // Nhật chủ khắc mục tiêu (Khắc xuất)
  if (ELEMENT_RELATION[dm.element].overcomes === tg.element) {
    return samePolarity ? 'Thiên Tài' : 'Chính Tài';
  }

  // Mục tiêu khắc Nhật chủ (Khắc nhập)
  if (ELEMENT_RELATION[tg.element].overcomes === dm.element) {
    return samePolarity ? 'Thất Sát' : 'Chính Quan';
  }

  // Mục tiêu sinh Nhật chủ (Sinh nhập)
  if (ELEMENT_RELATION[tg.element].generates === dm.element) {
    return samePolarity ? 'Thiên Ấn' : 'Chính Ấn';
  }

  return 'Tỷ Kiên';
}

// Tính Julian Day Number chính xác cho ngày Dương Lịch
function getJulianDayNumber(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

// Tính Trụ Năm
function getYearPillar(year: number): { can: string; chi: string } {
  const canIndex = (year + 6) % 10;
  const chiIndex = (year + 8) % 12;
  return { can: CAN[canIndex], chi: CHI[chiIndex] };
}

// Ngũ Hổ Độn: Tìm Can của tháng Giêng theo Can của Năm
function getMonthPillar(yearCan: string, lunarMonth: number): { can: string; chi: string } {
  // Can tháng Giêng (Dần) khởi:
  // Giáp Kỷ -> Bính Dần (index 2)
  // Ất Canh -> Mậu Dần (index 4)
  // Bính Tân -> Canh Dần (index 6)
  // Đinh Nhâm -> Nhâm Dần (index 8)
  // Mậu Quý -> Giáp Dần (index 0)
  const baseMap: Record<string, number> = {
    'Giáp': 2, 'Kỷ': 2,
    'Ất': 4, 'Canh': 4,
    'Bính': 6, 'Tân': 6,
    'Đinh': 8, 'Nhâm': 8,
    'Mậu': 0, 'Quý': 0
  };
  const startCanIndex = baseMap[yearCan] ?? 2;
  const monthOffset = (lunarMonth - 1);
  const monthCan = CAN[(startCanIndex + monthOffset) % 10];
  // Địa chi tháng: Tháng 1 là Dần (index 2)
  const monthChi = CHI[(2 + monthOffset) % 12];
  return { can: monthCan, chi: monthChi };
}

// Tính Can Chi của Ngày qua công thức thiên văn JDN
function getDayPillar(solarYear: number, solarMonth: number, solarDay: number): { can: string; chi: string } {
  const jdn = Math.floor(getJulianDayNumber(solarYear, solarMonth, solarDay) + 0.5);
  const canIndex = (jdn + 9) % 10;
  const chiIndex = (jdn + 1) % 12;
  return { can: CAN[canIndex], chi: CHI[chiIndex] };
}

// Ngũ Thử Độn: Tìm Can của giờ theo Can của Ngày
function getHourPillar(dayCan: string, hourChiStr: string): { can: string; chi: string } {
  const hourChiIndex = CHI.findIndex(c => hourChiStr.includes(c)) >= 0 ? CHI.findIndex(c => hourChiStr.includes(c)) : 0;
  const baseMap: Record<string, number> = {
    'Giáp': 0, 'Kỷ': 0, // Giáp Kỷ hoàn gia Giáp (Giáp Tý)
    'Ất': 2, 'Canh': 2, // Ất Canh Bính tác sơ (Bính Tý)
    'Bính': 4, 'Tân': 4, // Bính Tân tòng Mậu khởi (Mậu Tý)
    'Đinh': 6, 'Nhâm': 6, // Đinh Nhâm Canh Tý cư (Canh Tý)
    'Mậu': 8, 'Quý': 8  // Mậu Quý hà phương phát, Nhâm Tý thị chân đồ (Nhâm Tý)
  };
  const startCanIndex = baseMap[dayCan] ?? 0;
  const hourCan = CAN[(startCanIndex + hourChiIndex) % 10];
  return { can: hourCan, chi: CHI[hourChiIndex] };
}

export function generateBaziChart(
  fullName: string,
  gender: Gender,
  calendarType: CalendarType,
  year: number,
  month: number,
  day: number,
  birthHour: string
): BaziChartData {
  let solar = { year, month, day };
  let lunar = { year, month, day, isLeap: false };

  if (calendarType === CalendarType.SOLAR) {
    lunar = convertSolarToApproxLunar(year, month, day);
  } else {
    // Nếu nhập âm lịch, xấp xỉ ngày dương lệch +30 ngày để tính can chi ngày
    const approxSolar = new Date(year, month - 1, day + 30);
    solar = {
      year: approxSolar.getFullYear(),
      month: approxSolar.getMonth() + 1,
      day: approxSolar.getDate()
    };
  }

  // 1. Tính Trụ Năm, Tháng, Ngày, Giờ
  const yearP = getYearPillar(lunar.year);
  const monthP = getMonthPillar(yearP.can, lunar.month);
  const dayP = getDayPillar(solar.year, solar.month, solar.day);
  const hourP = getHourPillar(dayP.can, birthHour);

  const dayMasterCan = dayP.can;
  const dayMasterInfo = CAN_ELEMENT_MAP[dayMasterCan];

  // 2. Thống kê điểm số Ngũ hành từ 4 Can + Tàng Can của 4 Chi
  const elementScores: Record<string, number> = {
    'Kim': 0, 'Mộc': 0, 'Thủy': 0, 'Hỏa': 0, 'Thổ': 0
  };

  const tenGodsCount: Record<string, number> = {
    'Tỷ Kiên': 0, 'Kiếp Tài': 0, 'Thực Thần': 0, 'Thương Quan': 0,
    'Chính Tài': 0, 'Thiên Tài': 0, 'Chính Quan': 0, 'Thất Sát': 0,
    'Chính Ấn': 0, 'Thiên Ấn': 0
  };

  function addCanScore(can: string, weight: number) {
    const el = CAN_ELEMENT_MAP[can]?.element;
    if (el) elementScores[el] += weight;
    const god = getTenGod(dayMasterCan, can);
    tenGodsCount[god] = (tenGodsCount[god] || 0) + 1;
  }

  // Điểm Can lộ (trọng số 100)
  addCanScore(yearP.can, 100);
  addCanScore(monthP.can, 120); // Can tháng lệnh trợ vượng
  // Nhật chủ
  elementScores[dayMasterInfo.element] += 100;
  addCanScore(hourP.can, 100);

  // Điểm Tàng Can trong Địa Chi (Trụ tháng có trọng số nguyệt lệnh cao hơn)
  function processChi(chi: string, isMonth: boolean) {
    const hidden = CHI_HIDDEN_CANS[chi] || [];
    const mainWeight = isMonth ? 180 : 90;
    const subWeight = isMonth ? 60 : 30;

    hidden.forEach((c, idx) => {
      const weight = idx === 0 ? mainWeight : subWeight;
      const el = CAN_ELEMENT_MAP[c]?.element;
      if (el) elementScores[el] += weight;
    });
  }

  processChi(yearP.chi, false);
  processChi(monthP.chi, true);
  processChi(dayP.chi, false);
  processChi(hourP.chi, false);

  const totalScore = Object.values(elementScores).reduce((a, b) => a + b, 0) || 1;

  const elementColors: Record<string, string> = {
    'Kim': '#C6A56B',   // Vàng ánh kim
    'Mộc': '#2E7D32',   // Xanh mộc
    'Thủy': '#1565C0',  // Lam thủy
    'Hỏa': '#C62828',   // Hỏa trầm
    'Thổ': '#8D6E63'    // Nâu thổ
  };

  const elementBalances: ElementBalance[] = Object.entries(elementScores).map(([element, score]) => {
    const percentage = Math.round((score / totalScore) * 100);
    let status: ElementBalance['status'] = 'Cân bằng';
    if (percentage > 35) status = 'Vượng';
    else if (percentage > 25) status = 'Tướng';
    else if (percentage < 8) status = 'Khuyết';
    else if (percentage < 15) status = 'Hưu';

    return {
      element,
      score,
      percentage,
      status,
      color: elementColors[element] || '#7B2428'
    };
  });

  // 3. Đánh giá Thân Vượng / Thân Nhược
  // Phe tương sinh tương trợ: Cùng hành + Sinh nhập (Ấn tinh)
  const sameElementScore = elementScores[dayMasterInfo.element];
  const supportingElement = ELEMENT_RELATION[dayMasterInfo.element].isGeneratedBy;
  const supportingScore = elementScores[supportingElement];
  const selfAllianceScore = sameElementScore + supportingScore;
  const selfRatio = selfAllianceScore / totalScore;

  let strength: BaziChartData['dayMaster']['strength'] = 'Trung Hòa';
  if (selfRatio > 0.55) strength = 'Thân Vượng';
  else if (selfRatio > 0.70) strength = 'Thân Cực Vượng';
  else if (selfRatio < 0.35) strength = 'Thân Nhược';
  else if (selfRatio < 0.20) strength = 'Thân Cực Nhược';

  // 4. Xác định Dụng Thần / Hỷ Thần / Kỵ Thần
  let dungThan = '';
  let hyThan = '';
  let kyThan = '';
  let cuuThan = '';

  if (strength === 'Thân Vượng' || strength === 'Thân Cực Vượng') {
    // Thân vượng cần Tiết (Thực Thương), Khắc (Quan Sát) hoặc Tiêu hao (Tài Tinh)
    const exhaustElement = ELEMENT_RELATION[dayMasterInfo.element].generates;
    const wealthElement = ELEMENT_RELATION[dayMasterInfo.element].overcomes;
    const controlElement = ELEMENT_RELATION[dayMasterInfo.element].isOvercomeBy;

    dungThan = `${controlElement} (Quan Sát) hoặc ${exhaustElement} (Thực Thương)`;
    hyThan = `${wealthElement} (Tài Tinh)`;
    kyThan = `${supportingElement} (Ấn Tinh)`;
    cuuThan = `${dayMasterInfo.element} (Tỷ Kiếp)`;
  } else {
    // Thân nhược cần Sinh trợ: Ấn Tinh hoặc Tỷ Kiếp
    dungThan = `${supportingElement} (Chính Ấn / Thiên Ấn)`;
    hyThan = `${dayMasterInfo.element} (Tỷ Kiên / Kiếp Tài)`;
    kyThan = `${ELEMENT_RELATION[dayMasterInfo.element].isOvercomeBy} (Quan Sát gắt)`;
    cuuThan = `${ELEMENT_RELATION[dayMasterInfo.element].overcomes} (Tài Tinh vắt kiệt)`;
  }

  // 5. Tạo dữ liệu 4 trụ chi tiết
  const createPillar = (name: PillarData['name'], can: string, chi: string, isDayMaster: boolean = false): PillarData => {
    const hidden = CHI_HIDDEN_CANS[chi] || [];
    const hiddenCans = hidden.map(hc => ({
      can: hc,
      tenGod: getTenGod(dayMasterCan, hc)
    }));

    const canIndex = CAN.indexOf(can);
    const chiIndex = CHI.indexOf(chi);
    const yearCanIndex = (canIndex * 6 + chiIndex) % 60;
    const napAm = getNapAm(yearCanIndex);

    // Vị trí trường sinh theo chu kỳ
    const tsIndex = (canIndex * 2 + chiIndex) % 12;

    return {
      name,
      can,
      chi,
      napAm,
      hiddenCans,
      canTenGod: isDayMaster ? 'Nhật Chủ (Bản Thân)' : getTenGod(dayMasterCan, can),
      trangSinh: TRANG_SINH_CYCLES[tsIndex]
    };
  };

  const yearPillar = createPillar('Năm', yearP.can, yearP.chi);
  const monthPillar = createPillar('Tháng', monthP.can, monthP.chi);
  const dayPillar = createPillar('Ngày', dayP.can, dayP.chi, true);
  const hourPillar = createPillar('Giờ', hourP.can, hourP.chi);

  return {
    id: 'BT-' + Date.now(),
    fullName: fullName || 'Thân Chủ',
    gender,
    birthDateSolar: `${solar.day}/${solar.month}/${solar.year}`,
    birthDateLunar: `${lunar.day}/${lunar.month}/${lunar.year}`,
    birthHour,
    dayMaster: {
      can: dayMasterCan,
      element: dayMasterInfo.element,
      polarity: dayMasterInfo.polarity,
      nature: dayMasterInfo.nature,
      strength
    },
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar
    },
    usefulGods: {
      dungThan,
      hyThan,
      kyThan,
      cuuThan
    },
    elementBalances,
    tenGodsCount,
    createdAt: new Date().toLocaleDateString('vi-VN'),
    qaHistory: []
  };
}
