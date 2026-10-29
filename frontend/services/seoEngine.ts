import { GlobalSeoSettings, SeoMetadata, SeoAuditIssue, CmsArticle, CmsCategory } from '../types';

export interface SerpPreviewData {
  title: string;
  url: string;
  description: string;
  isTitleOptimal: boolean;
  isDescOptimal: boolean;
  titleLength: number;
  descLength: number;
}

export function generateSerpPreview(
  seo: SeoMetadata,
  globalSettings: GlobalSeoSettings,
  prefixPath: string = ''
): SerpPreviewData {
  const fullTitle = seo.seoTitle 
    ? `${seo.seoTitle} ${globalSettings.titleSeparator} ${globalSettings.siteName}`
    : globalSettings.defaultTitle;

  const description = seo.metaDescription || globalSettings.defaultMetaDescription;
  const url = `${globalSettings.canonicalDomain}${prefixPath ? `/${prefixPath}` : ''}/${seo.slug || ''}`;

  const titleLength = fullTitle.length;
  const descLength = description.length;

  return {
    title: fullTitle,
    url,
    description,
    titleLength,
    descLength,
    isTitleOptimal: titleLength >= 40 && titleLength <= 65,
    isDescOptimal: descLength >= 120 && descLength <= 160
  };
}

export function runSeoAudit(
  articles: CmsArticle[],
  categories: CmsCategory[],
  globalSettings: GlobalSeoSettings
): SeoAuditIssue[] {
  const issues: SeoAuditIssue[] = [];

  // Kiểm tra cấu hình toàn cục
  if (!globalSettings.defaultTitle || globalSettings.defaultTitle.length < 30) {
    issues.push({
      id: 'iss-glob-1',
      type: 'WARNING',
      title: 'Tiêu đề trang chủ mặc định hơi ngắn',
      url: '/',
      recommendation: 'Nên bổ sung đầy đủ tên thương hiệu và từ khóa trọng tâm (45 - 65 ký tự).'
    });
  }

  if (!globalSettings.googleSearchConsoleToken) {
    issues.push({
      id: 'iss-glob-2',
      type: 'NOTICE',
      title: 'Chưa cấu hình mã xác thực Google Search Console',
      url: '/admincp/seo/settings',
      recommendation: 'Dán mã xác nhận meta tag từ Google Search Console để lập chỉ mục nhanh hơn.'
    });
  }

  // Kiểm tra trùng slug trong danh mục
  const catSlugs = new Set<string>();
  categories.forEach(cat => {
    if (catSlugs.has(cat.slug)) {
      issues.push({
        id: `iss-cat-dup-${cat.id}`,
        type: 'ERROR',
        title: `Trùng đường dẫn danh mục: /${cat.slug}`,
        url: `/${cat.slug}`,
        recommendation: 'Đổi tên slug để tránh xung đột định tuyến và lỗi canonical trùng lặp.'
      });
    }
    catSlugs.add(cat.slug);

    if (!cat.seo.metaDescription || cat.seo.metaDescription.length < 50) {
      issues.push({
        id: `iss-cat-desc-${cat.id}`,
        type: 'WARNING',
        title: `Danh mục "${cat.name}" thiếu mô tả Meta Description chuẩn`,
        url: `/${cat.slug}`,
        recommendation: 'Bổ sung tóm tắt nội dung danh mục từ 120 - 155 ký tự phục vụ hiển thị Google.'
      });
    }
  });

  // Kiểm tra bài viết
  const articleSlugs = new Set<string>();
  articles.forEach(art => {
    if (articleSlugs.has(art.slug)) {
      issues.push({
        id: `iss-art-dup-${art.id}`,
        type: 'ERROR',
        title: `Trùng slug bài viết: /${art.slug}`,
        url: `/${art.slug}`,
        recommendation: 'Mỗi bài viết cần slug độc bản để không xung đột lập chỉ mục.'
      });
    }
    articleSlugs.add(art.slug);

    if (!art.seo.focusKeyword) {
      issues.push({
        id: `iss-art-kw-${art.id}`,
        type: 'NOTICE',
        title: `Bài viết "${art.title}" chưa đặt từ khóa trọng tâm (Focus Keyword)`,
        url: `/${art.slug}`,
        recommendation: 'Xác định từ khóa trọng tâm để đo lường mật độ và cấu trúc tiêu đề.'
      });
    }

    if (!art.sourceCitation) {
      issues.push({
        id: `iss-art-src-${art.id}`,
        type: 'WARNING',
        title: `Bài viết "${art.title}" chưa trích xuất nguồn tham khảo văn hiến`,
        url: `/${art.slug}`,
        recommendation: 'Nội dung tâm linh văn hóa bắt buộc cần nguồn dẫn chứng cụ thể theo quy chuẩn biên tập.'
      });
    }
  });

  return issues;
}

export function generateDynamicXmlSitemap(
  globalSettings: GlobalSeoSettings,
  categories: CmsCategory[],
  articles: CmsArticle[]
): string {
  const domain = globalSettings.canonicalDomain;
  const now = new Date().toISOString().split('T')[0];

  const publicRoutes = [
    { loc: `${domain}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${domain}/tu-vi`, priority: '0.9', changefreq: 'daily' },
    { loc: `${domain}/bat-tu`, priority: '0.9', changefreq: 'daily' },
    { loc: `${domain}/phong-thuy`, priority: '0.9', changefreq: 'daily' },
    { loc: `${domain}/lich-van-nien`, priority: '0.8', changefreq: 'daily' },
    { loc: `${domain}/van-khan`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${domain}/gia-pha`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${domain}/bach-khoa`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${domain}/pricing`, priority: '0.7', changefreq: 'monthly' }
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

  publicRoutes.forEach(r => {
    xml += `  <url>
    <loc>${r.loc}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>
`;
  });

  // Categories
  categories.forEach(cat => {
    if (cat.seo.robotsIndex) {
      xml += `  <url>
    <loc>${domain}/${cat.slug}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
`;
    }
  });

  // Articles (Chỉ bài đã xuất bản và robotsIndex = true)
  articles
    .filter(a => a.status === 'PUBLISHED' && a.seo.robotsIndex)
    .forEach(art => {
      xml += `  <url>
    <loc>${domain}/${art.slug}</loc>
    <lastmod>${art.updatedAt || now}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
`;
    });

  xml += `</urlset>`;
  return xml;
}
