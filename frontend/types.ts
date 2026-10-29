export enum Gender {
  MALE = 'NAM',
  FEMALE = 'NU'
}

export enum CalendarType {
  SOLAR = 'DUONG_LICH',
  LUNAR = 'AM_LICH'
}

export enum TuViSchool {
  NAM_PHAI = 'NAM_PHAI', // Nam Phái: Trọng Tam Hợp, Tinh Đẩu miếu hãm, Bác Sĩ, Thái Tuế
  BAC_PHAI = 'BAC_PHAI'  // Bắc Phái: Trọng Khí Tượng, Tứ Hóa Phi Tinh luân chuyển 12 cung
}

export enum PlanId {
  FREE = 'FREE',
  VIP_BASIC = 'VIP_BASIC',
  VIP_PRO = 'VIP_PRO',
  VIP_ELITE = 'VIP_ELITE'
}

export enum ActiveTab {
  HOME = 'HOME',
  TUVI = 'TUVI',
  BATTU = 'BATTU',
  PHONGTHUY = 'PHONGTHUY',
  LABAN = 'LABAN',
  KINHDICH = 'KINHDICH',
  LICH = 'LICH',
  VANKHAN = 'VANKHAN',
  GIAPHA = 'GIAPHA',
  BACHKHOA = 'BACHKHOA',
  PRICING = 'PRICING',
  ACCOUNT = 'ACCOUNT',
  ADMINCP = 'ADMINCP'
}

export type AdminRole = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR' | 'SUPPORT';

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: AdminRole;
  avatarUrl: string;
  twoFactorEnabled: boolean;
  lastLogin: string;
  ipAddress: string;
}

// ==================== HỒ SƠ SINH & GIA ĐÌNH ====================
export type ProfileRelation = 'Bản thân' | 'Vợ/Chồng' | 'Bố' | 'Mẹ' | 'Con' | 'Người thân khác';

export interface BirthProfile {
  id: string;
  name: string;
  relation: ProfileRelation;
  gender: Gender;
  calendarType: CalendarType;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  birthHour: string;
  birthPlace?: string;
  timeZone?: string;
  isDefault: boolean;
  createdAt: string;
}

export interface UserPreferences {
  favoriteVoice: string; // 'Bắc Bộ' | 'Nam Bộ'
  speechRate: number; // 0.75 | 1.0 | 1.25
  notifyMemorialDays: boolean; // Nhắc ngày giỗ
  notifySocioCultural: boolean; // Nhắc ngày rằm, mùng 1
  autoFillBirthData: boolean; // Tự động điền dữ liệu khi vào trang
}

export interface SavedReport {
  id: string;
  type: 'TUVI' | 'BATTU' | 'PHONGTHUY' | 'KINHDICH';
  title: string;
  profileId?: string;
  profileName: string;
  summary: string;
  createdAt: string;
  algorithmVersion: string;
  data: any; // Lưu toàn bộ đồ hình để xem lại không trừ lượt
}

export interface FengShuiProject {
  id: string;
  title: string;
  spaceType: string;
  direction: string;
  birthYear: string;
  notes: string;
  imageUrl: string;
  observation: string;
  interpretation: string;
  improvements: string[];
  actionItems: string[];
  createdAt: string;
}

export interface AudioBookmark {
  id: string;
  itemId: string;
  itemTitle: string;
  itemCategory: string;
  currentPositionSec: number;
  totalDurationSec: number;
  lastListenedAt: string;
}

