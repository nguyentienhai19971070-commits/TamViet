import { PlanId, PricingPlan, UserProfile, VanKhanItem, EncyclopediaArticle, FamilyMember, Gender } from '../types';

export const DEFAULT_PLANS: PricingPlan[] = [
  {
    id: PlanId.VIP_BASIC,
    name: 'VIP Cơ Bản',
    monthlyPrice: 79000,
    annualPrice: 474000,
    features: [
      '3 báo cáo tử vi chuyên sâu / tháng',
      '1 lượt phân tích không gian sống / tháng',
      '10 câu hỏi chuyên sâu / tháng',
      '15 phút nghe thuyết minh / tháng',
      'Lưu trữ hồ sơ cá nhân cơ bản',
      'Truy cập thư viện bách khoa & văn khấn'
    ],
    limits: {
      astrologyReports: 3,
      fengShuiAnalyses: 1,
      detailedQuestions: 10,
      audioMinutes: 15,
      pdfExport: false,
      prioritySupport: false
    }
  },
  {
    id: PlanId.VIP_PRO,
    name: 'VIP Nâng Cao',
    monthlyPrice: 159000,
    annualPrice: 954000,
    highlight: true,
    features: [
      '8 báo cáo tử vi chuyên sâu / tháng',
      '4 lượt phân tích không gian sống / tháng',
      '40 câu hỏi chuyên sâu / tháng',
      '60 phút nghe thuyết minh / tháng',
      'Xuất báo cáo PDF trang trọng',
      'Lưu trữ không giới hạn hồ sơ gia đình',
      'Ưu tiên giải đáp chuyên đề'
    ],
    limits: {
      astrologyReports: 8,
      fengShuiAnalyses: 4,
      detailedQuestions: 40,
      audioMinutes: 60,
      pdfExport: true,
      prioritySupport: true
    }
  },
  {
    id: PlanId.VIP_ELITE,
    name: 'VIP Cao Cấp',
    monthlyPrice: 299000,
    annualPrice: 1794000,
    features: [
      '20 báo cáo tử vi chuyên sâu / tháng',
      '10 lượt phân tích không gian sống / tháng',
      '100 câu hỏi chuyên sâu / tháng',
      '150 phút nghe thuyết minh / tháng',
      'Phân tích đa góc độ & mặt bằng phong thủy',
      'Tải toàn bộ tài liệu & Báo cáo PDF cao cấp',
      'Gia phả số dòng họ không giới hạn thế hệ',
      'Hỗ trợ đặc quyền từ ban cố vấn'
    ],
    limits: {
      astrologyReports: 20,
      fengShuiAnalyses: 10,
      detailedQuestions: 100,
      audioMinutes: 150,
      pdfExport: true,
      prioritySupport: true
    }
  }
];

export const INITIAL_USER: UserProfile = {
  id: 'USER_8888',
  name: 'Nguyễn Văn An',
  email: 'nguyenvanan.tamviet@gmail.com',
  role: 'user',
  planId: PlanId.VIP_PRO,
  billingCycle: 'yearly',
  planExpiresAt: '2026-03-31',
  usage: {
    astrologyReports: 3,
    maxAstrologyReports: 8,
    fengShuiAnalyses: 1,
    maxFengShuiAnalyses: 4,
    detailedQuestions: 12,
    maxDetailedQuestions: 40,
    audioMinutes: 18,
    maxAudioMinutes: 60
  }
};

