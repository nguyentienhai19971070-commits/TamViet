import { 
  GlobalSeoSettings, CmsCategory, CmsArticle, 
  RedirectRule, MediaAsset, AuditLog, AdminUser, AdminRole,
  SiteAppearanceConfig, ActiveTab
} from '../types';

export const INITIAL_ADMIN_USER: AdminUser = {
  id: 'ADM-01',
  username: 'quantri.tamviet',
  email: 'admin@tamviet.com',
  fullName: 'Nguyễn Quang Khải (Super Admin)',
  role: 'SUPER_ADMIN',
  avatarUrl: 'https://picsum.photos/id/1005/120/120',
  twoFactorEnabled: true,
  lastLogin: '18/03/2025 10:24',
  ipAddress: '118.70.124.89 (Hà Nội, VN)'
};

export const INITIAL_APPEARANCE_CONFIG: SiteAppearanceConfig = {
  // Thương hiệu & Màu sắc
  siteName: 'TÂM VIỆT',
  siteLogoInitials: 'TV',
  siteSlogan: 'Vận Mệnh & Bản Sắc Truyền Thống',
  primaryColor: '#7B2428',
  goldColor: '#C6A56B',
  paperColor: '#F8F4EC',

  // Header
  topAnnouncement: 'Gìn Giữ Tinh Hoa Văn Hóa Việt – Phụng Sự Tâm Linh Thuần Khiết',
  hotline: '1900 8866',
  headerNavItems: [
    { tab: ActiveTab.HOME, label: 'Trang Chủ', enabled: true },
    { tab: ActiveTab.TUVI, label: 'Tử Vi', enabled: true },
    { tab: ActiveTab.BATTU, label: 'Bát Tự', enabled: true },
    { tab: ActiveTab.PHONGTHUY, label: 'Phong Thủy', enabled: true },
    { tab: ActiveTab.LABAN, label: 'La Bàn 24 Sơn', enabled: true },
    { tab: ActiveTab.KINHDICH, label: 'Kinh Dịch', enabled: true },
    { tab: ActiveTab.LICH, label: 'Lịch Vạn Niên', enabled: true },
    { tab: ActiveTab.VANKHAN, label: 'Văn Khấn', enabled: true },
    { tab: ActiveTab.GIAPHA, label: 'Gia Phả Số', enabled: true },
    { tab: ActiveTab.BACHKHOA, label: 'Bách Khoa', enabled: true },
    { tab: ActiveTab.PRICING, label: 'Bảng Giá VIP', enabled: true }
  ],

  // Body: Hero Section
  heroBadge: 'Tinh Hoa Thuật Số & Văn Hóa Truyền Thống Việt Nam',
  heroHeading: 'Khám Phá Vận Mệnh – Gìn Giữ Tinh Hoa Văn Hóa Việt',
  heroDescription: 'Khám phá lá số tử vi đẩu số, bát tự tứ trụ, la bàn phong thủy 24 sơn hướng, gieo quẻ Kinh Dịch, tra cứu lịch vạn niên và lưu giữ kho tàng văn khấn, gia phả dòng họ qua công nghệ hiện đại thuần khiết.',
  heroPrimaryBtnText: 'Lập Lá Số Tử Vi',
  heroPrimaryBtnTab: ActiveTab.TUVI,
  heroSecondaryBtnText: 'Bát Tự Tứ Trụ',
  heroSecondaryBtnTab: ActiveTab.BATTU,
  heroTertiaryBtnText: 'La Bàn 24 Sơn',
  heroTertiaryBtnTab: ActiveTab.LABAN,
  heroFourthBtnText: 'Gieo Quẻ Kinh Dịch',
  heroFourthBtnTab: ActiveTab.KINHDICH,

  // Body: Feature Cards
  showQuickCards: true,
  quickCardsSectionTitle: 'Tính Năng Nổi Bật',
  quickCards: [
    {
      id: 'qc-tuvi',
      tab: ActiveTab.TUVI,
      title: 'Tử Vi Đẩu Số 12 Cung',
      desc: 'Hệ thống an sao chuẩn xác. Luận giải mệnh lý và xuất bản in A4 trang trọng.',
      badgeText: 'Chủ lực',
      enabled: true
    },
    {
      id: 'qc-laban',
      tab: ActiveTab.LABAN,
      title: 'La Bàn 24 Sơn Hướng',
      desc: 'Định vị góc độ theo cảm biến, tra cứu Cung Phi và 4 hướng Sinh Khí, Diên Niên cát tinh.',
      badgeText: 'Tương tác',
      enabled: true
    },
    {
      id: 'qc-kinhdich',
      tab: ActiveTab.KINHDICH,
      title: 'Gieo Quẻ Chu Dịch',
      desc: 'Lắc 3 đồng xu Lạc Thư, thẩm định Quẻ Gốc, hào động và Quẻ Biến cát hung.',
      badgeText: 'Cổ truyền',
      enabled: true
    },
    {
      id: 'qc-phongthuy',
      tab: ActiveTab.PHONGTHUY,
      title: 'Phong Thủy Không Gian',
      desc: 'Khảo sát ảnh phòng khách, ban thờ để nhận diện bố cục thực tế và giải pháp tụ khí.',
      badgeText: 'Thị giác',
      enabled: true
    }
  ],

  // Body: Core Pillars
  showValuePillars: true,
  valuePillarsTitle: 'GIÁ TRỊ CỐT LÕI CỦA TÂM VIỆT',
  valuePillarsSubtitle: 'Cầu nối văn hóa truyền thống phụng sự tâm linh thuần khiết và bồi đắp gia phong dân tộc.',
  valuePillars: [
    {
      id: 'vp-vankhan',
      tab: ActiveTab.VANKHAN,
      title: 'Kho Văn Khấn',
      desc: 'Cá nhân hóa bài khấn chuẩn mực theo từng dịp lễ và giỗ chạp gia tộc.',
      enabled: true
    },
    {
      id: 'vp-giapha',
      tab: ActiveTab.GIAPHA,
      title: 'Gia Phả Số',
      desc: 'Sơ đồ cây phả hệ đa thế hệ, kết nối phối ngẫu và nhắc ngày giỗ tổ tiên.',
      enabled: true
    },
    {
      id: 'vp-bachkhoa',
      tab: ActiveTab.BACHKHOA,
      title: 'Bách Khoa Tín Ngưỡng',
      desc: 'Bài viết chuyên sâu về đạo thờ cúng tổ tiên, Đạo Mẫu và phong tục 3 miền.',
      enabled: true
    },
    {
      id: 'vp-pricing',
      tab: ActiveTab.PRICING,
      title: 'Đặc Quyền VIP',
      desc: 'Hội viên trả lời chuyên sâu, nghe thuyết minh và xuất báo cáo toàn diện.',
      enabled: true
    }
  ],

  // Footer
  footerBrandDesc: 'Nền tảng văn hóa tâm linh Việt Nam gìn giữ tinh hoa Tử Vi Đẩu Số, Bát Tự Tứ Trụ, Phong Thủy Không Gian Sống, Lịch Pháp Cổ Truyền và Văn Khấn Tín Ngưỡng Dân Gian.',
  footerMotto: 'Thuận thiên thừa vận – Tích đức lưu quang',
  footerAddress: 'Phố Cổ Thăng Long, Hoàn Kiếm, Hà Nội',
  footerHotline: '1900 8866',
  footerEmail: 'hotro@tamviet.vn',
  footerDisclaimer: 'Minh bạch tôn chỉ: Nội dung số dựa trên thuật toán lịch pháp và đối sánh kho tàng văn hiến truyền thống phục vụ chiêm nghiệm văn hóa, bồi dưỡng tâm thức lương thiện.',
  footerCopyright: '© 2025 TÂM VIỆT (tamviet.com). Toàn bộ bản quyền kiến trúc và thuật toán được bảo lưu.'
};

