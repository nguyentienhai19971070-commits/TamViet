import React, { useState } from 'react';
import { 
  Search, Globe, ArrowRightLeft, FileCode, CheckCircle2, 
  AlertTriangle, AlertCircle, ExternalLink, RefreshCw, Eye, 
  ShieldCheck, Copy, Check, Save 
} from 'lucide-react';
import { 
  GlobalSeoSettings, CmsCategory, CmsArticle, 
  RedirectRule, SeoAuditIssue 
} from '../../types';
import { 
  generateSerpPreview, runSeoAudit, generateDynamicXmlSitemap 
} from '../../services/seoEngine';

interface SeoCenterProps {
  globalSeo: GlobalSeoSettings;
  onUpdateGlobalSeo: (settings: GlobalSeoSettings) => void;
  categories: CmsCategory[];
  articles: CmsArticle[];
  redirects: RedirectRule[];
  onAddRedirect: (rule: Omit<RedirectRule, 'id' | 'hits' | 'createdAt'>) => void;
  onDeleteRedirect: (id: string) => void;
}

export const SeoCenter: React.FC<SeoCenterProps> = ({
  globalSeo,
  onUpdateGlobalSeo,
  categories,
  articles,
  redirects,
  onAddRedirect,
  onDeleteRedirect
}) => {
  const [activeTab, setActiveTab] = useState<'SETTINGS' | 'REDIRECTS' | 'SITEMAP' | 'AUDIT'>('SETTINGS');
  const [copied, setCopied] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states for Global SEO
  const [formData, setFormData] = useState<GlobalSeoSettings>(globalSeo);

  // Form states for adding Redirect 301/302
  const [sourceUrl, setSourceUrl] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [redirectType, setRedirectType] = useState<301 | 302>(301);
  const [redirectReason, setRedirectReason] = useState('Đổi slug thân thiện SEO');

  // Live SERP Preview for Homepage
  const homeSerp = generateSerpPreview(
    {
      seoTitle: formData.siteName,
      metaDescription: formData.defaultMetaDescription,
      focusKeyword: formData.defaultKeywords.split(',')[0] || '',
      secondaryKeywords: '',
      slug: '',
      robotsIndex: true,
      robotsFollow: true
    },
    formData
  );

  const auditIssues = runSeoAudit(articles, categories, formData);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGlobalSeo(formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleCreateRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceUrl.trim() || !targetUrl.trim()) {
      alert('Vui lòng nhập cả URL nguồn và URL đích.');
      return;
    }
    if (sourceUrl === targetUrl) {
      alert('Lỗi: URL nguồn không thể trùng với URL đích (gây vòng lặp redirect loop).');
      return;
    }

    onAddRedirect({
      sourceUrl: sourceUrl.startsWith('/') ? sourceUrl : `/${sourceUrl}`,
      targetUrl: targetUrl.startsWith('/') ? targetUrl : `/${targetUrl}`,
      type: redirectType,
      isActive: true,
      reason: redirectReason
    });

    setSourceUrl('');
    setTargetUrl('');
  };

  const sitemapXml = generateDynamicXmlSitemap(formData, categories, articles);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-2xl p-6 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 bg-[#7B2428]/10 text-[#7B2428] px-3 py-0.5 rounded-full text-xs font-bold mb-2">
            <Search className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>SEO Technical Management</span>
          </div>
          <h2 className="text-2xl font-bold font-title text-[#7B2428]">
            TRUNG TÂM QUẢN TRỊ SEO CHUYÊN NGHIỆP
          </h2>
          <p className="text-xs text-stone-600 font-serif mt-1">
            Cấu hình thẻ Metadata toàn website, tự động sinh Sitemap XML, quản lý Robots.txt, điều hướng 301 và kiểm định lỗi kỹ thuật.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200 text-xs font-bold">
          <button
            onClick={() => setActiveTab('SETTINGS')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'SETTINGS' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            SEO Toàn Website
          </button>
          <button
            onClick={() => setActiveTab('REDIRECTS')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'REDIRECTS' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            Điều Hướng 301/302 ({redirects.length})
          </button>
          <button
            onClick={() => setActiveTab('SITEMAP')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'SITEMAP' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            Sitemap.xml & Robots.txt
          </button>
          <button
            onClick={() => setActiveTab('AUDIT')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1 ${activeTab === 'AUDIT' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
          >
            <span>Kiểm Tra SEO Audit</span>
            {auditIssues.length > 0 && (
              <span className="bg-amber-500 text-white text-[10px] px-1.5 rounded-full">
                {auditIssues.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Tab 1: SEO Toàn Website & Live SERP Preview */}
      {activeTab === 'SETTINGS' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Settings (7 cols) */}
          <div className="lg:col-span-7 bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold font-title text-[#7B2428] text-base mb-4 border-b border-stone-200 pb-2">
              Cấu Hình Thẻ Metadata Mặc Định
            </h3>

            {saveSuccess && (
              <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Đã lưu thành công toàn bộ cấu hình SEO toàn website!</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-4 text-xs font-serif">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Tên Website (Site Name)</label>
                <input
                  type="text"
                  value={formData.siteName}
                  onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans text-sm outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-bold text-stone-700">Tiêu Đề Trang Chủ Mặc Định (Default Title)</label>
                  <span className={`text-[10px] font-mono ${homeSerp.isTitleOptimal ? 'text-emerald-700 font-bold' : 'text-amber-700'}`}>
                    {formData.defaultTitle.length}/65 ký tự
                  </span>
                </div>
                <input
                  type="text"
                  value={formData.defaultTitle}
                  onChange={(e) => setFormData({ ...formData, defaultTitle: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans text-sm outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-bold text-stone-700">Mô Tả Meta Description Mặc Định</label>
                  <span className={`text-[10px] font-mono ${homeSerp.isDescOptimal ? 'text-emerald-700 font-bold' : 'text-amber-700'}`}>
                    {formData.defaultMetaDescription.length}/160 ký tự
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={formData.defaultMetaDescription}
                  onChange={(e) => setFormData({ ...formData, defaultMetaDescription: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Tên Miền Chuẩn (Canonical Domain)</label>
                  <input
                    type="text"
                    value={formData.canonicalDomain}
                    onChange={(e) => setFormData({ ...formData, canonicalDomain: e.target.value })}
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Ký Tự Ngăn Cách Tiêu Đề</label>
                  <input
                    type="text"
                    value={formData.titleSeparator}
                    onChange={(e) => setFormData({ ...formData, titleSeparator: e.target.value })}
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 text-center font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Google Search Console Verification Token</label>
                <input
                  type="text"
                  value={formData.googleSearchConsoleToken}
                  onChange={(e) => setFormData({ ...formData, googleSearchConsoleToken: e.target.value })}
                  placeholder="google-site-verification=..."
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono text-[11px]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow flex items-center space-x-1.5"
                >
                  <Save className="w-4 h-4 text-[#C6A56B]" />
                  <span>Lưu Cấu Hình SEO Toàn Website</span>
                </button>
              </div>
            </form>
          </div>

          {/* Live SERP & Social Preview (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Google SERP Snippet Preview */}
            <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-5 shadow-sm">
              <h4 className="font-bold font-title text-[#7B2428] text-sm mb-3 flex items-center space-x-2">
                <Globe className="w-4 h-4 text-[#C6A56B]" />
                <span>Xem Trước Hiển Thị Google (SERP Preview)</span>
              </h4>

              <div className="bg-white p-4 rounded-xl border border-stone-200 font-sans shadow-inner">
                <div className="flex items-center space-x-2 text-xs text-stone-600 mb-1">
                  <div className="w-4 h-4 rounded-full bg-[#7B2428] text-white text-[9px] flex items-center justify-center font-bold">TV</div>
                  <span className="truncate">{homeSerp.url}</span>
                </div>
                <h5 className="text-base text-[#1a0dab] hover:underline font-medium cursor-pointer leading-snug">
                  {homeSerp.title}
                </h5>
                <p className="text-xs text-stone-600 font-serif leading-relaxed mt-1 line-clamp-3">
                  {homeSerp.description}
                </p>
              </div>

              <div className="mt-3 text-[11px] text-stone-500 font-serif space-y-1">
                <div className="flex justify-between">
                  <span>Độ dài tiêu đề:</span>
                  <span className={homeSerp.isTitleOptimal ? 'text-emerald-700 font-bold' : 'text-amber-700'}>
                    {homeSerp.titleLength} ký tự ({homeSerp.isTitleOptimal ? 'Rất tốt' : 'Cần điều chỉnh'})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Độ dài mô tả:</span>
                  <span className={homeSerp.isDescOptimal ? 'text-emerald-700 font-bold' : 'text-amber-700'}>
                    {homeSerp.descLength} ký tự ({homeSerp.isDescOptimal ? 'Rất tốt' : 'Cần điều chỉnh'})
                  </span>
                </div>
              </div>
            </div>

            {/* Social Share Preview (Facebook / X) */}
            <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-5 shadow-sm">
              <h4 className="font-bold font-title text-[#7B2428] text-sm mb-3 flex items-center space-x-2">
                <Eye className="w-4 h-4 text-[#C6A56B]" />
                <span>Xem Trước Thẻ Chia Sẻ Mạng Xã Hội (Open Graph)</span>
              </h4>

              <div className="bg-white rounded-xl border border-stone-300 overflow-hidden shadow-sm">
                <img
                  src={formData.defaultOgImage}
                  alt="OG Preview"
                  className="w-full h-36 object-cover"
                />
                <div className="p-3 bg-stone-50 border-t border-stone-200">
                  <span className="text-[10px] text-stone-400 uppercase font-mono block">TAMVIET.COM</span>
                  <div className="text-xs font-bold text-stone-900 truncate mt-0.5">{homeSerp.title}</div>
                  <p className="text-[11px] text-stone-500 line-clamp-2 mt-0.5 font-serif">{homeSerp.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Quản Lý Điều Hướng 301 & 302 */}
      {activeTab === 'REDIRECTS' && (
        <div className="space-y-6">
          {/* Add Redirect Form */}
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold font-title text-[#7B2428] text-base mb-3 flex items-center space-x-2">
              <ArrowRightLeft className="w-4 h-4 text-[#C6A56B]" />
              <span>Tạo Quy Tắc Điều Hướng URL Mới (Chống Lỗi 404 & Vòng Lặp)</span>
            </h3>

            <form onSubmit={handleCreateRedirect} className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs font-serif items-end">
              <div className="sm:col-span-4">
                <label className="block font-bold text-stone-700 mb-1">URL Nguồn (Đường dẫn cũ)</label>
                <input
                  type="text"
                  required
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="/duong-dan-cu"
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono text-xs"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block font-bold text-stone-700 mb-1">URL Đích (Đường dẫn mới)</label>
                <input
                  type="text"
                  required
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  placeholder="/duong-dan-moi"
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-stone-700 mb-1">Mã Chuyển Hướng</label>
                <select
                  value={redirectType}
                  onChange={(e) => setRedirectType(parseInt(e.target.value) as 301 | 302)}
                  className="w-full border border-stone-300 rounded-lg px-2.5 py-2 bg-stone-50 font-bold"
                >
                  <option value={301}>301 (Vĩnh viễn)</option>
                  <option value={302}>302 (Tạm thời)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-[#7B2428] hover:bg-[#5C171B] text-white py-2 rounded-lg font-bold text-xs shadow"
                >
                  Thêm Quy Tắc
                </button>
              </div>
            </form>
          </div>

          {/* Redirects Table */}
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold font-title text-[#7B2428] text-base mb-3">
              Danh Sách Điều Hướng Đang Kích Hoạt
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-serif">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-400 font-sans uppercase text-[10px]">
                    <th className="py-2.5">URL Nguồn</th>
                    <th className="py-2.5">URL Đích</th>
                    <th className="py-2.5">Loại</th>
                    <th className="py-2.5">Lượt Chuyển (Hits)</th>
                    <th className="py-2.5">Lý Do</th>
                    <th className="py-2.5 text-right">Thao Tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {redirects.map((r) => (
                    <tr key={r.id} className="hover:bg-stone-50">
                      <td className="py-3 font-mono font-bold text-[#7B2428]">{r.sourceUrl}</td>
                      <td className="py-3 font-mono text-emerald-800">{r.targetUrl}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${r.type === 301 ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'}`}>
                          {r.type}
                        </span>
                      </td>
                      <td className="py-3 font-mono font-bold">{r.hits}</td>
                      <td className="py-3 text-stone-500">{r.reason || '—'}</td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => onDeleteRedirect(r.id)}
                          className="text-rose-600 hover:text-rose-900 font-bold"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Sitemap.xml & Robots.txt */}
      {activeTab === 'SITEMAP' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sitemap.xml */}
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold font-title text-[#7B2428] text-base flex items-center space-x-2">
                <FileCode className="w-4 h-4 text-[#C6A56B]" />
                <span>Sitemap XML Tự Động Sinh (Sitemap.xml)</span>
              </h3>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(sitemapXml);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-1 rounded text-xs flex items-center space-x-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Đã sao chép' : 'Sao chép XML'}</span>
              </button>
            </div>
            <p className="text-xs text-stone-500 font-serif mb-3">
              Chỉ lập chỉ mục các URL công khai, không chứa trang cá nhân tử vi, phong thủy hoặc /admincp.
            </p>
            <pre className="bg-stone-900 text-stone-200 p-4 rounded-xl text-[11px] font-mono overflow-x-auto max-h-96">
              {sitemapXml}
            </pre>
          </div>

          {/* Robots.txt Editor */}
          <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold font-title text-[#7B2428] text-base mb-3 flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#C6A56B]" />
              <span>Cấu Hình Tệp Robots.txt</span>
            </h3>
            <p className="text-xs text-stone-500 font-serif mb-3">
              Hướng dẫn bọ tìm kiếm Googlebot không lập chỉ mục các phân vùng quản trị và dữ liệu mật.
            </p>
            <textarea
              rows={12}
              value={formData.robotsTxtContent}
              onChange={(e) => setFormData({ ...formData, robotsTxtContent: e.target.value })}
              className="w-full bg-stone-900 text-stone-100 p-4 rounded-xl text-xs font-mono outline-none"
            />
            <button
              onClick={() => onUpdateGlobalSeo(formData)}
              className="mt-3 bg-[#7B2428] hover:bg-[#5C171B] text-white px-5 py-2 rounded-lg font-bold text-xs"
            >
              Lưu Tệp Robots.txt
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: SEO Audit Checklist */}
      {activeTab === 'AUDIT' && (
        <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold font-title text-[#7B2428] text-base flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Báo Cáo Kiểm Định Sức Khỏe SEO Kỹ Thuật (SEO Health Audit)</span>
            </h3>
            <span className="text-xs bg-[#7B2428]/10 text-[#7B2428] px-3 py-1 rounded-full font-bold">
              Phát hiện {auditIssues.length} điểm cần tối ưu
            </span>
          </div>

          {auditIssues.length === 0 ? (
            <div className="text-center py-10 text-emerald-700">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-2" />
              <div className="font-bold text-base">Toàn Bộ Dữ Liệu SEO Hoàn Hảo!</div>
              <div className="text-xs text-stone-500 font-serif">Không phát hiện lỗi trùng slug, thiếu title hay thiếu nguồn tham khảo.</div>
            </div>
          ) : (
            <div className="space-y-3">
              {auditIssues.map((iss) => (
                <div 
                  key={iss.id} 
                  className={`p-4 rounded-xl border flex items-start space-x-3 text-xs font-serif ${
                    iss.type === 'ERROR'
                      ? 'bg-rose-50/70 border-rose-300 text-rose-950'
                      : iss.type === 'WARNING'
                      ? 'bg-amber-50/70 border-amber-300 text-amber-950'
                      : 'bg-stone-50 border-stone-200 text-stone-800'
                  }`}
                >
                  {iss.type === 'ERROR' ? (
                    <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="font-bold text-sm">{iss.title}</div>
                    <div className="text-stone-600 text-[11px] font-mono mt-0.5">Vị trí: {iss.url}</div>
                    <div className="mt-1 font-sans text-xs">{iss.recommendation}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
