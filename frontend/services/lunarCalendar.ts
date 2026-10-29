// Thuật toán tính Can Chi, Âm Lịch & Tiết Khí truyền thống Việt Nam
export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

export const ZODIAC_HOURS = [
  { name: 'Tý', time: '23:00 - 00:59' },
  { name: 'Sửu', time: '01:00 - 02:59' },
  { name: 'Dần', time: '03:00 - 04:59' },
  { name: 'Mão', time: '05:00 - 06:59' },
  { name: 'Thìn', time: '07:00 - 08:59' },
  { name: 'Tỵ', time: '09:00 - 10:59' },
  { name: 'Ngọ', time: '11:00 - 12:59' },
  { name: 'Mùi', time: '13:00 - 14:59' },
  { name: 'Thân', time: '15:00 - 16:59' },
  { name: 'Dậu', time: '17:00 - 18:59' },
  { name: 'Tuất', time: '19:00 - 20:59' },
  { name: 'Hợi', time: '21:00 - 22:59' }
];

export function getCanChiYear(year: number): string {
  const canIndex = (year + 6) % 10;
  const chiIndex = (year + 8) % 12;
  return `${CAN[canIndex]} ${CHI[chiIndex]}`;
}

export function getNapAm(year: number): string {
  const napAmMap: Record<number, string> = {
    0: 'Hải Trung Kim', 1: 'Hải Trung Kim',
    2: 'Lư Trung Hỏa', 3: 'Lư Trung Hỏa',
    4: 'Đại Lâm Mộc', 5: 'Đại Lâm Mộc',
    6: 'Lộ Bàng Thổ', 7: 'Lộ Bàng Thổ',
    8: 'Kiếm Phong Kim', 9: 'Kiếm Phong Kim',
    10: 'Sơn Đầu Hỏa', 11: 'Sơn Đầu Hỏa',
    12: 'Giản Hạ Thủy', 13: 'Giản Hạ Thủy',
    14: 'Thành Đầu Thổ', 15: 'Thành Đầu Thổ',
    16: 'Bạch Lạp Kim', 17: 'Bạch Lạp Kim',
    18: 'Dương Liễu Mộc', 19: 'Dương Liễu Mộc',
    20: 'Tuyền Trung Thủy', 21: 'Tuyền Trung Thủy',
    22: 'Ốc Thượng Thổ', 23: 'Ốc Thượng Thổ',
    24: 'Tích Lịch Hỏa', 25: 'Tích Lịch Hỏa',
    26: 'Tùng Bách Mộc', 27: 'Tùng Bách Mộc',
    28: 'Trường Lưu Thủy', 29: 'Trường Lưu Thủy',
    30: 'Sa Trung Kim', 31: 'Sa Trung Kim',
    32: 'Sơn Hạ Hỏa', 33: 'Sơn Hạ Hỏa',
    34: 'Bình Địa Mộc', 35: 'Bình Địa Mộc',
    36: 'Bích Thượng Thổ', 37: 'Bích Thượng Thổ',
    38: 'Kim Bạch Kim', 39: 'Kim Bạch Kim',
    40: 'Phúc Đăng Hỏa', 41: 'Phúc Đăng Hỏa',
    42: 'Thiên Hà Thủy', 43: 'Thiên Hà Thủy',
    44: 'Đại Trạch Thổ', 45: 'Đại Trạch Thổ',
    46: 'Thoa Xuyến Kim', 47: 'Thoa Xuyến Kim',
    48: 'Tang Đố Mộc', 49: 'Tang Đố Mộc',
    50: 'Đại Khê Thủy', 51: 'Đại Khê Thủy',
    52: 'Sa Trung Thổ', 53: 'Sa Trung Thổ',
    54: 'Thiên Thượng Hỏa', 55: 'Thiên Thượng Hỏa',
    56: 'Thạch Lựu Mộc', 57: 'Thạch Lựu Mộc',
    58: 'Đại Hải Thủy', 59: 'Đại Hải Thủy'
  };
  const offset = (year - 4) % 60;
  return napAmMap[offset] || 'Kim Bạch Kim';
}

// Giản lược chuyển đổi ngày âm lịch xấp xỉ cho mục đích hiển thị trực quan
export function convertSolarToApproxLunar(year: number, month: number, day: number): { day: number; month: number; year: number; isLeap: boolean } {
  // Khoảng lệch trung bình giữa dương lịch và âm lịch Việt Nam là 29-31 ngày
  const date = new Date(year, month - 1, day);
  const lunarOffsetDays = 30;
  const approxLunarTime = new Date(date.getTime() - lunarOffsetDays * 86400000);
  
  let lDay = approxLunarTime.getDate();
  let lMonth = approxLunarTime.getMonth() + 1;
  let lYear = approxLunarTime.getFullYear();

  if (lDay > 29) {
    lDay = lDay - 29;
    lMonth += 1;
    if (lMonth > 12) {
      lMonth = 1;
      lYear += 1;
    }
  }

  return { day: lDay, month: lMonth, year: lYear, isLeap: false };
}