export const INITIAL_GLOBAL_SEO: GlobalSeoSettings = {
  siteName: 'TÂM VIỆT',
  defaultTitle: 'TÂM VIỆT | Khám Phá Vận Mệnh – Gìn Giữ Tinh Hoa Văn Hóa Việt',
  titleSeparator: '|',
  defaultMetaDescription: 'Nền tảng văn hóa tâm linh Việt Nam chuyên sâu về Tử Vi Đẩu Số 12 Cung, Bát Tự Tứ Trụ, Phong Thủy Không Gian Sống, Lịch Vạn Niên Cổ Truyền và Gia Phả Số.',
  defaultKeywords: 'tử vi đẩu số, bát tự tứ trụ, phong thủy nhà ở, lịch vạn niên việt nam, văn khấn cổ truyền, gia phả số dòng họ',
  defaultOgImage: 'https://picsum.photos/id/1068/1200/630',
  canonicalDomain: 'https://tamviet.com',
  googleSearchConsoleToken: 'google-site-verification=TV_VnSpiritualCulture_2025TokenVerified',
  bingWebmasterToken: 'BING_VERIFY_TV_888999',
  robotsTxtContent: `User-agent: *
Allow: /
Allow: /tu-vi
Allow: /bat-tu
Allow: /phong-thuy
Allow: /lich-van-nien
Allow: /chon-ngay
Allow: /gia-pha
Allow: /van-khan
Allow: /bach-khoa
Allow: /pricing

# Disallow private user reports and administration
Disallow: /admincp/
Disallow: /account/
Disallow: /checkout/
Disallow: /api/
Disallow: /private/

Sitemap: https://tamviet.com/sitemap.xml`,
  enableXmlSitemap: true,
  facebookAppId: '109283746582910',
  twitterHandle: '@TamVietOfficial',
  schemaOrganizationName: 'Viện Nghiên Cứu Văn Hóa Tâm Linh & Thuật Số Tâm Việt',
  schemaLogoUrl: 'https://tamviet.com/assets/logo.png',
  schemaContactPhone: '+84-1900-8866'
};

