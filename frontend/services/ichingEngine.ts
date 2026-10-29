import { DivinationResult, HexagramData, HexagramLine } from '../types';

export const TRIGRAMS: Record<string, { binary: string; name: string; element: string; nature: string }> = {
  '111': { binary: '111', name: 'Càn', element: 'Kim', nature: 'Trời (Thiên), cương kiện, sáng suốt' },
  '011': { binary: '011', name: 'Đoài', element: 'Kim', nature: 'Đầm (Trạch), vui vẻ, hòa nhã' },
  '101': { binary: '101', name: 'Ly', element: 'Hỏa', nature: 'Lửa (Hỏa), sáng rực, quang minh' },
  '001': { binary: '001', name: 'Chấn', element: 'Mộc', nature: 'Sấm (Lôi), chấn động, khởi sự' },
  '110': { binary: '110', name: 'Tốn', element: 'Mộc', nature: 'Gió (Phong), uyển chuyển, thấu nhập' },
  '010': { binary: '010', name: 'Khảm', element: 'Thủy', nature: 'Nước (Thủy), hiểm trở, thâm sâu' },
  '100': { binary: '100', name: 'Cấn', element: 'Thổ', nature: 'Núi (Sơn), dừng lại, vững chãi' },
  '000': { binary: '000', name: 'Khôn', element: 'Thổ', nature: 'Đất (Địa), bao dung, nhu thuận' }
};

