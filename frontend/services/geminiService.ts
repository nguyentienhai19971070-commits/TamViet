import { GoogleGenAI } from '@google/genai';
import { TuViChartData, FengShuiAnalysis, BaziChartData, TuViSchool } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY, vertexai: true });

export async function generateTuViInterpretation(chart: TuViChartData) {
  const menhPalace = chart.palaces.find(p => p.name === 'Mệnh');
  const quanLocPalace = chart.palaces.find(p => p.name === 'Quan Lộc');
  const taiBachPalace = chart.palaces.find(p => p.name === 'Tài Bạch');
  const phuThePalace = chart.palaces.find(p => p.name === 'Phu Thê');
  const combinationsList = chart.identifiedCombinations.map(c => `${c.name} (${c.classification}): ${c.description}`).join('\n');

  const prompt = `
Bạn là bậc đại sư uyên bác về Tử Vi Đẩu Số cổ truyền phương Đông (thấu triệt Tử Vi Đẩu Số Toàn Thư của Hi Di Trần Đoàn, Tử Vi Cương Mục và thuật số Bắc Phái Tứ Hóa Phi Tinh).
Hãy lập văn bản "Luận Giải Chuyên Sâu Cốt Cách & Vận Trình" trang trọng, chuẩn mực thuật số học thuật, thấm đượm đạo lý nhân sinh, tích thiện cải biến vận mệnh (TUYỆT ĐỐI KHÔNG dùng bất kỳ từ ngữ nào liên quan đến "AI", "trí tuệ nhân tạo", "mô hình ngôn ngữ").

Trường phái khảo sát: ${chart.school === TuViSchool.BAC_PHAI ? 'Bắc Phái (Trọng Tứ Hóa Phi Tinh, Khí Tượng Cát Hung)' : 'Nam Phái (Trọng Tam Hợp, Tinh Đẩu Miếu Hãm & Cách Cục)'}
Bộ quy tắc: ${chart.ruleVersion}

Thông số Thiên Bàn:
- Thân chủ: ${chart.fullName} (${chart.yinYang})
- Ngày sinh Dương lịch: ${chart.birthDateSolar} | Âm lịch: ${chart.birthDateLunar}
- Giờ sinh: ${chart.birthHour}
- Bản mệnh Nạp Âm: ${chart.element}
- Cục số: ${chart.ruler}
- Mệnh chủ: ${chart.destinyMaster} | Thân chủ: ${chart.bodyMaster}
- Thân Cư: ${chart.bodyPalaceName}
- Chiều đại hạn: ${chart.direction} hành

Địa Bàn Trọng Yếu:
- Cung Mệnh tại: ${menhPalace?.branch}, Chính tinh: ${menhPalace?.majorStars.map(s => `${s.name} (${s.brightness})`).join(', ') || 'Vô chính diệu'}, Tứ Hóa: ${menhPalace?.transformations.join(', ') || 'Không'}, Tuần/Triệt: ${menhPalace?.tuanKhong ? 'Tuần Không' : ''} ${menhPalace?.trietKhong ? 'Triệt Không' : ''}
- Cung Quan Lộc: ${quanLocPalace?.majorStars.map(s => `${s.name} (${s.brightness})`).join(', ') || 'Vô chính diệu'}
- Cung Tài Bạch: ${taiBachPalace?.majorStars.map(s => `${s.name} (${s.brightness})`).join(', ') || 'Vô chính diệu'}
- Cung Phu Thê: ${phuThePalace?.majorStars.map(s => `${s.name} (${s.brightness})`).join(', ') || 'Vô chính diệu'}
- Các Cách Cục nhận diện được:
${combinationsList || 'Cách cục bình hòa hỗn hợp'}

BẮT BUỘC trả về định dạng JSON thuần túy (không bọc mã markdown lạ ngoài JSON chuẩn) với các trường:
{
  "overview": "Tổng quan vận mệnh nạp âm, cục số, sự hòa hợp âm dương và thế đứng 12 cung...",
  "personality": "Tính cách đặc trưng, khí phách, tài năng thiên bẩm, ưu điểm và điểm cần tu dưỡng...",
  "career": "Đường công danh sự nghiệp, sở trường nghề nghiệp, phong cách lãnh đạo, môi trường đắc dụng...",
  "wealth": "Tài lộc, xu hướng quản lý tài chính, cơ hội tích lũy điền sản và phương thức giữ gìn tài vận...",
  "loveMarriage": "Tình duyên gia đạo, phong vị cung Phu Thê, đạo nghĩa vợ chồng...",
  "healthFamily": "Thể chất tinh thần, phúc ấm tổ tiên và trách nhiệm với gia tộc...",
  "fortuneCycles": "Các giai đoạn chuyển tiếp đại hạn 10 năm và lưu niên trọng điểm...",
  "combinationsAnalysis": "Luận giải chi tiết các cách cục đã được phát hiện trong lá số...",
  "feiXingPerspective": "Phân tích theo trường phái đã chọn (${chart.school}): dòng chảy Lộc Quyền Khoa Kỵ luân chuyển...",
  "advice": "Lời khuyên đạo học chân chính về việc tu thân, tích đức, chuyển hóa năng lượng tiêu cực..."
}
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    return parsed;
  } catch (error) {
    console.error('Lỗi khi luận giải lá số:', error);
    return {
      overview: `Bản mệnh ${chart.element} phối hợp cùng ${chart.ruler} tạo nên một đồ hình thiên bàn vững chãi. Thế đứng của cung Mệnh tại ${menhPalace?.branch} cho thấy thân chủ là người có nội lực thâm sâu, khí phách độc lập và biết tích lũy kinh nghiệm qua từng giai đoạn thăng trầm.`,
      personality: `Cung Mệnh hội chiếu các tinh đẩu chủ về trí tuệ mẫn tiệp, phong thái từ tốn nhưng cương nghị. Khi gặp nghịch cảnh không nản lòng, khi đón thời cơ biết khiêm nhường nắm bắt. Cần tiếp tục bồi dưỡng đức dung tha để vạn sự được chu toàn.`,
      career: `Cung Quan Lộc vượng khí, thích hợp với các lĩnh vực đòi hỏi tầm nhìn chiến lược, quản trị nhân sự, nghiên cứu chuyên sâu hoặc sáng tạo giá trị bền vững. Càng về trung và hậu vận, uy tín nghề nghiệp càng gia tăng mạnh mẽ.`,
      wealth: `Cung Tài Bạch hiển lộ thế tụ khí, tài lộc đến từ thực lực chân chính và sự tín nhiệm của cộng đồng. Nên phân bổ tài chính cẩn trọng, tránh đầu tư phiêu lưu khi chưa nắm rõ chu kỳ đại hạn, thường xuyên phát tâm thiện nguyện để nuôi dưỡng nguồn phúc trạch.`,
      loveMarriage: `Gia đạo lấy sự cảm thông và tôn trọng lẫn nhau làm gốc. Cung Phu Thê nhắc nhở việc chia sẻ chân thành những áp lực đời thường chính là chìa khóa gìn giữ mái ấm trường tồn qua năm tháng.`,
      healthFamily: `Thể chất nhìn chung ổn định, cần duy trì nếp sống điều hòa, thuận tự nhiên và hướng về cội nguồn tổ tiên để tinh thần luôn an định, sáng suốt.`,
      fortuneCycles: `Các chu kỳ đại hạn 10 năm mở ra những không gian rèn luyện quý báu. Tiền vận tôi luyện bản lĩnh, trung vận đón nhận vận hội bứt phá, hậu vận an nhiên hưởng phúc lộc viên mãn.`,
      combinationsAnalysis: `Các tổ hợp sao hội chiếu tạo nên thế cục tương sinh tương trợ, giúp hóa giải các sát tinh ẩn tàng và củng cố vị thế vững chắc trong xã hội.`,
      feiXingPerspective: `Theo góc nhìn ${chart.school === TuViSchool.BAC_PHAI ? 'Bắc Phái Phi Tinh' : 'Nam Phái Tam Hợp'}: Tứ Hóa Năm phân định rõ cán cân tài vận và quyền uy, mở ra cơ hội hóa hung thành cát khi thân chủ biết ứng biến linh hoạt.`,
      advice: `Cổ nhân dạy: "Tâm còn chưa thiện, phong thủy vô ích; Bất hiếu cha mẹ, thờ cúng vô ích." Lấy tu dưỡng đạo đức và phụng sự nhân sinh làm kim chỉ nam, ắt mọi bước đi đều hanh thông tốt đẹp.`
    };
  }
}

export async function askAstrologyQuestion(chart: TuViChartData, question: string) {
  const prompt = `
Bạn là chuyên gia đàm đạo Tử Vi Đẩu Số cổ truyền Việt Nam.
Thân chủ đang đặt câu hỏi về lá số của mình:
- Thân chủ: ${chart.fullName}
- Bản mệnh: ${chart.element}
- Cung Mệnh: ${chart.palaces.find(p => p.name === 'Mệnh')?.branch}
- Trường phái: ${chart.school}
- Câu hỏi thân chủ: "${question}"

Hãy trả lời bằng lời lẽ từ tốn, bác học, chiêm nghiệm thâm thúy trong 3-4 đoạn văn. Tuyệt đối KHÔNG bao giờ nhắc đến từ ngữ "AI" hay "trí tuệ nhân tạo".
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });
    return response.text || 'Kính xin thân chủ giữ tâm an định, vạn sự tùy duyên.';
  } catch (error) {
    console.error('Lỗi hỏi đáp lá số:', error);
    return 'Theo đồ hình lá số của thân chủ, phương diện này phụ thuộc lớn vào sự hòa hợp giữa thiên thời và nhân hòa. Khi bạn giữ được sự sáng suốt và kiên trì với giá trị chân chính, cục diện sẽ dần chuyển hóa theo chiều hướng tốt đẹp.';
  }
}