export const INITIAL_CATEGORIES: CmsCategory[] = [
  {
    id: 'cat-1',
    name: 'Văn Khấn Cổ Truyền',
    slug: 'van-khan-co-truyen',
    description: 'Kho tàng các bài văn khấn gia tiên, thần linh, sóc vọng, lễ tết và nghi thức dòng họ chuẩn mực.',
    introContent: 'Văn khấn là phương tiện giao cảm thiêng liêng giữa con cháu và tổ tiên tiền nhân, lưu truyền từ ngàn đời.',
    featuredImage: 'https://picsum.photos/id/1029/600/400',
    postCount: 18,
    seo: {
      seoTitle: 'Thư Viện Văn Khấn Cổ Truyền Việt Nam Chuẩn Xác | TÂM VIỆT',
      metaDescription: 'Tổng hợp văn khấn mùng 1, ngày rằm, văn khấn gia tiên, giỗ chạp, thần tài, khai trương chuẩn phong tục Việt Nam.',
      focusKeyword: 'văn khấn cổ truyền',
      secondaryKeywords: 'văn khấn mùng 1, bài khấn ngày rằm, văn khấn gia tiên',
      slug: 'van-khan-co-truyen',
      robotsIndex: true,
      robotsFollow: true,
      breadcrumbTitle: 'Văn Khấn'
    }
  },
  {
    id: 'cat-2',
    name: 'Tử Vi & Bát Tự Học',
    slug: 'tu-vi-bat-tu',
    description: 'Nghiên cứu nguyên lý âm dương ngũ hành, đồ hình thiên bàn 12 cung và thập thần tứ trụ.',
    introContent: 'Khoa học thuật số phương Đông giúp thấu hiểu thiên thời, địa lợi, nhân hòa để cải biến nội lực.',
    featuredImage: 'https://picsum.photos/id/1062/600/400',
    postCount: 14,
    seo: {
      seoTitle: 'Kiến Thức Tử Vi Đẩu Số & Bát Tự Mệnh Lý Chi Tiết | TÂM VIỆT',
      metaDescription: 'Khám phá ý nghĩa 14 chính tinh, phụ tinh, cục diện 12 cung và phương pháp giải đoán Bát tự chuẩn truyền thống.',
      focusKeyword: 'tử vi đẩu số',
      secondaryKeywords: 'bát tự tứ trụ, 12 cung tử vi, ngũ hành nạp âm',
      slug: 'tu-vi-bat-tu',
      robotsIndex: true,
      robotsFollow: true,
      breadcrumbTitle: 'Tử Vi & Bát Tự'
    }
  },
  {
    id: 'cat-3',
    name: 'Bách Khoa Tín Ngưỡng Dân Gian',
    slug: 'tin-nguong-dan-gian',
    description: 'Khảo cứu đạo Thờ Cúng Tổ Tiên, Tín ngưỡng Thờ Mẫu Tam Phủ Tứ Phủ, đình đền miếu mạo.',
    introContent: 'Di sản tâm linh vô giá biểu trưng cho lòng hiếu thuận và bản sắc người Việt.',
    featuredImage: 'https://picsum.photos/id/1040/600/400',
    postCount: 22,
    seo: {
      seoTitle: 'Bách Khoa Tín Ngưỡng Dân Gian & Văn Hóa Đạo Mẫu | TÂM VIỆT',
      metaDescription: 'Tư liệu khảo cứu về tục thờ cúng tổ tiên, tứ phủ Chầu văn, thành hoàng làng và phong tục ba miền.',
      focusKeyword: 'tín ngưỡng dân gian việt nam',
      secondaryKeywords: 'đạo mẫu tam phủ, thờ cúng tổ tiên, phong tục truyền thống',
      slug: 'tin-nguong-dan-gian',
      robotsIndex: true,
      robotsFollow: true,
      breadcrumbTitle: 'Bách Khoa'
    }
  }
];