export const INITIAL_PRAYERS: VanKhanItem[] = [
  {
    id: 'vk-1',
    title: 'Văn Khấn Mùng Một và Ngày Rằm Hàng Tháng',
    category: 'Gia Tiên & Thần Linh',
    meaning: 'Cầu bình an, gia đạo thuận hòa, bày tỏ lòng thành kính với các đấng bề trên và tổ tiên vào sóc vọng.',
    occasion: 'Ngày mùng 1 và ngày 15 âm lịch hàng tháng',
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy ngài Bản cảnh Thành Hoàng, ngài Bản xứ Thổ địa, ngài Bản gia Táo quân cùng chư vị Tôn thần.
Con kính lạy Tổ tiên, Hiển khảo, Hiển tỷ, chư vị Hương linh nội ngoại họ {HO_TEN_CHU}.

Tín chủ (chúng) con là: {TIN_CHU}
Ngụ tại: {DIA_CHI}

Hôm nay là ngày {NGAY_LE}, gặp tiết sóc vọng, tín chủ con cảm nghĩ ơn trời đất, cù lao tiên tổ, thành tâm sắm lễ, hương hoa trà quả, kim ngân vật phẩm, thắp nén tâm hương dâng lên trước án.

Chúng con kính mời: Ngài Bản cảnh Thành Hoàng Chư vị Đại Vương, ngài Bản xứ Thần linh Thổ địa, ngài Bản gia Táo quân, Ngũ phương, Long Mạch, Tài thần. Cúi xin các ngài giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.

Chúng con kính mời các cụ Tổ Khảo, Tổ Tỷ, chư vị Hương linh gia tiên nội ngoại họ {HO_TEN_CHU}, cúi xin thương xót con cháu, linh thiêng hiện về, chứng giám tâm thành, thụ hưởng lễ vật.

Tín chủ con lại kính mời chư vị Tiền chủ, Hậu chủ ngụ tại đất này, đồng lâm án tiền, đồng lai hâm hưởng.
Cúi xin chư vị phù hộ độ trì cho toàn thể gia quyến chúng con: già trẻ bình an, tứ thời không hạn ách, tám tiết hưởng thái bình, công việc hanh thông, sở nguyện tòng tâm.

Lòng thành kính cẩn, lễ bạc tâm thành, trước án kính lễ, cúi xin chứng giám phù hộ độ trì.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
    notes: 'Chuẩn bị mâm lễ thanh tịnh gồm hoa tươi, quả ngọt, chén nước trong, nén hương trầm.'
  },
  {
    id: 'vk-2',
    title: 'Văn Khấn Ban Thần Tài – Thổ Địa Cầu Tài Lộc',
    category: 'Thần Tài & Kinh Doanh',
    meaning: 'Kính bái Thần Tài Triệu Công Minh và chư vị Thổ Thần phù hộ việc kinh doanh suôn sẻ, tài lộc dồi dào.',
    occasion: 'Mùng 10 tháng Giêng (Vía Thần Tài) hoặc mùng 1, ngày rằm và buổi sáng kinh doanh',
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.
Con kính lạy ngài Thần Tài vị tiền.
Con kính lạy các ngài Thần linh, Thổ địa cai quản trong xứ này.

Tín chủ con là: {TIN_CHU}
Cơ sở kinh doanh tại: {DIA_CHI}

Hôm nay là ngày {NGAY_LE}, tín chủ con thành tâm sắm sửa hương hoa trà quả, kim ngân lễ vật dâng trước án.
Chúng con kính mời ngài Thần Tài vị tiền, ngài Thổ Địa cai quản bàn thờ giáng lâm chứng giám, thụ hưởng lễ vật.

Cúi xin các ngài thương xót tín chủ, phù hộ độ trì cho công việc làm ăn buôn bán hanh thông, khách gần mang lại, khách xa mang về, buôn may bán đắt, tài vận hanh thông, gia đạo bình an, phúc lộc thịnh vượng.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
    notes: 'Giữ bàn thờ Thần Tài luôn sạch sẽ, thay chén nước và thắp hương thơm thanh nhã.'
  },
  {
    id: 'vk-3',
    title: 'Văn Khấn Ngày Giỗ Tổ Tiên (Chính Kỵ)',
    category: 'Gia Tiên & Hiếu Nghĩa',
    meaning: 'Tưởng nhớ công đức sinh thành dưỡng dục của ông bà, cha mẹ, tổ tiên đã khuất.',
    occasion: 'Ngày chính kỵ của người thân đã khuất',
    content: `Nam mô A Di Đà Phật! (3 lần, 3 lạy)

Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy ngài Đông Trù Tư Mệnh Táo phủ Thần Quân, Bản gia Thổ địa Long Mạch Tôn thần.
Con kính lạy chư gia Tổ Tiên nội ngoại họ {HO_TEN_CHU}.

Tín chủ con là: {TIN_CHU}
Cùng gia quyến ngụ tại: {DIA_CHI}

Hôm nay ngày {NGAY_LE}, chính là ngày kỵ nhật của hương linh {TEN_NGUOI_MAT}.
Thiết nghĩ vắng xa trần thế, cây cao bóng cả ơn sâu, mỗi độ ngày giỗ ngậm ngùi thương nhớ, lòng thành sắm sửa lễ vật cơm canh, phẩm vật thơm tho, dâng lên trước án.

Kính mời hương linh {TEN_NGUOI_MAT} giáng phó án tiền, chứng giám tấc dạ thảo thơm, thụ hưởng lễ vật, phù hộ độ trì cho con cháu bình an, vinh hiển, giữ gìn phúc ấm tông đường.

Nam mô A Di Đà Phật! (3 lần, 3 lạy)`,
    notes: 'Ngày giỗ là dịp con cháu quây quần tưởng nhớ công đức tiền nhân, nên dùng các món ăn truyền thống thanh đạm.'
  }
];