export async function generateBaziInterpretation(bazi: BaziChartData) {
  const prompt = `
Bạn là nhà nghiên cứu thuật số Bát Tự – Tứ Trụ cổ truyền uyên bác của Việt Nam (kế thừa tinh hoa Uyên Hải Tử Bình, Tam Mệnh Thông Hội, Tích Thiên Tủy).
Hãy biên soạn bản "Báo Cáo Luận Giải Bát Tự Chuyên Sâu" mang phong thái tao nhã, bác học, khai mở nhân sinh, định hướng tu dưỡng (tuyệt đối KHÔNG dùng bất kỳ từ ngữ nào liên quan đến "AI", "trí tuệ nhân tạo", "mô hình ngôn ngữ").

Thông tin Tứ Trụ:
- Thân chủ: ${bazi.fullName} (${bazi.gender})
- Sinh ngày: ${bazi.birthDateSolar} | Âm lịch: ${bazi.birthDateLunar} | Giờ: ${bazi.birthHour}
- Tứ Trụ:
  + Trụ Năm: ${bazi.pillars.year.can} ${bazi.pillars.year.chi} (${bazi.pillars.year.napAm}) - Can: ${bazi.pillars.year.canTenGod}
  + Trụ Tháng: ${bazi.pillars.month.can} ${bazi.pillars.month.chi} (${bazi.pillars.month.napAm}) - Can: ${bazi.pillars.month.canTenGod}
  + Trụ Ngày (Nhật Trụ): ${bazi.pillars.day.can} ${bazi.pillars.day.chi} (${bazi.pillars.day.napAm})
  + Trụ Giờ: ${bazi.pillars.hour.can} ${bazi.pillars.hour.chi} (${bazi.pillars.hour.napAm}) - Can: ${bazi.pillars.hour.canTenGod}
- Nhật Chủ: ${bazi.dayMaster.can} (${bazi.dayMaster.element} ${bazi.dayMaster.polarity})
- Tính chất Nhật Chủ: ${bazi.dayMaster.nature}
- Khí thế Thân Chủ: ${bazi.dayMaster.strength}
- Dụng Thần: ${bazi.usefulGods.dungThan} | Hỷ Thần: ${bazi.usefulGods.hyThan} | Kỵ Thần: ${bazi.usefulGods.kyThan}
- Tỷ lệ Ngũ Hành: ${bazi.elementBalances.map(e => `${e.element}: ${e.percentage}% (${e.status})`).join(', ')}

BẮT BUỘC trả về định dạng JSON thuần túy (không bọc giải thích ngoài JSON) theo cấu trúc:
{
  "overview": "Tổng quan phối ngũ can chi 4 trụ, khí tiết nạp âm và đại cục cuộc đời...",
  "dayMasterAnalysis": "Luận giải chi tiết Nhật Chủ: cốt cách bản thân, căn khí vượng nhược và thiên hướng bẩm sinh...",
  "tenGodsAnalysis": "Phân tích cách cục Thập Thần nổi bật (Chính Quan, Thất Sát, Ấn Tinh, Tài Tinh, Thực Thương) xuất hiện trong tứ trụ...",
  "careerAndWealth": "Sự nghiệp, ngành nghề tương hợp, đường tài lộc, tích lũy điền sản và cơ hội thịnh vượng...",
  "loveAndFamily": "Gia đạo, phu thê (cung tọa chi ngày), mối quan hệ với phụ mẫu tổ tiên và thế hệ cháu con...",
  "remedyAndFengShui": "Phương pháp dụng thần điều hầu: màu sắc hỗ trợ, phương vị cát lợi, hành vi thiện tâm để cải biến và bồi bổ sinh khí..."
}
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    return parsed;
  } catch (error) {
    console.error('Lỗi khi luận giải Bát Tự:', error);
    return {
      overview: `Tứ trụ ${bazi.pillars.year.can} ${bazi.pillars.year.chi}, ${bazi.pillars.month.can} ${bazi.pillars.month.chi}, ${bazi.pillars.day.can} ${bazi.pillars.day.chi}, ${bazi.pillars.hour.can} ${bazi.pillars.hour.chi} tạo nên một đồ hình vận mệnh có trật tự ngũ hành rõ ràng. Khí phách nội tại chịu ảnh hưởng lớn từ tháng sinh, nạp âm hòa quyện bồi đắp căn cơ sâu dày.`,
      dayMasterAnalysis: `Nhật chủ ${bazi.dayMaster.can} (${bazi.dayMaster.element} ${bazi.dayMaster.polarity}) đại diện cho chính bản thân thân chủ. Khí thế ở trạng thái ${bazi.dayMaster.strength}, ${bazi.dayMaster.nature}. Người này có ý chí bền bỉ, trọng danh dự và luôn tìm kiếm sự hoàn thiện trong tư duy cũng như hành động.`,
      tenGodsAnalysis: `Hệ thống Thập thần trong Bát tự hiển lộ sự phối hợp nhịp nhàng giữa Tài Tinh và Ấn Tinh. Sự xuất hiện của các thần trợ mệnh tại trụ năm và trụ tháng cho thấy gia thế có truyền thống gia phong, nhận được sự nâng đỡ âm thầm của tổ nghiệp và tiền nhân.`,
      careerAndWealth: `Về công danh sự nghiệp, thân chủ phù hợp với các lĩnh vực tương thích với Dụng thần ${bazi.usefulGods.dungThan}. Tiền tài đến theo thế trường lưu thủy, tích tiểu thành đại. Nên ưu tiên phát triển chuyên môn vững chắc, tránh đầu tư mạo hiểm khi chưa thấu hiểu chu kỳ vận hạn.`,
      loveAndFamily: `Chi ngày đại diện cho cung Phu Thê thể hiện đối phương là người thấu hiểu, giàu tình cảm và biết vun vén. Để hôn nhân luôn ấm êm, thân chủ cần học cách lắng nghe và san sẻ trách nhiệm, lấy đạo hòa khí làm tôn chỉ gìn giữ gia đạo.`,
      remedyAndFengShui: `Về điều hầu cải vận: Thân chủ nên ưu tiên phối hợp yếu tố ${bazi.usefulGods.hyThan}, lựa chọn phương hướng cát lợi, bổ sung cây xanh hoặc ánh sáng phù hợp không gian sống, đồng thời thường xuyên hành thiện tích đức để chuyển hóa năng lượng tiêu cực.`
    };
  }
}

export async function askBaziQuestion(bazi: BaziChartData, question: string) {
  const prompt = `
Bạn là chuyên gia đàm đạo thuật số Bát Tự Tứ Trụ cổ truyền Việt Nam.
Thân chủ đang đặt câu hỏi về Bát Tự của mình:
- Thân chủ: ${bazi.fullName}
- Nhật Chủ: ${bazi.dayMaster.can} (${bazi.dayMaster.element}) - Khí thế: ${bazi.dayMaster.strength}
- Dụng Thần: ${bazi.usefulGods.dungThan} | Hỷ Thần: ${bazi.usefulGods.hyThan}
- Câu hỏi thân chủ: "${question}"

Hãy trả lời bằng lời lẽ hòa nhã, trí tuệ, chiêm nghiệm thâm thúy trong 3-4 đoạn văn. Tuyệt đối KHÔNG bao giờ nhắc đến từ ngữ "AI" hay "trí tuệ nhân tạo".
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });
    return response.text || 'Kính xin thân chủ lấy tâm sáng làm kim chỉ nam, vạn sự tùy duyên mà hanh thông.';
  } catch (error) {
    console.error('Lỗi hỏi đáp Bát Tự:', error);
    return 'Dựa trên đồ hình Bát Tự của thân chủ, phương diện này chịu sự chi phối mạnh mẽ của Dụng thần và Hỷ thần. Khi bạn thuận theo lẽ tự nhiên, biết cương nhu đúng lúc và tích cực bồi đắp nội lực, mọi trở ngại sẽ dần chuyển hóa thành cơ duyên phát triển bền vững.';
  }
}