export const INITIAL_ARTICLES: CmsArticle[] = [
  {
    id: 'art-1',
    title: 'Ý Nghĩa Nghi Thức Dâng Hương Vào Ngày Sóc Vọng Mùng Một & Ngày Rằm',
    slug: 'y-nghia-dang-huong-ngay-soc-vong-mung-mot-ngay-ram',
    categoryId: 'cat-1',
    tags: ['Văn Khấn', 'Sóc Vọng', 'Gia Tiên', 'Nghi Lễ'],
    excerpt: 'Tìm hiểu cội nguồn tâm thức và chuẩn bị lễ vật trang nghiêm, thanh tịnh cho ngày sóc vọng cổ truyền.',
    content: `Trong phong tục cổ truyền của dân tộc Việt Nam, ngày mùng Một (ngày Sóc) và ngày Rằm mười lăm (ngày Vọng) âm lịch hàng tháng luôn chiếm một vị trí vô cùng thiêng liêng trong đời sống tinh thần của mỗi gia đình.

Mỗi nén nhang trầm thắp lên trước bàn thờ tổ tiên hay ban thờ thần linh thổ địa không đơn thuần là một nghi lễ thờ tự mang tính hình thức, mà là sợi dây nối kết tâm linh huyền diệu giữa thế giới hữu hình và cõi hư vô, giữa cháu con hôm nay và tiên tổ cội nguồn.

Vào ngày sóc vọng, năng lượng của vầng trăng và nhật nguyệt có sự giao cảm đặc biệt. Vì lẽ đó, cổ nhân luôn khuyên giữ tâm sáng, ngôn từ hòa nhã, dọn dẹp ban thờ thanh sạch, dâng hoa tươi quả ngọt và nước trong. Điều quan trọng nhất không nằm ở mâm cao cỗ đầy, mà chính là tấm lòng thành kính, hiếu nghĩa và hướng thiện.`,
    featuredImage: 'https://picsum.photos/id/1029/800/450',
    author: 'Học giả Nguyễn Văn Khang',
    status: 'PUBLISHED',
    publishedAt: '2025-03-10',
    updatedAt: '2025-03-15',
    readingTime: '5 phút',
    sourceCitation: 'Việt Nam Phong Tục – Phan Kế Bính & Khảo cứu Tế Tự Dân Gian',
    seo: {
      seoTitle: 'Ý Nghĩa Dâng Hương Ngày Sóc Vọng Mùng Một & Rằm | TÂM VIỆT',
      metaDescription: 'Tìm hiểu nguồn gốc, ý nghĩa văn hóa và nghi thức dâng hương ngày mùng 1, ngày rằm hàng tháng chu toàn theo phong tục cổ.',
      focusKeyword: 'dâng hương ngày sóc vọng',
      secondaryKeywords: 'văn khấn mùng một, văn khấn ngày rằm, lễ vật cúng sóc vọng',
      slug: 'y-nghia-dang-huong-ngay-soc-vong-mung-mot-ngay-ram',
      robotsIndex: true,
      robotsFollow: true,
      breadcrumbTitle: 'Dâng Hương Sóc Vọng'
    },
    revisions: [
      {
        id: 'rev-1',
        timestamp: '2025-03-10 09:00',
        author: 'Nguyễn Văn Khang',
        summary: 'Bản thảo khởi tạo đầu tiên',
        content: 'Bản thảo ban đầu...'
      },
      {
        id: 'rev-2',
        timestamp: '2025-03-15 14:30',
        author: 'Super Admin',
        summary: 'Bổ sung trích dẫn nguồn phong tục và hoàn thiện thẻ metadata SEO',
        content: 'Nội dung hoàn chỉnh cập nhật...'
      }
    ]
  },
  {
    id: 'art-2',
    title: 'Phân Tích Cung Mệnh Vô Chính Diệu Trong Tử Vi Đẩu Số Thực Hành',
    slug: 'phan-tich-cung-menh-vo-chinh-dieu-tu-vi-dau-so',
    categoryId: 'cat-2',
    tags: ['Tử Vi', 'Vô Chính Diệu', 'Cung Mệnh', 'Thuật Số'],
    excerpt: 'Giải mã hiện tượng cung Mệnh không có 14 chính tinh tọa thủ và cách thức mượn sao xung chiếu để luận đoán vận trình.',
    content: `Trong thuật số Tử Vi Đẩu Số, lá số có cung Mệnh "Vô Chính Diệu" (không có một trong 14 đại chính tinh tọa thủ) luôn là một chủ đề phức tạp, đòi hỏi người nghiên cứu phải có nhãn quan sâu sắc và thấu triệt quy luật biến dịch.

Người có Mệnh Vô Chính Diệu ví như tấm gương trong suốt phản chiếu môi trường xung quanh: thông minh, nhạy bén, thích nghi nhanh với hoàn cảnh nhưng tâm tư hay trăn trở, đa sầu đa cảm. Họ thường cần mượn lực từ cung Thiên Di (cung xung chiếu) và các sao phụ tinh đắc cách như Đào Hoa, Hồng Loan, Tả Phù, Hữu Bật hoặc Văn Xương, Văn Khúc để tạo dựng nền tảng vững vàng.

Điều cốt lõi của người Mệnh Vô Chính Diệu là lấy sự tu dưỡng đạo đức và chuyên môn độc lập làm gốc, tránh để ngoại cảnh tiêu cực cuốn trôi ý chí.`,
    featuredImage: 'https://picsum.photos/id/1068/800/450',
    author: 'Cố vấn Thuật Số Tâm Việt',
    status: 'PUBLISHED',
    publishedAt: '2025-03-08',
    updatedAt: '2025-03-12',
    readingTime: '7 phút',
    sourceCitation: 'Tử Vi Đẩu Số Toàn Thư – Trần Đoàn & Chu Dịch Ứng Dụng',
    seo: {
      seoTitle: 'Cách Luận Giải Mệnh Vô Chính Diệu Chuẩn Xác | TÂM VIỆT',
      metaDescription: 'Phương pháp phân tích cung Mệnh Vô Chính Diệu trong Tử Vi Đẩu Số: quy tắc mượn chính tinh xung chiếu, nạp âm và tam hợp.',
      focusKeyword: 'mệnh vô chính diệu',
      secondaryKeywords: 'tử vi vô chính diệu, cung mệnh không chính tinh, luận giải lá số',
      slug: 'phan-tich-cung-menh-vo-chinh-dieu-tu-vi-dau-so',
      robotsIndex: true,
      robotsFollow: true,
      breadcrumbTitle: 'Mệnh Vô Chính Diệu'
    },
    revisions: []
  }
];