export const INITIAL_ARTICLES: EncyclopediaArticle[] = [
  {
    id: 'bk-1',
    title: 'Đạo Thờ Cúng Tổ Tiên – Cội Nguồn Tâm Linh Người Việt',
    category: 'Văn Hóa Gia Tộc',
    excerpt: 'Tục thờ cúng tổ tiên là sợi dây vô hình kết nối các thế hệ, là chuẩn mực đạo đức "Uống nước nhớ nguồn" của dân tộc.',
    readingTime: '6 phút',
    updatedAt: '12/03/2025',
    source: 'Việt Nam Phong Tục - Phan Kế Bính',
    content: `Trong tâm thức người Việt, tổ tiên dù đã khuất bóng nơi cõi vĩnh hằng nhưng vẫn luôn cận kề, dõi theo và phù trợ cho cháu con. Bàn thờ gia tiên luôn được đặt ở vị trí trang trọng nhất trong mỗi ngôi nhà: chính giữa gian nhà truyền thống hoặc tầng cao nhất tĩnh lặng nơi phố thị.

Mỗi nén nhang thắp lên là một nhịp cầu nối liền giữa hiện tại và cội nguồn. Vào ngày sóc vọng, giỗ tết hay những bước ngoặt lớn của đời người như cưới hỏi, thi cử, xây nhà, con cháu đều kính cẩn đứng trước án tiền khấn cáo tổ tiên. Đó không đơn thuần là tín ngưỡng cầu may, mà chính là sự tự soi chiếu lương tâm và lòng biết ơn trước đạo lý sinh thành.`
  },
  {
    id: 'bk-2',
    title: 'Tín Ngưỡng Thờ Mẫu Tam Phủ Tứ Phủ – Di Sản Văn Hóa Nhân Loại',
    category: 'Tín Ngưỡng Dân Gian',
    excerpt: 'Khám phá triết lý tôn vinh người Mẹ thiên nhiên và bản sắc văn hóa linh thiêng của Đạo Mẫu Việt Nam.',
    readingTime: '8 phút',
    updatedAt: '10/03/2025',
    source: 'Nghiên Cứu Tín Ngưỡng Dân Gian Viện Văn Hóa',
    content: `Tín ngưỡng Thờ Mẫu Tam phủ, Tứ phủ của người Việt đã được UNESCO vinh danh là Di sản văn hóa phi vật thể đại diện của nhân loại. Xuất phát từ lòng biết ơn Mẹ Đất, Mẹ Nước, Mẹ Rừng và Mẹ Trời che chở cho đời sống nông nghiệp lúa nước, Đạo Mẫu tôn vinh Thánh Mẫu Liễu Hạnh cùng các vị thần linh có công gìn giữ non sông.

Nghi lễ Lên đồng (Hầu bóng) kết hợp giữa âm nhạc Chầu văn réo rắt, trang phục cổ truyền rực rỡ và những vũ điệu thiêng, phản ánh khát vọng hướng thiện, cầu mong sức khỏe, bình an và mùa màng bội thu.`
  },
  {
    id: 'bk-3',
    title: 'Ý Nghĩa Ngũ Hành Nạp Âm Trong Thuật Số Cổ Truyền',
    category: 'Lý Thuyết Bát Tự & Tử Vi',
    excerpt: 'Hiểu đúng về 30 hoa giáp nạp âm để ứng dụng hòa hợp nhân sự, phong thủy và chiêm nghiệm cuộc đời.',
    readingTime: '5 phút',
    updatedAt: '05/03/2025',
    source: 'Chu Dịch & Dự Đoán Học Phương Đông',
    content: `Lục thập hoa giáp gồm 60 năm lặp lại một vòng can chi, trong đó cứ hai năm kế tiếp mang chung một nạp âm (ví dụ Giáp Tý - Ất Sửu là Hải Trung Kim). Khác với ngũ hành can chi đơn thuần, nạp âm diễn tả trạng thái cụ thể của vật chất và tính khí con người.

Ví như cùng là Hỏa, nhưng 'Lư Trung Hỏa' (lửa trong lò) cần Mộc nung nấu bền bỉ, còn 'Tích Lịch Hỏa' (lửa sấm sét) lại mang khí phách chớp nhoáng, quyết đoán. Việc chiêm nghiệm nạp âm giúp mỗi người thấu hiểu thiên hướng nội tâm, từ đó lựa chọn lối sống hòa hợp tự nhiên.`
  }
];