export interface LoginSession {
  id: string;
  deviceName: string;
  browser: string;
  ipAddress: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface PaymentTransaction {
  id: string;
  planName: string;
  billingCycle: 'monthly' | 'yearly';
  amount: number;
  paymentMethod: string;
  status: 'SUCCESS' | 'PENDING' | 'REFUNDED';
  transactionDate: string;
  invoiceCode: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: 'user' | 'admin' | 'superadmin';
  planId: PlanId;
  billingCycle: 'monthly' | 'yearly';
  planExpiresAt: string;
  isLoggedIn: boolean;
  birthProfiles: BirthProfile[];
  preferences: UserPreferences;
  savedReports: SavedReport[];
  fengShuiProjects: FengShuiProject[];
  favoritePrayers: string[]; // List of prayer IDs
  audioBookmarks: AudioBookmark[];
  sessions: LoginSession[];
  paymentHistory: PaymentTransaction[];
  usage: {
    astrologyReports: number;
    maxAstrologyReports: number;
    fengShuiAnalyses: number;
    maxFengShuiAnalyses: number;
    detailedQuestions: number;
    maxDetailedQuestions: number;
    audioMinutes: number;
    maxAudioMinutes: number;
  };
}

// ==================== TỬ VI ĐẨU SỐ ====================
export interface StarItem {
  name: string;
  brightness?: 'Miếu' | 'Vượng' | 'Đắc' | 'Hãm' | 'Bình';
  element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
  auspicious: boolean;
  category: 'Chính Tinh' | 'Lục Cát Tinh' | 'Lục Sát Tinh' | 'Vòng Thái Tuế' | 'Vòng Lộc Tồn' | 'Vòng Tràng Sinh' | 'Phụ Tinh';
  meaning?: string;
}

export interface PalaceData {
  id: number;
  name: string;
  branch: string;
  stem: string;
  majorStars: StarItem[];
  minorStars: StarItem[];
  thaiTueCycleStar: string;
  locTonCycleStar: string;
  trangSinhCycleStar: string;
  transformations: string[];
  tuanKhong: boolean;
  trietKhong: boolean;
  triad: string;
  opposite: string;
  greatCycle: string;
  minorCycle: string;
  isBodyPalace: boolean;
  feiXingNote?: string;
}

export interface StarCombination {
  name: string;
  classification: 'Thượng Cách' | 'Trung Cách' | 'Hạ Cách' | 'Biến Cách';
  starsInvolved: string[];
  description: string;
  auspiciousMeaning: string;
  historicalReference: string;
}

export interface TuViChartData {
  id: string;
  fullName: string;
  gender: Gender;
  school: TuViSchool;
  ruleVersion: string;
  birthDateSolar: string;
  birthDateLunar: string;
  birthHour: string;
  element: string;
  ruler: string;
  destinyMaster: string;
  bodyMaster: string;
  bodyPalaceName: string;
  yinYang: string;
  direction: 'Thuận' | 'Nghịch';
  palaces: PalaceData[];
  identifiedCombinations: StarCombination[];
  createdAt: string;
  interpretation?: {
    overview: string;
    personality: string;
    career: string;
    wealth: string;
    loveMarriage: string;
    healthFamily: string;
    fortuneCycles: string;
    combinationsAnalysis: string;
    feiXingPerspective?: string;
    advice: string;
  };
  qaHistory: { question: string; answer: string; timestamp: string }[];
}

export interface PillarData {
  name: 'Năm' | 'Tháng' | 'Ngày' | 'Giờ';
  can: string;
  chi: string;
  napAm: string;
  hiddenCans: { can: string; tenGod: string }[];
  canTenGod?: string;
  trangSinh: string;
}

export interface ElementBalance {
  element: string;
  score: number;
  percentage: number;
  status: 'Vượng' | 'Tướng' | 'Hưu' | 'Tù' | 'Tử' | 'Cân bằng' | 'Khuyết';
  color: string;
}

export interface BaziChartData {
  id: string;
  fullName: string;
  gender: Gender;
  birthDateSolar: string;
  birthDateLunar: string;
  birthHour: string;
  dayMaster: {
    can: string;
    element: string;
    polarity: 'Dương' | 'Âm';
    nature: string;
    strength: 'Thân Vượng' | 'Thân Cực Vượng' | 'Thân Nhược' | 'Thân Cực Nhược' | 'Trung Hòa';
  };
  pillars: {
    year: PillarData;
    month: PillarData;
    day: PillarData;
    hour: PillarData;
  };
  usefulGods: {
    dungThan: string;
    hyThan: string;
    kyThan: string;
    cuuThan: string;
  };
  elementBalances: ElementBalance[];
  tenGodsCount: Record<string, number>;
  createdAt: string;
  interpretation?: {
    overview: string;
    dayMasterAnalysis: string;
    tenGodsAnalysis: string;
    careerAndWealth: string;
    loveAndFamily: string;
    remedyAndFengShui: string;
  };
  qaHistory: { question: string; answer: string; timestamp: string }[];
}

export interface FengShuiAnalysis {
  id: string;
  imageUrl: string;
  spaceType: string;
  direction: string;
  birthYear: string;
  notes: string;
  createdAt: string;
  observation: string;
  interpretation: string;
  improvements: string[];
  actionItems: string[];
  qaHistory: { question: string; answer: string; timestamp: string }[];
}

export interface HexagramLine {
  position: number;
  isYang: boolean;
  isChanging: boolean;
  coinsSum: number;
}

export interface HexagramData {
  number: number;
  name: string;
  chineseName: string;
  upperTrigram: string;
  lowerTrigram: string;
  element: string;
  nature: string;
  meaning: string;
  judgement: string;
  imageMeaning: string;
}

export interface DivinationResult {
  id: string;
  inquiry: string;
  category: 'Gia Đạo' | 'Tài Vận' | 'Công Danh - Thi Cử' | 'Sức Khỏe' | 'Xuất Hành - Hợp Tác';
  castTime: string;
  lines: HexagramLine[];
  originalHexagram: HexagramData;
  transformedHexagram?: HexagramData;
  changingPositions: number[];
  interpretation: {
    overallVerdict: 'Đại Cát' | 'Cát' | 'Bình Hòa' | 'Tiểu Hung' | 'Đại Hung';
    overview: string;
    inquirySpecificAdvice: string;
    actionGuidance: string;
  };
}

export interface Mountain24 {
  name: string;
  degreeStart: number;
  degreeEnd: number;
  centerDegree: number;
  directionGroup: string;
  element: string;
  polarity: 'Dương' | 'Âm';
  batTrachAuspicious: string;
}

export interface VanKhanItem {
  id: string;
  title: string;
  category: string;
  meaning: string;
  occasion: string;
  content: string;
  notes: string;
  audioDuration?: string;
}

export interface FamilyMember {
  id: string;
  fullName: string;
  gender: Gender;
  generation: number;
  relationship: string;
  branchName?: string;
  birthYear?: string;
  deathYear?: string;
  isDeceased: boolean;
  lunarMemorialDay?: string;
  burialPlace?: string;
  birthPlace?: string;
  biography?: string;
  avatarUrl?: string;
  parentId?: string;
  spouseId?: string;
  linkedPrayerId?: string;
}

export interface MemorialReminder {
  member: FamilyMember;
  daysRemaining: number;
  formattedDate: string;
  isUpcomingSoon: boolean;
}

export interface EncyclopediaArticle {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  source: string;
  readingTime: string;
  updatedAt: string;
}

export interface PricingPlan {
  id: PlanId;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  highlight?: boolean;
  features: string[];
  limits: {
    astrologyReports: number;
    fengShuiAnalyses: number;
    detailedQuestions: number;
    audioMinutes: number;
    pdfExport: boolean;
    prioritySupport: boolean;
  };
}

export interface GlobalSeoSettings {
  siteName: string;
  defaultTitle: string;
  titleSeparator: string;
  defaultMetaDescription: string;
  defaultKeywords: string;
  defaultOgImage: string;
  canonicalDomain: string;
  googleSearchConsoleToken: string;
  bingWebmasterToken: string;
  robotsTxtContent: string;
  enableXmlSitemap: boolean;
  facebookAppId: string;
  twitterHandle: string;
  schemaOrganizationName: string;
  schemaLogoUrl: string;
  schemaContactPhone: string;
}

export interface SeoMetadata {
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  secondaryKeywords: string;
  slug: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  breadcrumbTitle?: string;
  schemaType?: string;
}

export interface CmsCategory {
  id: string;
  name: string;
  slug: string;
  parentId?: string;
  description: string;
  introContent?: string;
  featuredImage?: string;
  postCount: number;
  seo: SeoMetadata;
}

export interface ArticleRevision {
  id: string;
  timestamp: string;
  author: string;
  summary: string;
  content: string;
}

export interface CmsArticle {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  tags: string[];
  excerpt: string;
  content: string;
  featuredImage: string;
  author: string;
  status: 'DRAFT' | 'PUBLISHED' | 'SCHEDULED';
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  sourceCitation?: string;
  seo: SeoMetadata;
  revisions: ArticleRevision[];
}

export interface RedirectRule {
  id: string;
  sourceUrl: string;
  targetUrl: string;
  type: 301 | 302;
  hits: number;
  isActive: boolean;
  createdAt: string;
  reason?: string;
}

export interface MediaAsset {
  id: string;
  fileName: string;
  url: string;
  fileSize: number;
  dimensions: string;
  mimeType: string;
  altText: string;
  caption: string;
  uploadedAt: string;
  usedInCount: number;
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  target: string;
  timestamp: string;
  ipAddress: string;
  status: 'SUCCESS' | 'WARNING' | 'FAILED';
}

export interface SeoAuditIssue {
  id: string;
  type: 'ERROR' | 'WARNING' | 'NOTICE';
  title: string;
  url: string;
  recommendation: string;
}

export interface HeaderNavConfig {
  tab: ActiveTab;
  label: string;
  enabled: boolean;
}

export interface QuickFeatureCardConfig {
  id: string;
  tab: ActiveTab;
  title: string;
  desc: string;
  badgeText?: string;
  enabled: boolean;
}

export interface ValuePillarConfig {
  id: string;
  tab: ActiveTab;
  title: string;
  desc: string;
  enabled: boolean;
}

export interface SiteAppearanceConfig {
  siteName: string;
  siteLogoInitials: string;
  siteSlogan: string;
  primaryColor: string;
  goldColor: string;
  paperColor: string;
  topAnnouncement: string;
  hotline: string;
  headerNavItems: HeaderNavConfig[];
  heroBadge: string;
  heroHeading: string;
  heroDescription: string;
  heroPrimaryBtnText: string;
  heroPrimaryBtnTab: ActiveTab;
  heroSecondaryBtnText: string;
  heroSecondaryBtnTab: ActiveTab;
  heroTertiaryBtnText: string;
  heroTertiaryBtnTab: ActiveTab;
  heroFourthBtnText: string;
  heroFourthBtnTab: ActiveTab;
  showQuickCards: boolean;
  quickCardsSectionTitle: string;
  quickCards: QuickFeatureCardConfig[];
  showValuePillars: boolean;
  valuePillarsTitle: string;
  valuePillarsSubtitle: string;
  valuePillars: ValuePillarConfig[];
  footerBrandDesc: string;
  footerMotto: string;
  footerAddress: string;
  footerHotline: string;
  footerEmail: string;
  footerDisclaimer: string;
  footerCopyright: string;
}