export const INITIAL_REDIRECTS: RedirectRule[] = [
  {
    id: 'rd-1',
    sourceUrl: '/bai-viet/van-khan-mung-mot-cu',
    targetUrl: '/van-khan/van-khan-mung-mot-va-ngay-ram-hang-thang',
    type: 301,
    hits: 245,
    isActive: true,
    createdAt: '2025-01-15',
    reason: 'Chuẩn hóa đường dẫn thân thiện SEO (SEO Slug Cleanup)'
  },
  {
    id: 'rd-2',
    sourceUrl: '/dich-vu/lap-la-so-online',
    targetUrl: '/tu-vi',
    type: 301,
    hits: 1205,
    isActive: true,
    createdAt: '2025-02-01',
    reason: 'Tái cấu trúc URL phân hệ Tử Vi'
  }
];

export const INITIAL_MEDIA: MediaAsset[] = [
  {
    id: 'med-1',
    fileName: 'hoa-van-trong-dong-hoang-gia.jpg',
    url: 'https://picsum.photos/id/1068/800/600',
    fileSize: 142,
    dimensions: '1920x1080',
    mimeType: 'image/jpeg',
    altText: 'Họa tiết hoa văn trống đồng Đông Sơn hoàng kim sang trọng',
    caption: 'Biểu tượng văn hiến truyền thống nghìn năm Đại Việt',
    uploadedAt: '2025-03-01',
    usedInCount: 4
  },
  {
    id: 'med-2',
    fileName: 'ban-tho-gia-tien-co-truyen.jpg',
    url: 'https://picsum.photos/id/1029/800/600',
    fileSize: 198,
    dimensions: '1600x1200',
    mimeType: 'image/jpeg',
    altText: 'Không gian thờ cúng tổ tiên trang nghiêm phong cách truyền thống',
    caption: 'Bàn thờ tam sự, lư hương đồng và bài vị gia tiên',
    uploadedAt: '2025-03-05',
    usedInCount: 3
  },
  {
    id: 'med-3',
    fileName: 'bat-tu-tu-binh-menh-ly.jpg',
    url: 'https://picsum.photos/id/1062/800/600',
    fileSize: 165,
    dimensions: '1200x800',
    mimeType: 'image/jpeg',
    altText: 'Đồ hình Bát Tự Tứ Trụ Ngũ Hành Tương Sinh Tương Khắc',
    caption: 'Bản đồ thiên can địa chi thập thần',
    uploadedAt: '2025-03-12',
    usedInCount: 2
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    action: 'Cập nhật Robots.txt',
    actor: 'Nguyễn Quang Khải (Super Admin)',
    target: '/robots.txt',
    timestamp: '18/03/2025 10:15',
    ipAddress: '118.70.124.89',
    status: 'SUCCESS'
  },
  {
    id: 'log-2',
    action: 'Thêm Redirect 301',
    actor: 'Nguyễn Quang Khải (Super Admin)',
    target: '/bai-viet/van-khan-mung-mot-cu -> /van-khan/...',
    timestamp: '18/03/2025 09:40',
    ipAddress: '118.70.124.89',
    status: 'SUCCESS'
  },
  {
    id: 'log-3',
    action: 'Xuất bản bài viết',
    actor: 'Biên tập viên Văn hóa',
    target: 'art-1 (Ý Nghĩa Nghi Thức Dâng Hương)',
    timestamp: '15/03/2025 14:35',
    ipAddress: '14.162.145.22',
    status: 'SUCCESS'
  }
];