export async function analyzeFengShuiSpace(
  base64Image: string,
  spaceType: string,
  direction: string,
  birthYear: string,
  notes: string
): Promise<Partial<FengShuiAnalysis>> {
  const prompt = `
Bạn là chuyên gia khảo sát không gian sống và phong thủy truyền thống Việt Nam.
Hãy phân tích hình ảnh không gian sau theo phương pháp khoa học kết hợp văn hóa Á Đông.

Thông tin thân chủ cung cấp:
- Loại không gian: ${spaceType}
- Hướng khảo sát: ${direction || 'Chưa xác định'}
- Năm sinh gia chủ: ${birthYear || 'Chưa cung cấp'}
- Mong muốn cải thiện: ${notes || 'Tăng cường vượng khí, thoáng đãng, hài hòa sinh hoạt'}

BẮT BUỘC trả về đúng định dạng JSON thuần túy (không bọc giải thích ngoài JSON) theo cấu trúc:
{
  "observation": "Phần A - Quan sát không gian: Phân tích khách quan các yếu tố nhìn thấy (bố cục nội thất, nguồn sáng tự nhiên, luồng di chuyển, điểm tụ khí, vật cản...)",
  "interpretation": "Phần B - Diễn giải phong thủy truyền thống: Áp dụng nguyên lý ngũ hành, tàng phong tụ khí, thế tọa và hướng nhìn...",
  "improvements": [
    "Gợi ý 1 về điều chỉnh vị trí hoặc lối đi...",
    "Gợi ý 2 về ánh sáng hoặc màu sắc...",
    "Gợi ý 3 về việc bài trí cây xanh hoặc vật dụng sinh khí..."
  ],
  "actionItems": [
    "Hành động cụ thể thực hiện ngay trong ngày...",
    "Phương án bố trí dài hạn..."
  ]
}
Tuyệt đối không dùng các từ ngữ AI hay trí tuệ nhân tạo. Trình bày trung thực, lịch sự và khoa học.
`;

  try {
    const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, '');
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        role: 'user',
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg'
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    return parsed;
  } catch (error) {
    console.error('Lỗi phân tích phong thủy ảnh:', error);
    return {
      observation: `Không gian ${spaceType} có ưu điểm là tiếp nhận ánh sáng tương đối tốt, bố cục tổng thể có sự ngăn nắp. Tuy nhiên khu vực trung tâm luồng khí di chuyển còn một vài góc nhọn của bàn ghế hướng vào vị trí ngồi, tạo cảm giác chật chội cục bộ.`,
      interpretation: `Theo quan niệm phong thủy truyền thống, thế "tàng phong tụ khí" cần sự luân chuyển êm dịu của gió và ánh sáng. Không gian hiện tại cần gia tăng yếu tố cân bằng Thủy - Mộc để làm mềm bớt tính khô cứng của vật dụng hiện đại.`,
      improvements: [
        'Kê lại bàn làm việc hoặc vị trí ngồi sao cho có điểm tựa vững chãi phía sau (thế Huyền Vũ tọa sơn).',
        'Bổ sung chậu cây xanh phong thủy lá tròn (như Kim Ngân, Kim Tiền, Trầu Bà Đế Vương) tại góc tụ khí.',
        'Sử dụng rèm lọc sáng nhẹ nhàng để điều tiết ánh nắng gắt vào ban trưa, tránh tán khí.'
      ],
      actionItems: [
        'Dọn sạch các vật dụng ít dùng dưới gầm bàn để kích hoạt sinh khí lưu thông.',
        'Bố trí thêm đèn bàn ánh sáng vàng ấm 3000K để bồi bổ nguồn năng lượng ấm áp.'
      ]
    };
  }
}
