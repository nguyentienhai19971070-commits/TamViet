import { Mountain24 } from '../types';

// Danh sách chuẩn 24 Sơn Hướng (Tam nguyên Cửu vận)
export const MOUNTAINS_24: Mountain24[] = [
  // Hướng Bắc (Khảm - 337.5° đến 22.5°)
  { name: 'Nhâm', degreeStart: 337.5, degreeEnd: 352.5, centerDegree: 345, directionGroup: 'Bắc', element: 'Thủy', polarity: 'Dương', batTrachAuspicious: 'Phục Vị' },
  { name: 'Tý', degreeStart: 352.5, degreeEnd: 7.5, centerDegree: 0, directionGroup: 'Bắc', element: 'Thủy', polarity: 'Dương', batTrachAuspicious: 'Phục Vị' },
  { name: 'Quý', degreeStart: 7.5, degreeEnd: 22.5, centerDegree: 15, directionGroup: 'Bắc', element: 'Thủy', polarity: 'Âm', batTrachAuspicious: 'Phục Vị' },

  // Hướng Đông Bắc (Cấn - 22.5° đến 67.5°)
  { name: 'Sửu', degreeStart: 22.5, degreeEnd: 37.5, centerDegree: 30, directionGroup: 'Đông Bắc', element: 'Thổ', polarity: 'Âm', batTrachAuspicious: 'Thiên Y' },
  { name: 'Cấn', degreeStart: 37.5, degreeEnd: 52.5, centerDegree: 45, directionGroup: 'Đông Bắc', element: 'Thổ', polarity: 'Dương', batTrachAuspicious: 'Thiên Y' },
  { name: 'Dần', degreeStart: 52.5, degreeEnd: 67.5, centerDegree: 60, directionGroup: 'Đông Bắc', element: 'Mộc', polarity: 'Dương', batTrachAuspicious: 'Thiên Y' },

  // Hướng Đông (Chấn - 67.5° đến 112.5°)
  { name: 'Giáp', degreeStart: 67.5, degreeEnd: 82.5, centerDegree: 75, directionGroup: 'Đông', element: 'Mộc', polarity: 'Dương', batTrachAuspicious: 'Họa Hại' },
  { name: 'Mão', degreeStart: 82.5, degreeEnd: 97.5, centerDegree: 90, directionGroup: 'Đông', element: 'Mộc', polarity: 'Âm', batTrachAuspicious: 'Họa Hại' },
  { name: 'Ất', degreeStart: 97.5, degreeEnd: 112.5, centerDegree: 105, directionGroup: 'Đông', element: 'Mộc', polarity: 'Âm', batTrachAuspicious: 'Họa Hại' },

  // Hướng Đông Nam (Tốn - 112.5° đến 157.5°)
  { name: 'Thìn', degreeStart: 112.5, degreeEnd: 127.5, centerDegree: 120, directionGroup: 'Đông Nam', element: 'Thổ', polarity: 'Dương', batTrachAuspicious: 'Tuyệt Mệnh' },
  { name: 'Tốn', degreeStart: 127.5, degreeEnd: 142.5, centerDegree: 135, directionGroup: 'Đông Nam', element: 'Mộc', polarity: 'Âm', batTrachAuspicious: 'Tuyệt Mệnh' },
  { name: 'Tỵ', degreeStart: 142.5, degreeEnd: 157.5, centerDegree: 150, directionGroup: 'Đông Nam', element: 'Hỏa', polarity: 'Âm', batTrachAuspicious: 'Tuyệt Mệnh' },

  // Hướng Nam (Ly - 157.5° đến 202.5°)
  { name: 'Bính', degreeStart: 157.5, degreeEnd: 172.5, centerDegree: 165, directionGroup: 'Nam', element: 'Hỏa', polarity: 'Dương', batTrachAuspicious: 'Diên Niên' },
  { name: 'Ngọ', degreeStart: 172.5, degreeEnd: 187.5, centerDegree: 180, directionGroup: 'Nam', element: 'Hỏa', polarity: 'Âm', batTrachAuspicious: 'Diên Niên' },
  { name: 'Đinh', degreeStart: 187.5, degreeEnd: 202.5, centerDegree: 195, directionGroup: 'Nam', element: 'Hỏa', polarity: 'Âm', batTrachAuspicious: 'Diên Niên' },

  // Hướng Tây Nam (Khôn - 202.5° đến 247.5°)
  { name: 'Mùi', degreeStart: 202.5, degreeEnd: 217.5, centerDegree: 210, directionGroup: 'Tây Nam', element: 'Thổ', polarity: 'Âm', batTrachAuspicious: 'Sinh Khí' },
  { name: 'Khôn', degreeStart: 217.5, degreeEnd: 232.5, centerDegree: 225, directionGroup: 'Tây Nam', element: 'Thổ', polarity: 'Âm', batTrachAuspicious: 'Sinh Khí' },
  { name: 'Thân', degreeStart: 232.5, degreeEnd: 247.5, centerDegree: 240, directionGroup: 'Tây Nam', element: 'Kim', polarity: 'Dương', batTrachAuspicious: 'Sinh Khí' },

  // Hướng Tây (Đoài - 247.5° đến 292.5°)
  { name: 'Canh', degreeStart: 247.5, degreeEnd: 262.5, centerDegree: 255, directionGroup: 'Tây', element: 'Kim', polarity: 'Dương', batTrachAuspicious: 'Lục Sát' },
  { name: 'Dậu', degreeStart: 262.5, degreeEnd: 277.5, centerDegree: 270, directionGroup: 'Tây', element: 'Kim', polarity: 'Âm', batTrachAuspicious: 'Lục Sát' },
  { name: 'Tân', degreeStart: 277.5, degreeEnd: 292.5, centerDegree: 285, directionGroup: 'Tây', element: 'Kim', polarity: 'Âm', batTrachAuspicious: 'Lục Sát' },

  // Hướng Tây Bắc (Càn - 292.5° đến 337.5°)
  { name: 'Tuất', degreeStart: 292.5, degreeEnd: 307.5, centerDegree: 300, directionGroup: 'Tây Bắc', element: 'Thổ', polarity: 'Dương', batTrachAuspicious: 'Ngũ Quỷ' },
  { name: 'Càn', degreeStart: 307.5, degreeEnd: 322.5, centerDegree: 315, directionGroup: 'Tây Bắc', element: 'Kim', polarity: 'Dương', batTrachAuspicious: 'Ngũ Quỷ' },
  { name: 'Hợi', degreeStart: 322.5, degreeEnd: 337.5, centerDegree: 330, directionGroup: 'Tây Bắc', element: 'Thủy', polarity: 'Âm', batTrachAuspicious: 'Ngũ Quỷ' }
];