export const INITIAL_MEMBERS: FamilyMember[] = [
  // Thế hệ 1: Cụ Thủy Tổ & Cụ Bà
  {
    id: 'mem-1',
    fullName: 'Cụ Nguyễn Văn Khang',
    gender: Gender.MALE,
    generation: 1,
    relationship: 'Cụ Thủy Tổ (Đời 1)',
    branchName: 'Dòng Trưởng Chi 1',
    birthYear: '1910',
    deathYear: '1985',
    isDeceased: true,
    lunarMemorialDay: '12/03',
    burialPlace: 'Từ Đường Dòng Họ Nguyễn, Đồi Bạch Hổ, Làng Cổ Hà Tây',
    birthPlace: 'Hà Tây (nay là Hà Nội)',
    biography: 'Nhà nho mẫu mực, thấu triệt dịch học và y thuật. Có công khai phá ruộng đất, dựng từ đường và quy định gia quy hiếu học cho hậu thế.',
    avatarUrl: 'https://picsum.photos/id/1062/200/200',
    spouseId: 'mem-2',
    linkedPrayerId: 'vk-3'
  },
  {
    id: 'mem-2',
    fullName: 'Cụ Bà Trần Thị Nhàn',
    gender: Gender.FEMALE,
    generation: 1,
    relationship: 'Cụ Bà (Chính Thất)',
    branchName: 'Dòng Trưởng Chi 1',
    birthYear: '1915',
    deathYear: '1992',
    isDeceased: true,
    lunarMemorialDay: '08/09',
    burialPlace: 'Khu lăng mộ gia tộc, Làng Cổ Hà Tây',
    birthPlace: 'Ý Yên, Nam Định',
    biography: 'Đức hạnh đoan trang, tần tảo gánh vác việc họ việc làng thời tao loạn, phụng dưỡng mẹ chồng và dưỡng dục đàn con đỗ đạt.',
    avatarUrl: 'https://picsum.photos/id/1025/200/200',
    spouseId: 'mem-1',
    linkedPrayerId: 'vk-3'
  },

  // Thế hệ 2: Hai con trai (Chi trưởng & Chi thứ) cùng vợ
  {
    id: 'mem-3',
    fullName: 'Ông Nguyễn Văn Thành',
    gender: Gender.MALE,
    generation: 2,
    relationship: 'Ông Nội (Con Cả)',
    branchName: 'Chi Trưởng',
    birthYear: '1942',
    deathYear: '2019',
    isDeceased: true,
    lunarMemorialDay: '15/10',
    burialPlace: 'Nghĩa trang Nghĩa Đô, Cầu Giấy, Hà Nội',
    birthPlace: 'Hà Nội',
    biography: 'Kỹ sư cầu đường kỳ cựu, tham gia xây dựng tuyến đường huyết mạch. Hết lòng vì sự nghiệp giáo dục các cháu con.',
    avatarUrl: 'https://picsum.photos/id/1005/200/200',
    parentId: 'mem-1',
    spouseId: 'mem-4',
    linkedPrayerId: 'vk-3'
  },
  {
    id: 'mem-4',
    fullName: 'Bà Lê Thị Mai Lan',
    gender: Gender.FEMALE,
    generation: 2,
    relationship: 'Bà Nội',
    branchName: 'Chi Trưởng',
    birthYear: '1946',
    isDeceased: false,
    birthPlace: 'Bắc Ninh',
    biography: 'Nhà giáo ưu tú hưu trí. Hiện là cây cao bóng cả của đại gia đình, nắm giữ sổ sách gia phả và các nghi thức cổ truyền.',
    avatarUrl: 'https://picsum.photos/id/1027/200/200',
    spouseId: 'mem-3'
  },
  {
    id: 'mem-5',
    fullName: 'Ông Nguyễn Văn Thịnh',
    gender: Gender.MALE,
    generation: 2,
    relationship: 'Ông Chú (Con Thứ)',
    branchName: 'Chi Thứ Hai',
    birthYear: '1948',
    deathYear: '2021',
    isDeceased: true,
    lunarMemorialDay: '20/02',
    burialPlace: 'Lạc Hồng Viên, Hòa Bình',
    birthPlace: 'Hà Nội',
    biography: 'Đại tá quân đội, nguyên viện trưởng viện quân y. Trọn đời tận tụy vì sức khỏe nhân dân và cứu giúp bà con lối xóm.',
    avatarUrl: 'https://picsum.photos/id/64/200/200',
    parentId: 'mem-1',
    spouseId: 'mem-6',
    linkedPrayerId: 'vk-3'
  },
  {
    id: 'mem-6',
    fullName: 'Bà Phạm Minh Tâm',
    gender: Gender.FEMALE,
    generation: 2,
    relationship: 'Bà Thím',
    branchName: 'Chi Thứ Hai',
    birthYear: '1952',
    isDeceased: false,
    birthPlace: 'Hải Phòng',
    biography: 'Bác sĩ sản khoa giàu lòng nhân hậu, luôn đồng hành cùng các hoạt động từ thiện của dòng họ.',
    avatarUrl: 'https://picsum.photos/id/338/200/200',
    spouseId: 'mem-5'
  },

  // Thế hệ 3: Các con của Ông Thành & Ông Thịnh
  {
    id: 'mem-7',
    fullName: 'Bác Nguyễn Văn Dũng',
    gender: Gender.MALE,
    generation: 3,
    relationship: 'Bác Trưởng Tộc',
    branchName: 'Chi Trưởng',
    birthYear: '1970',
    isDeceased: false,
    birthPlace: 'Hà Nội',
    biography: 'Trưởng ban tế tự nhà thờ tộc, doanh nhân và người đứng đầu quỹ khuyến học khuyến tài Nguyễn gia.',
    avatarUrl: 'https://picsum.photos/id/342/200/200',
    parentId: 'mem-3',
    spouseId: 'mem-8'
  },
  {
    id: 'mem-8',
    fullName: 'Bác Gái Hoàng Thị Cúc',
    gender: Gender.FEMALE,
    generation: 3,
    relationship: 'Bác Gái',
    branchName: 'Chi Trưởng',
    birthYear: '1973',
    isDeceased: false,
    birthPlace: 'Hà Nội',
    biography: 'Đảm đang lo toan chu toàn lễ nghi cúng tế ngày giỗ tết của từ đường dòng họ.',
    avatarUrl: 'https://picsum.photos/id/349/200/200',
    spouseId: 'mem-7'
  },
  {
    id: 'mem-9',
    fullName: 'Chú Nguyễn Văn Hùng',
    gender: Gender.MALE,
    generation: 3,
    relationship: 'Chú Ruột',
    branchName: 'Chi Thứ Hai',
    birthYear: '1978',
    isDeceased: false,
    birthPlace: 'Hà Nội',
    biography: 'Kiến trúc sư cảnh quan, người trực tiếp thiết kế tôn tạo hoa viên và khuôn viên từ đường chi nhánh.',
    avatarUrl: 'https://picsum.photos/id/375/200/200',
    parentId: 'mem-5'
  },

  // Thế hệ 4: Thân chủ và thế hệ cháu chắt
  {
    id: 'mem-10',
    fullName: 'Nguyễn Văn An',
    gender: Gender.MALE,
    generation: 4,
    relationship: 'Thân Chủ (Đích Tôn)',
    branchName: 'Chi Trưởng',
    birthYear: '1996',
    isDeceased: false,
    birthPlace: 'Hà Nội',
    biography: 'Kỹ sư công nghệ, phụ trách số hóa toàn bộ phổ hệ gia tộc và bảo tồn kho tàng tư liệu văn hóa tâm linh.',
    avatarUrl: 'https://picsum.photos/id/447/200/200',
    parentId: 'mem-7',
    spouseId: 'mem-11'
  },
  {
    id: 'mem-11',
    fullName: 'Đỗ Thùy Trang',
    gender: Gender.FEMALE,
    generation: 4,
    relationship: 'Hiền Thê (Vợ Thân Chủ)',
    branchName: 'Chi Trưởng',
    birthYear: '1998',
    isDeceased: false,
    birthPlace: 'Hưng Yên',
    biography: 'Chuyên viên tài chính, hiền thục chu đáo, cùng chồng gìn giữ gia phong nền nếp.',
    avatarUrl: 'https://picsum.photos/id/646/200/200',
    spouseId: 'mem-10'
  },

  // Thế hệ 5: Chồi non gia tộc
  {
    id: 'mem-12',
    fullName: 'Nguyễn Khang Thịnh',
    gender: Gender.MALE,
    generation: 5,
    relationship: 'Con Trai (Đời thứ 5)',
    branchName: 'Chi Trưởng',
    birthYear: '2023',
    isDeceased: false,
    birthPlace: 'Hà Nội',
    biography: 'Hậu duệ nối dõi đời thứ 5, niềm hy vọng mới cho truyền thống hiếu học của gia tộc.',
    avatarUrl: 'https://picsum.photos/id/1066/200/200',
    parentId: 'mem-10'
  }
];