// Mẫu 64 Quẻ Kinh Dịch
export const HEXAGRAMS_DICT: Record<string, HexagramData> = {
  '111111': {
    number: 1,
    name: 'Thuần Càn',
    chineseName: '乾為天',
    upperTrigram: 'Càn (Trời)',
    lowerTrigram: 'Càn (Trời)',
    element: 'Kim',
    nature: 'Thiên hành kiện (Trời vận hành mạnh mẽ)',
    meaning: 'Cương kiện, khởi đầu vĩ đại, đại hanh thông.',
    judgement: 'Nguyên, Hanh, Lợi, Trinh. Thời vận đang lên như rồng bay trên trời, cần giữ vững chính đạo và đức khiêm hạ.',
    imageMeaning: 'Trời vận hành mạnh mẽ, người quân tử noi gương tự cường không ngừng nghỉ.'
  },
  '000000': {
    number: 2,
    name: 'Thuần Khôn',
    chineseName: '坤為地',
    upperTrigram: 'Khôn (Đất)',
    lowerTrigram: 'Khôn (Đất)',
    element: 'Thổ',
    nature: 'Địa thế khôn (Đất dày nâng đỡ vạn vật)',
    meaning: 'Nhu thuận, bao dung, tiếp nhận và thành tựu âm thầm.',
    judgement: 'Nguyên Hanh, lợi tẫn mã chi trinh. Người quân tử có chí lớn nên noi theo đức dày của đất, hòa nhã đi sau sẽ gặt hái phúc đức viên mãn.',
    imageMeaning: 'Đất dày chở che vạn vật, người quân tử lấy đức dày để dung dưỡng muôn sự.'
  },
  '010001': {
    number: 3,
    name: 'Thủy Lôi Truân',
    chineseName: '水雷屯',
    upperTrigram: 'Khảm (Nước)',
    lowerTrigram: 'Chấn (Sấm)',
    element: 'Thủy',
    nature: 'Mầm mống gian khó lúc khởi đầu',
    meaning: 'Khởi đầu khó khăn, cần tích lũy nội lực, tìm quý nhân phò trợ.',
    judgement: 'Lợi kiến hầu, chớ vội tiến động khi căn cơ chưa vững. Nhẫn nại gieo hạt chờ thời cơ thuận lợi.',
    imageMeaning: 'Mây và sấm sét giao hòa tạo nên thời Truân, người quân tử lo củng cố kinh luân cơ đồ.'
  },
  '100010': {
    number: 4,
    name: 'Sơn Thủy Mông',
    chineseName: '山水蒙',
    upperTrigram: 'Cấn (Núi)',
    lowerTrigram: 'Khảm (Nước)',
    element: 'Thổ',
    nature: 'Khai tâm khai trí, học hỏi từ người đi trước',
    meaning: 'Thời mông muội cần sự chỉ dẫn chân thành, tôn sư trọng đạo.',
    judgement: 'Hanh thông nhờ khiêm cung học hỏi. Người hỏi với lòng thành kính ắt được hồi đáp sáng suốt.',
    imageMeaning: 'Dưới chân núi có dòng suối chảy ra, người quân tử nuôi dưỡng đức hạnh bằng hành động thiết thực.'
  },
  '010111': {
    number: 5,
    name: 'Thủy Thiên Nhu',
    chineseName: '水天需',
    upperTrigram: 'Khảm (Nước)',
    lowerTrigram: 'Càn (Trời)',
    element: 'Thủy',
    nature: 'Chờ đợi thời cơ, tích dưỡng sức bền',
    meaning: 'Chờ đợi trong lạc quan, chuẩn bị chu đáo để đón thời cơ bứt phá.',
    judgement: 'Hữu phu, quang hanh, trinh cát. Thời cơ chưa chín muồi, ăn uống dưỡng tâm, không nóng vội manh động.',
    imageMeaning: 'Mây bay trên trời là quẻ Nhu, người quân tử thưởng trà ăn uống nghỉ ngơi an lạc chờ thời.'
  },
  '111010': {
    number: 6,
    name: 'Thiên Thủy Tụng',
    chineseName: '天水訟',
    upperTrigram: 'Càn (Trời)',
    lowerTrigram: 'Khảm (Nước)',
    element: 'Kim',
    nature: 'Tranh chấp, bất hòa, cần dĩ hòa vi quý',
    meaning: 'Cảnh giác bất hòa, tránh khẩu thiệt kiện tụng, lùi một bước biển rộng trời cao.',
    judgement: 'Hữu phu trất, dịch trinh hung. Chớ nên tranh cãi đến cùng, chọn người trung gian hòa giải minh bạch.',
    imageMeaning: 'Trời và nước vận hành trái ngược nhau, người quân tử làm việc gì cũng thận trọng ngay từ lúc giao kết.'
  },
  '101111': {
    number: 14,
    name: 'Hỏa Thiên Đại Hữu',
    chineseName: '火天大有',
    upperTrigram: 'Ly (Lửa)',
    lowerTrigram: 'Càn (Trời)',
    element: 'Kim',
    nature: 'Mặt trời rực rỡ giữa trời cao, mùa màng bội thu',
    meaning: 'Đại cát đại lợi, tài lộc dồi dào, đức hạnh quang minh.',
    judgement: 'Nguyên Hanh. Cương kiện sáng suốt, trừ gian diệt ác, thuận theo mệnh trời mà hưởng vinh hoa.',
    imageMeaning: 'Lửa sáng soi chiếu trời cao, người quân tử khen ngợi điều thiện, ngăn chặn điều ác, thuận lẽ tự nhiên.'
  },
  '000100': {
    number: 15,
    name: 'Địa Sơn Khiêm',
    chineseName: '地山謙',
    upperTrigram: 'Khôn (Đất)',
    lowerTrigram: 'Cấn (Núi)',
    element: 'Thổ',
    nature: 'Núi cao chịu nép mình dưới lòng đất dày',
    meaning: 'Đức khiêm nhường tối thượng, quẻ duy nhất 6 hào đều cát lợi.',
    judgement: 'Khiêm hanh, quân tử hữu chung. Khiêm hạ thì trời đất bồi đắp, lòng người hướng về.',
    imageMeaning: 'Trong lòng đất có núi cao, người quân tử bớt chỗ dư thừa để bồi đắp vào chỗ thiếu hụt.'
  },
  '111101': {
    number: 44,
    name: 'Thiên Hỏa Đồng Nhân',
    chineseName: '天火同人',
    upperTrigram: 'Càn (Trời)',
    lowerTrigram: 'Ly (Lửa)',
    element: 'Kim',
    nature: 'Đồng tâm hiệp lực, kết giao hảo hữu',
    meaning: 'Hòa hợp nhân sự, tìm kiếm tri kỷ, cùng chung chí hướng.',
    judgement: 'Đồng nhân vu dã hanh. Hợp tác công khai minh bạch, vượt sông lớn không nguy nan.',
    imageMeaning: 'Trời và Lửa cùng hướng lên, người quân tử phân định sáng suốt các mối quan hệ hòa hợp.'
  }
};