export function getMountainByDegree(degree: number): Mountain24 {
  const normalized = (degree % 360 + 360) % 360;
  for (const m of MOUNTAINS_24) {
    if (m.degreeStart > m.degreeEnd) {
      // Bao quanh mốc 0 độ (vd: Tý 352.5° - 7.5°)
      if (normalized >= m.degreeStart || normalized < m.degreeEnd) {
        return m;
      }
    } else if (normalized >= m.degreeStart && normalized < m.degreeEnd) {
      return m;
    }
  }
  return MOUNTAINS_24[1]; // Tý mặc định
}

// Tính Cung Phi Bát Trạch theo năm sinh & giới tính
export function calculateCungPhi(birthYear: number, gender: 'NAM' | 'NU'): {
  cungName: string;
  quaiGroup: 'Đông Tứ Trạch' | 'Tây Tứ Trạch';
  auspiciousDirections: { direction: string; meaning: string; star: string }[];
  inauspiciousDirections: { direction: string; meaning: string; star: string }[];
} {
  // Rút gọn tổng chữ số năm sinh
  const sumDigits = birthYear.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
  let remainder = sumDigits % 9;
  if (remainder === 0) remainder = 9;

  let quaNumber: number;
  if (gender === 'NAM') {
    quaNumber = 11 - remainder;
    if (quaNumber > 9) quaNumber -= 9;
    if (quaNumber === 5) quaNumber = 2; // Nam Khôn
  } else {
    quaNumber = 4 + remainder;
    if (quaNumber > 9) quaNumber -= 9;
    if (quaNumber === 5) quaNumber = 8; // Nữ Cấn
  }

  const cungMap: Record<number, { name: string; group: 'Đông Tứ Trạch' | 'Tây Tứ Trạch' }> = {
    1: { name: 'Khảm (Thủy)', group: 'Đông Tứ Trạch' },
    2: { name: 'Khôn (Thổ)', group: 'Tây Tứ Trạch' },
    3: { name: 'Chấn (Mộc)', group: 'Đông Tứ Trạch' },
    4: { name: 'Tốn (Mộc)', group: 'Đông Tứ Trạch' },
    6: { name: 'Càn (Kim)', group: 'Tây Tứ Trạch' },
    7: { name: 'Đoài (Kim)', group: 'Tây Tứ Trạch' },
    8: { name: 'Cấn (Thổ)', group: 'Tây Tứ Trạch' },
    9: { name: 'Ly (Hỏa)', group: 'Đông Tứ Trạch' }
  };

  const selectedCung = cungMap[quaNumber] || cungMap[1];

  if (selectedCung.group === 'Đông Tứ Trạch') {
    return {
      cungName: selectedCung.name,
      quaiGroup: 'Đông Tứ Trạch',
      auspiciousDirections: [
        { direction: 'Đông Nam', meaning: 'Sinh Khí (Vượng tài, thăng tiến sự nghiệp, cát lợi bậc nhất)', star: 'Tham Lang' },
        { direction: 'Đông', meaning: 'Thiên Y (Gia tăng thọ khảo, tiêu trừ bệnh tật, quý nhân phù trợ)', star: 'Cự Môn' },
        { direction: 'Nam', meaning: 'Diên Niên (Gia đạo hòa thuận, vợ chồng thấu hiểu, nhân duyên bền vững)', star: 'Vũ Khúc' },
        { direction: 'Bắc', meaning: 'Phục Vị (Tâm định trí sáng, củng cố nội lực, thi cử đỗ đạt)', star: 'Tả Phù' }
      ],
      inauspiciousDirections: [
        { direction: 'Tây Nam', meaning: 'Tuyệt Mệnh (Tổn hại nguyên khí, tai ương hao hụt)', star: 'Phá Quân' },
        { direction: 'Đông Bắc', meaning: 'Ngũ Quỷ (Dễ gặp thị phi, hỏa hoạn, mất mát tài lộc)', star: 'Liêm Trinh' },
        { direction: 'Tây Bắc', meaning: 'Lục Sát (Gia đạo xáo trộn, tranh chấp kiện tụng)', star: 'Văn Khúc' },
        { direction: 'Tây', meaning: 'Họa Hại (Trắc trở mưu sự, tiểu nhân quấy phá)', star: 'Lộc Tồn' }
      ]
    };
  } else {
    return {
      cungName: selectedCung.name,
      quaiGroup: 'Tây Tứ Trạch',
      auspiciousDirections: [
        { direction: 'Tây Bắc', meaning: 'Sinh Khí (Vượng tài lộc, đón nhận sinh khí đắc địa)', star: 'Tham Lang' },
        { direction: 'Tây Nam', meaning: 'Thiên Y (Bình an thể chất, hưởng phúc trường thọ)', star: 'Cự Môn' },
        { direction: 'Đông Bắc', meaning: 'Diên Niên (Hòa khí sinh tài, gia đình êm ấm)', star: 'Vũ Khúc' },
        { direction: 'Tây', meaning: 'Phục Vị (An định gia trạch, thăng tiến học nghiệp)', star: 'Tả Phù' }
      ],
      inauspiciousDirections: [
        { direction: 'Bắc', meaning: 'Tuyệt Mệnh (Đại hung tinh, cần hóa giải bằng bếp hoặc cửa)', star: 'Phá Quân' },
        { direction: 'Đông Nam', meaning: 'Ngũ Quỷ (Hao tài tốn của, tinh thần bất an)', star: 'Liêm Trinh' },
        { direction: 'Nam', meaning: 'Lục Sát (Xung đột tình cảm, tán tài)', star: 'Văn Khúc' },
        { direction: 'Đông', meaning: 'Họa Hại (Vướng mắc thủ tục, công việc lận đận)', star: 'Lộc Tồn' }
      ]
    };
  }
}
