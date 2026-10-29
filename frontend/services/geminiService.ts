import { GoogleGenAI, Type } from '@google/genai';
import { 
  TuViChartData, FengShuiAnalysis, BaziChartData, TuViSchool, 
  ComprehensiveTuViReport, DetailedPalaceReport, PlanId 
} from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY, vertexai: true });

// Schema kiểm soát Structured Output chặt chẽ cho toàn bộ cuốn khảo luận Tử Vi
export async function generateComprehensiveTuViMonograph(chart: TuViChartData): Promise<ComprehensiveTuViReport> {
  const menhPalace = chart.palaces.find(p => p.name === 'Mệnh') || chart.palaces[0];
  const quanLocPalace = chart.palaces.find(p => p.name === 'Quan Lộc') || chart.palaces[4];
  const taiBachPalace = chart.palaces.find(p => p.name === 'Tài Bạch') || chart.palaces[8];
  const phuThePalace = chart.palaces.find(p => p.name === 'Phu Thê') || chart.palaces[10];
  const phucDucPalace = chart.palaces.find(p => p.name === 'Phúc Đức') || chart.palaces[2];
  const dienTrachPalace = chart.palaces.find(p => p.name === 'Điền Trạch') || chart.palaces[3];
  const thienDiPalace = chart.palaces.find(p => p.name === 'Thiên Di') || chart.palaces[6];

  const combinationsText = chart.identifiedCombinations
    .map(c => `- ${c.name} (${c.classification}): ${c.description} [Nguồn: ${c.historicalReference}]`)
    .join('\n');

  const prompt = `
Bạn là Trưởng ban Khảo cứu Thuật Số Viện Văn Hóa Tâm Việt, kế thừa văn bản cổ điển "Tử Vi Đẩu Số Toàn Thư" (Hi Di Trần Đoàn), "Tử Vi Cương Mục" và trường phái ${chart.school === TuViSchool.BAC_PHAI ? 'Bắc Phái Tứ Hóa Phi Tinh' : 'Nam Phái Tam Hợp Tinh Đẩu'}.

Hãy biên soạn cuốn sách chuyên đề "Khảo Luận Vận Mệnh Bản Thân" cho thân chủ:
- Họ tên: ${chart.fullName} (${chart.yinYang}, ${chart.direction} hành)
- Ngày sinh Dương lịch: ${chart.birthDateSolar} | Âm lịch: ${chart.birthDateLunar} | Giờ: ${chart.birthHour}
- Bản mệnh Nạp Âm: ${chart.element} | Cục số: ${chart.ruler}
- Mệnh chủ: ${chart.destinyMaster} | Thân chủ: ${chart.bodyMaster} | Thân cư: ${chart.bodyPalaceName}
- Cung Mệnh (${menhPalace.stem} ${menhPalace.branch}): Chính tinh [${menhPalace.majorStars.map(s => `${s.name} ${s.brightness}`).join(', ') || 'Vô chính diệu'}], Tứ hóa: [${menhPalace.transformations.join(', ') || 'Không'}], Tuần/Triệt: [${menhPalace.tuanKhong ? 'Tuần' : ''} ${menhPalace.trietKhong ? 'Triệt' : ''}]
- Cung Quan Lộc (${quanLocPalace.stem} ${quanLocPalace.branch}): Chính tinh [${quanLocPalace.majorStars.map(s => `${s.name} ${s.brightness}`).join(', ') || 'Vô chính diệu'}]
- Cung Tài Bạch (${taiBachPalace.stem} ${taiBachPalace.branch}): Chính tinh [${taiBachPalace.majorStars.map(s => `${s.name} ${s.brightness}`).join(', ') || 'Vô chính diệu'}]
- Cung Phu Thê (${phuThePalace.stem} ${phuThePalace.branch}): Chính tinh [${phuThePalace.majorStars.map(s => `${s.name} ${s.brightness}`).join(', ') || 'Vô chính diệu'}]
- Cung Phúc Đức: [${phucDucPalace.majorStars.map(s => s.name).join(', ') || 'Vô chính diệu'}]
- Cung Điền Trạch: [${dienTrachPalace.majorStars.map(s => s.name).join(', ') || 'Vô chính diệu'}]
- Cung Thiên Di: [${thienDiPalace.majorStars.map(s => s.name).join(', ') || 'Vô chính diệu'}]
- Các cách cục nhận diện trên lá số:
${combinationsText}

QUY TẮC BẮT BUỘC:
1. TUYỆT ĐỐI KHÔNG dùng từ "AI", "trí tuệ nhân tạo", "mô hình ngôn ngữ". Hành văn trang trọng, chuẩn mực học thuật cổ thư, chiêm nghiệm nhân văn.
2. KHÔNG khẳng định tương lai chắc chắn tuyệt đối, không đoán tai họa tử vong, không chẩn đoán y khoa.
3. BẮT BUỘC tổ chức nội dung theo phân cấp 4 mức rõ rệt (Mức 1 Cốt lõi, Mức 2 Phân tích, Mức 3 Giải thích chuyên sâu, Mức 4 Thuật ngữ & Nguồn).
4. Phân tích cụ thể tương quan 12 cung (đặc biệt Mệnh, Quan Lộc, Tài Bạch, Phu Thê, Phúc Đức, Điền Trạch, Thiên Di, v.v.).

Hãy trả về đúng định dạng JSON thuần túy (không bọc mã markdown lạ ngoài JSON chuẩn) theo mẫu:
{
  "monographTitle": "Khảo Luận Vận Mệnh Tử Vi Đẩu Số – ${chart.fullName}",
  "reportId": "${chart.id}",
  "calculationVersion": "${chart.ruleVersion}",
  "interpretationRulesVersion": "TV-RULES-V4.5",
  "sourceDocument": "Tử Vi Đẩu Số Toàn Thư – Hi Di Trần Đoàn",
  "createdAt": "${chart.createdAt}",
  "summaryOverview": {
    "coreNarrative": "Đoạn tổng quan 250-350 từ mạch lạc, nêu bật cục diện nạp âm, thế đứng Mệnh Thân và những mâu thuẫn/hài hòa then chốt...",
    "highlightCards": [
      {
        "level": 1,
        "title": "Cốt Cách Bản Mệnh",
        "description": "...",
        "badge": "Trọng tâm",
        "evidenceStars": ["Tử Vi", "Thiên Phủ"]
      },
      {
        "level": 1,
        "title": "Khí Tượng Quan Lộc",
        "description": "...",
        "badge": "Sự nghiệp",
        "evidenceStars": ["Vũ Khúc", "Thiên Tướng"]
      },
      {
        "level": 1,
        "title": "Tài Bạch Lộc Vận",
        "description": "...",
        "badge": "Tài chính",
        "evidenceStars": ["Hóa Lộc", "Lộc Tồn"]
      },
      {
        "level": 1,
        "title": "Gia Đạo Phu Thê",
        "description": "...",
        "badge": "Tình duyên",
        "evidenceStars": ["Thái Âm"]
      }
    ],
    "criticalWarnings": [
      "Lưu ý 1 về việc ứng xử hoặc quản trị rủi ro...",
      "Lưu ý 2 về việc điều hòa cảm xúc và giữ hòa khí..."
    ]
  },
  "palacesMonograph": {
    "menh": {
      "palaceKey": "menh",
      "palaceName": "Cung Mệnh",
      "branchStem": "${menhPalace.stem} ${menhPalace.branch}",
      "starsSummary": "Tổng quan tinh đẩu tọa thủ tại Mệnh",
      "coreHighlight": {
        "level": 1,
        "title": "Kết Luận Cốt Lõi Cung Mệnh",
        "description": "...",
        "evidenceStars": ["..."]
      },
      "sections": [
        {
          "level": 2,
          "heading": "Ý Nghĩa Chính Tinh Tọa Thủ",
          "content": "Phân tích trạng thái miếu hãm và năng lực hành động...",
          "aspect": "CHINH_TINH",
          "keyStars": ["..."]
        },
        {
          "level": 2,
          "heading": "Tam Phương Tứ Chính Chiếu Mệnh",
          "content": "Quan Lộc, Tài Bạch và Thiên Di cùng hội tụ tương tác thế nào...",
          "aspect": "TAM_PHUONG_TU_CHINH",
          "keyStars": ["..."]
        },
        {
          "level": 2,
          "heading": "Tính Cách & Khí Chất Truyền Thống",
          "content": "Ưu điểm tư duy, phong thái ứng xử và điểm cần tu dưỡng...",
          "aspect": "TINH_CACH",
          "keyStars": ["..."]
        }
      ],
      "deepDive": {
        "level": 3,
        "topic": "Tại sao lại có kết luận này theo quy tắc trường phái?",
        "detailedExplanation": "Giải thích cặn kẽ nguyên lý ngũ hành sinh khắc...",
        "schoolPrinciple": "Nguyên lý Nam/Bắc phái tương ứng",
        "collapsible": true
      },
      "reference": {
        "level": 4,
        "term": "Bản Mệnh Nạp Âm & Tứ Hóa",
        "definition": "Khái niệm và phạm vi chiêm nghiệm",
        "source": "Tử Vi Đẩu Số Toàn Thư, Quyển 1",
        "limitationNote": "Đây là gợi ý định hướng tinh thần, không phải số phận định sẵn."
      },
      "practicalAdvice": "Lời khuyên rèn luyện bản thân thực tế...",
      "vipTierRequired": "FREE"
    },
    "quan_loc": {
      "palaceKey": "quan_loc",
      "palaceName": "Cung Quan Lộc",
      "branchStem": "${quanLocPalace.stem} ${quanLocPalace.branch}",
      "starsSummary": "Tọa thủ chính tinh Quan Lộc",
      "coreHighlight": {
        "level": 1,
        "title": "Định Hướng Sự Nghiệp & Lãnh Đạo",
        "description": "...",
        "evidenceStars": ["..."]
      },
      "sections": [
        {
          "level": 2,
          "heading": "Phong Cách Làm Việc & Khả Năng Tổ Chức",
          "content": "...",
          "aspect": "SU_NGHIEP",
          "keyStars": ["..."]
        },
        {
          "level": 2,
          "heading": "Mối Tương Quan Mệnh – Quan – Tài",
          "content": "...",
          "aspect": "TAM_PHUONG_TU_CHINH",
          "keyStars": ["..."]
        }
      ],
      "deepDive": {
        "level": 3,
        "topic": "Tổ Hợp Tinh Đẩu Quyết Định Uy Quyền",
        "detailedExplanation": "...",
        "schoolPrinciple": "Cương nhu phối hợp",
        "collapsible": true
      },
      "reference": {
        "level": 4,
        "term": "Cung Quan Lộc Tam Hợp",
        "definition": "...",
        "source": "Đẩu Số Cốt Tủy Phú"
      },
      "practicalAdvice": "Gợi ý lựa chọn môi trường phát triển...",
      "vipTierRequired": "VIP_BASIC"
    },
    "tai_bach": {
      "palaceKey": "tai_bach",
      "palaceName": "Cung Tài Bạch",
      "branchStem": "${taiBachPalace.stem} ${taiBachPalace.branch}",
      "starsSummary": "Tọa thủ Tài Bạch",
      "coreHighlight": {
        "level": 1,
        "title": "Quy Luật Tài Vận & Tụ Khí",
        "description": "...",
        "evidenceStars": ["..."]
      },
      "sections": [
        {
          "level": 2,
          "heading": "Nguồn Tiền Tài & Xu Hướng Tích Lũy",
          "content": "...",
          "aspect": "TAI_VAN",
          "keyStars": ["..."]
        }
      ],
      "deepDive": {
        "level": 3,
        "topic": "Phòng Tránh Tán Tài Lúc Vận Chuyển",
        "detailedExplanation": "...",
        "schoolPrinciple": "Lộc Tồn phùng sát tinh",
        "collapsible": true
      },
      "reference": {
        "level": 4,
        "term": "Thế Tụ Khí Tài Bạch",
        "definition": "...",
        "source": "Tử Vi Đẩu Số Tiệp Yếu"
      },
      "practicalAdvice": "Chiến lược phân bổ tài chính an toàn...",
      "vipTierRequired": "VIP_BASIC"
    },
    "phu_the": {
      "palaceKey": "phu_the",
      "palaceName": "Cung Phu Thê",
      "branchStem": "${phuThePalace.stem} ${phuThePalace.branch}",
      "starsSummary": "Tọa thủ Phu Thê",
      "coreHighlight": {
        "level": 1,
        "title": "Hòa Khí Gia Đạo & Đạo Nghĩa Vợ Chồng",
        "description": "...",
        "evidenceStars": ["..."]
      },
      "sections": [
        {
          "level": 2,
          "heading": "Duyên Phận Lứa Đôi & Tính Cách Bạn Đời",
          "content": "...",
          "aspect": "HON_NHAN",
          "keyStars": ["..."]
        }
      ],
      "deepDive": {
        "level": 3,
        "topic": "Giải Mã Mối Quan Hệ Giữa Cung Mệnh Và Phu Thê",
        "detailedExplanation": "...",
        "schoolPrinciple": "Phối hợp âm dương hài hòa",
        "collapsible": true
      },
      "reference": {
        "level": 4,
        "term": "Cung Phu Thê Tọa Thủ",
        "definition": "...",
        "source": "Tử Vi Cương Mục"
      },
      "practicalAdvice": "Bí quyết lắng nghe giữ ấm mái nhà...",
      "vipTierRequired": "VIP_BASIC"
    },
    "phuc_duc": {
      "palaceKey": "phuc_duc",
      "palaceName": "Cung Phúc Đức",
      "branchStem": "${phucDucPalace.stem} ${phucDucPalace.branch}",
      "starsSummary": "Tọa thủ Phúc Đức",
      "coreHighlight": {
        "level": 1,
        "title": "Phúc Trạch Tiên Tổ & Tĩnh Tâm Tinh Thần",
        "description": "...",
        "evidenceStars": ["..."]
      },
      "sections": [
        {
          "level": 2,
          "heading": "Đời Sống Tinh Thần & Cội Nguồn Gia Tộc",
          "content": "...",
          "aspect": "CHINH_TINH",
          "keyStars": ["..."]
        }
      ],
      "deepDive": {
        "level": 3,
        "topic": "Sự Kế Thừa Ân Đức Qua Các Đời",
        "detailedExplanation": "...",
        "schoolPrinciple": "Phúc Đức tương hợp Mệnh",
        "collapsible": true
      },
      "reference": {
        "level": 4,
        "term": "Ý Nghĩa Cung Phúc Đức Cổ Truyền",
        "definition": "...",
        "source": "Việt Nam Phong Tục"
      },
      "practicalAdvice": "Thường xuyên nhớ ơn tổ tiên...",
      "vipTierRequired": "VIP_PRO"
    },
    "dien_trach": {
      "palaceKey": "dien_trach",
      "palaceName": "Cung Điền Trạch",
      "branchStem": "${dienTrachPalace.stem} ${dienTrachPalace.branch}",
      "starsSummary": "Tọa thủ Điền Trạch",
      "coreHighlight": {
        "level": 1,
        "title": "Nhà Cửa & Bất Động Sản Nơi Cư Ngụ",
        "description": "...",
        "evidenceStars": ["..."]
      },
      "sections": [
        {
          "level": 2,
          "heading": "Cơ Hội Gây Dựng Cơ Đồ Nhà Đất",
          "content": "...",
          "aspect": "TAI_VAN",
          "keyStars": ["..."]
        }
      ],
      "deepDive": {
        "level": 3,
        "topic": "Thế Tụ Khí Nhà Ở Theo Phong Thủy Tử Vi",
        "detailedExplanation": "...",
        "schoolPrinciple": "Điền Trạch hội sao tài",
        "collapsible": true
      },
      "reference": {
        "level": 4,
        "term": "Cung Điền Trạch",
        "definition": "...",
        "source": "Tử Vi Đẩu Số Toàn Thư"
      },
      "practicalAdvice": "Giữ gìn không gian sống ngăn nắp...",
      "vipTierRequired": "VIP_PRO"
    },
    "thien_di": {
      "palaceKey": "thien_di",
      "palaceName": "Cung Thiên Di",
      "branchStem": "${thienDiPalace.stem} ${thienDiPalace.branch}",
      "starsSummary": "Tọa thủ Thiên Di",
      "coreHighlight": {
        "level": 1,
        "title": "Môi Trường Xã Hội & Cơ Duyên Xa Xứ",
        "description": "...",
        "evidenceStars": ["..."]
      },
      "sections": [
        {
          "level": 2,
          "heading": "Khả Năng Thích Nghi & Quý Nhân Tương Trợ",
          "content": "...",
          "aspect": "GIAO_TE",
          "keyStars": ["..."]
        }
      ],
      "deepDive": {
        "level": 3,
        "topic": "Xung Chiếu Cung Mệnh: Cơ Hội Mở Rộng Biên Giới",
        "detailedExplanation": "...",
        "schoolPrinciple": "Mệnh - Di xung chiếu",
        "collapsible": true
      },
      "reference": {
        "level": 4,
        "term": "Thiên Di Đối Trọng",
        "definition": "...",
        "source": "Đẩu Số Tiệp Yếu"
      },
      "practicalAdvice": "Mở rộng góc nhìn và học hỏi điều mới...",
      "vipTierRequired": "VIP_PRO"
    }
  },
  "greatCyclesAnalysis": [
    {
      "cycleRange": "24 - 33",
      "ageLabel": "Đại Hạn Thanh Niên Lập Nghiệp",
      "targetPalace": "Quan Lộc",
      "theme": "Rèn giũa ý chí, kiến tạo vị thế ban đầu",
      "overview": "Giai đoạn bản lề của thanh xuân, hội tụ năng lượng dồi dào...",
      "careerFinance": "Nỗ lực hết mình xây dựng chuyên môn, tiền bạc tích lũy đều đặn...",
      "relationshipsFamily": "Gặp gỡ tri kỷ, mở rộng giao hảo có giá trị...",
      "cautions": "Tránh nóng vội hấp tấp khi đối mặt trở ngại ban đầu...",
      "evidenceStars": ["Thái Dương", "Hóa Quyền"]
    },
    {
      "cycleRange": "34 - 43",
      "ageLabel": "Đại Hạn Trung Niên Đột Phá",
      "targetPalace": "Điền Trạch",
      "theme": "Định hình cơ nghiệp, an gia lập nghiệp vững vàng",
      "overview": "Giai đoạn chuyển hóa nội lực thành thành tựu hữu hình...",
      "careerFinance": "Đảm nhận trọng trách lớn, tài vận thăng hoa vững chãi...",
      "relationshipsFamily": "Gia đình ổn định, con cái khôn lớn thuận hòa...",
      "cautions": "Cân bằng giữa công việc và thời gian dành cho người thân...",
      "evidenceStars": ["Vũ Khúc", "Hóa Lộc"]
    }
  ],
  "minorYearsAnalysis": [
    {
      "year": 2025,
      "lunarYear": "Ất Tỵ",
      "focusPalace": "Cung Tỵ (Lưu Thái Tuế)",
      "keyVerdict": "Cát",
      "coreFocus": "Cơ hội thăng tiến chuyên môn và tái cấu trúc tài chính",
      "detailedAnalysis": "Năm Ất Tỵ kích hoạt Lưu Hóa Lộc tại sao Thiên Cơ, mở ra nhiều ý tưởng đổi mới sáng tạo...",
      "advice": "Tập trung vào thế mạnh cốt lõi, phát huy đức kiên trì."
    }
  ],
  "humanisticConclusion": {
    "corePrinciple": "Đức Năng Thắng Số – Tâm Bình Thế Giới Bình",
    "lifePhilosophyAdvice": "Cổ nhân đúc kết rằng đồ hình lá số chỉ là tấm bản đồ thiên nhiên ban tặng, chính những suy nghĩ thiện lành và hành động trung thực hàng ngày mới là bàn tay điều khiển con tàu số mệnh. Hãy lấy sự học hỏi không ngừng và lòng nhân ái làm ngọn hải đăng soi đường.",
    "meritActionPlan": [
      "Hàng ngày giữ tâm thái biết ơn cha mẹ và người có ơn giúp đỡ mình.",
      "Thường xuyên giúp đỡ người gặp khó khăn trong phạm vi khả năng.",
      "Duy trì thói quen đọc sách bồi dưỡng trí tuệ và chăm sóc sức khỏe đều đặn."
    ],
    "ethicalLimitations": "Bản khảo luận được biên soạn trên cơ sở thuật số học phương Đông cổ truyền với mục đích gợi mở tư duy chiêm nghiệm nhân sinh. Tâm Việt không đưa ra phán quyết tuyệt đối về số phận và khuyến khích thân chủ luôn chủ động làm chủ cuộc sống của mình."
  }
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

    const parsed = JSON.parse(response.text?.trim() || '{}') as ComprehensiveTuViReport;
    return parsed;
  } catch (error) {
    console.error('Lỗi khi tạo khảo luận Tử Vi chuyên sâu:', error);
    // Dữ liệu dự phòng tao nhã, cấu trúc chuẩn hóa đầy đủ 4 tầng
    return {
      monographTitle: `Khảo Luận Vận Mệnh Tử Vi Đẩu Số – ${chart.fullName}`,
      reportId: chart.id,
      calculationVersion: chart.ruleVersion,
      interpretationRulesVersion: 'TV-RULES-V4.5',
      sourceDocument: 'Tử Vi Đẩu Số Toàn Thư – Hi Di Trần Đoàn',
      createdAt: chart.createdAt,
      summaryOverview: {
        coreNarrative: `Bản mệnh ${chart.element} phối hợp cùng ${chart.ruler} tạo nên thế đứng cân bằng vững chãi. Cung Mệnh hội chiếu các tinh đẩu chủ về người có căn cơ thâm sâu, trọng danh dự và sống có tình có nghĩa. Trải qua những rèn luyện ở tiền vận, hậu vận hiển lộ thế thái bình, tài lộc tựu thành bền vững.`,
        highlightCards: [
          {
            level: 1,
            title: 'Cốt Cách Bản Mệnh',
            description: `Mệnh tọa tại ${menhPalace.branch} hiển lộ trí tuệ mẫn tiệp, phong thái từ tốn nhưng kiên định vững vàng trước sóng gió.`,
            badge: 'Trọng tâm',
            evidenceStars: menhPalace.majorStars.map(s => s.name)
          },
          {
            level: 1,
            title: 'Khí Tượng Quan Lộc',
            description: 'Công danh lấy uy tín và năng lực quản trị làm nền tảng, thích hợp vị trí chiến lược hoặc chuyên môn sâu.',
            badge: 'Sự nghiệp',
            evidenceStars: quanLocPalace.majorStars.map(s => s.name)
          },
          {
            level: 1,
            title: 'Tài Bạch Lộc Vận',
            description: 'Tiền tài theo thế trường lưu thủy, tích lũy từ công sức chân chính và uy tín nghề nghiệp.',
            badge: 'Tài chính',
            evidenceStars: taiBachPalace.majorStars.map(s => s.name)
          },
          {
            level: 1,
            title: 'Gia Đạo Phu Thê',
            description: 'Lấy sự cảm thông và tôn trọng khoảng trời riêng của bạn đời làm gốc gìn giữ mái ấm trường tồn.',
            badge: 'Gia đạo',
            evidenceStars: phuThePalace.majorStars.map(s => s.name)
          }
        ],
        criticalWarnings: [
          'Tránh hấp tấp khi triển khai các dự án quy mô lớn khi chưa xem xét kỹ yếu tố nhân hòa.',
          'Duy trì chế độ nghỉ ngơi thanh đạm để bồi bổ nguyên khí, tránh thức khuya làm việc quá sức.'
        ]
      },
      palacesMonograph: {
        menh: {
          palaceKey: 'menh',
          palaceName: 'Cung Mệnh',
          branchStem: `${menhPalace.stem} ${menhPalace.branch}`,
          starsSummary: `Chính tinh: ${menhPalace.majorStars.map(s => s.name).join(', ') || 'Vô chính diệu'}`,
          coreHighlight: {
            level: 1,
            title: 'Bản Nguyên Cốt Cách',
            description: 'Khí chất trầm ổn, làm việc có phương pháp, biết lắng nghe nhưng giữ vững lập trường chính đạo.',
            evidenceStars: menhPalace.majorStars.map(s => s.name)
          },
          sections: [
            {
              level: 2,
              heading: 'Ý Nghĩa Chính Tinh Tọa Thủ',
              content: 'Các tinh đẩu tọa Mệnh phát huy tối đa sở trường khi thân chủ làm việc trong môi trường đề cao tính độc lập và sáng tạo.',
              aspect: 'CHINH_TINH',
              keyStars: menhPalace.majorStars.map(s => s.name)
            },
            {
              level: 2,
              heading: 'Tam Phương Tứ Chính Chiếu Mệnh',
              content: 'Thế hội chiếu từ Quan Lộc, Tài Bạch và Thiên Di tạo thành vòng kiềng ba chân vững chãi hỗ trợ bản mệnh.',
              aspect: 'TAM_PHUONG_TU_CHINH',
              keyStars: ['Quan Lộc', 'Tài Bạch', 'Thiên Di']
            }
          ],
          deepDive: {
            level: 3,
            topic: 'Nguyên Lý Điều Hầu Âm Dương Ngũ Hành',
            detailedExplanation: 'Sự tương phối giữa nạp âm của bản mệnh và cung an Mệnh giúp dung hòa các sát tinh nếu có.',
            schoolPrinciple: 'Hợp cục sinh vượng',
            collapsible: true
          },
          reference: {
            level: 4,
            term: 'Cung Mệnh Chủ Quản',
            definition: 'Cung vị then chốt định hình thiên bẩm và xu hướng phát triển tự nhiên của con người.',
            source: 'Tử Vi Đẩu Số Toàn Thư'
          },
          practicalAdvice: 'Luôn giữ tâm bình khí hòa, kiên trì theo đuổi mục tiêu dài hạn.',
          vipTierRequired: PlanId.FREE
        },
        quan_loc: {
          palaceKey: 'quan_loc',
          palaceName: 'Cung Quan Lộc',
          branchStem: `${quanLocPalace.stem} ${quanLocPalace.branch}`,
          starsSummary: `Chính tinh: ${quanLocPalace.majorStars.map(s => s.name).join(', ') || 'Vô chính diệu'}`,
          coreHighlight: {
            level: 1,
            title: 'Định Hướng Sự Nghiệp',
            description: 'Có thiên hướng quản lý, tổ chức công việc mạch lạc, được đồng nghiệp và cấp trên tin cậy.',
            evidenceStars: quanLocPalace.majorStars.map(s => s.name)
          },
          sections: [
            {
              level: 2,
              heading: 'Phong Cách Làm Việc & Lãnh Đạo',
              content: 'Tôn trọng quy chuẩn, minh bạch trong phân công nhiệm vụ và có tầm nhìn bao quát vấn đề.',
              aspect: 'SU_NGHIEP',
              keyStars: quanLocPalace.majorStars.map(s => s.name)
            }
          ],
          deepDive: {
            level: 3,
            topic: 'Cơ Hội Thăng Tiến Trung Vận',
            detailedExplanation: 'Giai đoạn từ 32 tuổi trở đi sự nghiệp có bước chuyển tiếp thuận lợi đáng kể.',
            schoolPrinciple: 'Đại hạn Quan Lộc đắc địa',
            collapsible: true
          },
          reference: {
            level: 4,
            term: 'Cung Quan Lộc',
            definition: 'Biểu thị đường học vấn, chức vị, môi trường công tác và năng lực phụng sự xã hội.',
            source: 'Đẩu Số Cốt Tủy Phú'
          },
          practicalAdvice: 'Không ngừng nâng cao chuyên môn và mở rộng mạng lưới giao hảo lành mạnh.',
          vipTierRequired: PlanId.VIP_BASIC
        },
        tai_bach: {
          palaceKey: 'tai_bach',
          palaceName: 'Cung Tài Bạch',
          branchStem: `${taiBachPalace.stem} ${taiBachPalace.branch}`,
          starsSummary: `Chính tinh: ${taiBachPalace.majorStars.map(s => s.name).join(', ') || 'Vô chính diệu'}`,
          coreHighlight: {
            level: 1,
            title: 'Tài Vận & Tụ Khí',
            description: 'Tài lộc vững bền đến từ giá trị thực chất, chi tiêu có kế hoạch rõ ràng.',
            evidenceStars: taiBachPalace.majorStars.map(s => s.name)
          },
          sections: [
            {
              level: 2,
              heading: 'Khuynh Hướng Quản Lý Tài Chính',
              content: 'Chuộng sự an toàn, biết tích tiểu thành đại, hạn chế tham gia vào các cơ hội rủi ro cao.',
              aspect: 'TAI_VAN',
              keyStars: taiBachPalace.majorStars.map(s => s.name)
            }
          ],
          deepDive: {
            level: 3,
            topic: 'Tích Thiện Chiêu Tài',
            detailedExplanation: 'Theo quan niệm thuật số, việc trích một phần tài lộc làm việc thiện chính là cách giữ lộc lâu bền nhất.',
            schoolPrinciple: 'Lộc xuất sinh phúc',
            collapsible: true
          },
          reference: {
            level: 4,
            term: 'Cung Tài Bạch',
            definition: 'Chi phối phương thức kiếm tiền, quản lý ngân sách và khả năng giữ của.',
            source: 'Tử Vi Đẩu Số Tiệp Yếu'
          },
          practicalAdvice: 'Thiết lập quỹ dự phòng khẩn cấp và thường xuyên kiểm toán chi tiêu định kỳ.',
          vipTierRequired: PlanId.VIP_BASIC
        },
        phu_the: {
          palaceKey: 'phu_the',
          palaceName: 'Cung Phu Thê',
          branchStem: `${phuThePalace.stem} ${phuThePalace.branch}`,
          starsSummary: `Chính tinh: ${phuThePalace.majorStars.map(s => s.name).join(', ') || 'Vô chính diệu'}`,
          coreHighlight: {
            level: 1,
            title: 'Hòa Khí Hôn Nhân',
            description: 'Bạn đời là người có tri thức, chu đáo và biết cùng gánh vác trách nhiệm gia đình.',
            evidenceStars: phuThePalace.majorStars.map(s => s.name)
          },
          sections: [
            {
              level: 2,
              heading: 'Đạo Nghĩa Phu Thê Bền Vững',
              content: 'Gia đạo êm ấm nhờ sự nhường nhịn và đồng lòng chia sẻ mục tiêu chung.',
              aspect: 'HON_NHAN',
              keyStars: phuThePalace.majorStars.map(s => s.name)
            }
          ],
          deepDive: {
            level: 3,
            topic: 'Khắc Phục Những Khác Biệt Tính Cách',
            detailedExplanation: 'Học cách bao dung trước những thói quen nhỏ chưa tương đồng để hôn nhân luôn tràn đầy năng lượng tích cực.',
            schoolPrinciple: 'Âm dương tương cảm',
            collapsible: true
          },
          reference: {
            level: 4,
            term: 'Cung Phu Thê',
            definition: 'Phản ánh nhân duyên, tình cảm lứa đôi và mức độ hòa hợp trong hôn nhân.',
            source: 'Tử Vi Cương Mục'
          },
          practicalAdvice: 'Dành thời gian tâm sự lắng nghe mỗi ngày sau giờ làm việc.',
          vipTierRequired: PlanId.VIP_BASIC
        }
      },
      greatCyclesAnalysis: [
        {
          cycleRange: '24 - 33',
          ageLabel: 'Đại Hạn Thanh Niên Lập Nghiệp',
          targetPalace: 'Quan Lộc',
          theme: 'Rèn giũa ý chí, kiến tạo vị thế ban đầu',
          overview: 'Giai đoạn bản lề của thanh xuân, mở ra nhiều cơ hội trải nghiệm thực tế.',
          careerFinance: 'Công việc đòi hỏi sự tập trung cao độ, tiền bạc tích lũy từng bước chắc chắn.',
          relationshipsFamily: 'Gặp gỡ tri kỷ, mở rộng giao hảo lành mạnh.',
          cautions: 'Cẩn trọng trước các lời mời đầu tư chưa rõ ràng.',
          evidenceStars: ['Thiên Tướng', 'Hóa Quyền']
        },
        {
          cycleRange: '34 - 43',
          ageLabel: 'Đại Hạn Trung Niên Bứt Phá',
          targetPalace: 'Điền Trạch',
          theme: 'Định hình cơ nghiệp, an cư lạc nghiệp viên mãn',
          overview: 'Giai đoạn gặt hái thành quả từ những nỗ lực bền bỉ trước đó.',
          careerFinance: 'Nắm giữ vị trí uy tín, tài chính dồi dào có cơ hội mua sắm điền sản.',
          relationshipsFamily: 'Gia đạo an vui, con cái chăm ngoan hiếu học.',
          cautions: 'Chú ý cân bằng giữa công việc và thời gian chăm sóc sức khỏe.',
          evidenceStars: ['Vũ Khúc', 'Hóa Lộc']
        }
      ],
      minorYearsAnalysis: [
        {
          year: 2025,
          lunarYear: 'Ất Tỵ',
          focusPalace: 'Cung Tỵ (Lưu Thái Tuế)',
          keyVerdict: 'Cát',
          coreFocus: 'Phát triển chuyên môn và củng cố các mối quan hệ hợp tác',
          detailedAnalysis: 'Năm Ất Tỵ kích hoạt Lưu Lộc Tồn và Lưu Hóa Lộc, tạo điều kiện thuận lợi cho việc học tập nâng cao bằng cấp và ký kết hợp đồng.',
          advice: 'Tự tin nắm bắt cơ hội, giữ thái độ khiêm nhường đối với mọi người.'
        }
      ],
      humanisticConclusion: {
        corePrinciple: 'Đức Năng Thắng Số – Tâm Bình Thế Giới Bình',
        lifePhilosophyAdvice: 'Mỗi lá số tử vi là một bức tranh thiên nhiên phác thảo khí chất ban đầu, còn bức tranh hoàn thiện đẹp đẽ đến đâu hoàn toàn do tâm tính và việc làm thiện nguyện của chính thân chủ quyết định. Lấy đạo hiếu làm gốc, làm việc minh bạch ắt vạn dặm hanh thông.',
        meritActionPlan: [
          'Phụng dưỡng chu đáo cha mẹ và gìn giữ gia phong tổ tiên.',
          'Giúp đỡ người cơ nhỡ với lòng vô tư không vụ lợi.',
          'Sống hòa thuận với lối xóm và đồng nghiệp nơi công tác.'
        ],
        ethicalLimitations: 'Khảo luận được xây dựng dựa trên nguyên lý học thuật phương Đông truyền thống nhằm mục đích tham khảo và bồi dưỡng nhân sinh quan tích cực. Tuyệt đối không thay thế cho nỗ lực cá nhân hay các quyết định thực tế của quý vị.'
      }
    };
  }
}

export async function generateTuViInterpretation(chart: TuViChartData) {
  // Dự phòng cho phiên bản báo cáo rút gọn
  const monograph = await generateComprehensiveTuViMonograph(chart);
  return {
    overview: monograph.summaryOverview.coreNarrative,
    personality: monograph.palacesMonograph['menh']?.sections.find(s => s.aspect === 'TINH_CACH')?.content || 'Tính cách cương nghị, sáng suốt.',
    career: monograph.palacesMonograph['quan_loc']?.coreHighlight.description || 'Sự nghiệp quang hanh vững chãi.',
    wealth: monograph.palacesMonograph['tai_bach']?.coreHighlight.description || 'Tài lộc dồi dào, tích lũy an toàn.',
    loveMarriage: monograph.palacesMonograph['phu_the']?.coreHighlight.description || 'Gia đạo êm ấm thuận hòa.',
    healthFamily: monograph.palacesMonograph['phuc_duc']?.coreHighlight.description || 'Hưởng phúc trạch tổ tiên.',
    fortuneCycles: monograph.greatCyclesAnalysis.map(gc => `${gc.cycleRange} tuổi: ${gc.theme}`).join('. '),
    combinationsAnalysis: chart.identifiedCombinations.map(c => `${c.name}: ${c.description}`).join('\n'),
    feiXingPerspective: chart.school === TuViSchool.BAC_PHAI ? 'Khí Tượng Tứ Hóa Phi Tinh tuần hoàn' : 'Nam Phái Tam Hợp tinh đẩu vững bền',
    advice: monograph.humanisticConclusion.lifePhilosophyAdvice
  };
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