export function getHexagramData(binaryString: string): HexagramData {
  return HEXAGRAMS_DICT[binaryString] || {
    number: 11,
    name: 'Địa Thiên Thái',
    chineseName: '地天泰',
    upperTrigram: 'Khôn (Đất)',
    lowerTrigram: 'Càn (Trời)',
    element: 'Thổ',
    nature: 'Trời đất giao cảm, vạn vật thái hòa',
    meaning: 'Thời vận hanh thông, âm dương tương hội, thuận buồm xuôi gió.',
    judgement: 'Tiểu vãng đại lai, cát hanh. Vận hanh thông hiển hiện, cần giữ gìn ân nghĩa và phòng bị lúc thịnh.',
    imageMeaning: 'Trời đất giao hòa là thời Thái, quân tử chu toàn tài năng làm nên nghiệp lớn.'
  };
}

// Mô phỏng gieo 3 đồng xu Lạc Thư
// Mặt sấp (Dương) = 3 điểm, Mặt ngửa (Âm) = 2 điểm
export function tossThreeCoins(): { coins: [number, number, number]; sum: number; isYang: boolean; isChanging: boolean } {
  const c1 = Math.random() < 0.5 ? 2 : 3;
  const c2 = Math.random() < 0.5 ? 2 : 3;
  const c3 = Math.random() < 0.5 ? 2 : 3;
  const sum = c1 + c2 + c3;

  // sum = 6: Lão Âm (Hào Âm Động biến thành Dương)
  // sum = 7: Thiếu Dương (Hào Dương Tĩnh)
  // sum = 8: Thiếu Âm (Hào Âm Tĩnh)
  // sum = 9: Lão Dương (Hào Dương Động biến thành Âm)
  const isYang = sum === 7 || sum === 9;
  const isChanging = sum === 6 || sum === 9;

  return { coins: [c1, c2, c3], sum, isYang, isChanging };
}

export function compileDivination(
  inquiry: string,
  category: DivinationResult['category'],
  lines: HexagramLine[]
): DivinationResult {
  // 6 hào từ 1 đến 6 (dưới lên trên)
  // Tạo chuỗi nhị phân (Hào 1 ở dưới cùng, xếp dần lên trên)
  const originalBinary = lines.map(l => (l.isYang ? '1' : '0')).reverse().join('');
  const originalHexagram = getHexagramData(originalBinary);

  // Tạo quẻ biến nếu có hào động
  const changingPositions = lines.filter(l => l.isChanging).map(l => l.position);
  let transformedHexagram: HexagramData | undefined = undefined;

  if (changingPositions.length > 0) {
    const transformedBinary = lines.map(l => {
      if (l.isChanging) {
        return l.isYang ? '0' : '1'; // Động thì biến: Dương biến Âm, Âm biến Dương
      }
      return l.isYang ? '1' : '0';
    }).reverse().join('');
    transformedHexagram = getHexagramData(transformedBinary);
  }

  // Luận giải nhân văn
  let verdict: DivinationResult['interpretation']['overallVerdict'] = 'Cát';
  if (originalHexagram.number === 14 || originalHexagram.number === 1 || originalHexagram.number === 15) {
    verdict = 'Đại Cát';
  } else if (originalHexagram.number === 3 || originalHexagram.number === 6) {
    verdict = 'Tiểu Hung';
  }

  return {
    id: 'QD-' + Date.now(),
    inquiry,
    category,
    castTime: new Date().toLocaleDateString('vi-VN') + ' ' + new Date().toLocaleTimeString('vi-VN'),
    lines,
    originalHexagram,
    transformedHexagram,
    changingPositions,
    interpretation: {
      overallVerdict: verdict,
      overview: `Quẻ gốc [${originalHexagram.name}] tượng trưng cho ${originalHexagram.nature}. ${originalHexagram.judgement}`,
      inquirySpecificAdvice: `Đối với việc "${inquiry}" thuộc phương diện ${category}: Quẻ chỉ ra rằng thiên thời đang đòi hỏi bạn giữ tâm sáng suốt. ${changingPositions.length > 0 ? `Đặc biệt xuất hiện hào động tại vị trí hào ${changingPositions.join(', ')} báo hiệu có sự biến chuyển cục diện lớn, cần ứng biến khéo léo.` : 'Các hào tĩnh chỉ ra rằng sự vụ nên giữ thế ổn định, chớ manh động vội vàng.'}`,
      actionGuidance: `Lời khuyên Dịch học: ${originalHexagram.imageMeaning} Lấy sự chân thành và tu dưỡng đức hạnh làm cốt lõi, thành công ắt sẽ bền vững.`
    }
  };
}
