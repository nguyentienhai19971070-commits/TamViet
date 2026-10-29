import React, { useState } from 'react';
import { 
  FileText, Plus, Search, Edit3, Trash2, Globe, 
  Calendar, CheckCircle2, Clock, BookOpen, AlertCircle, 
  Save, Eye, ArrowLeft, History 
} from 'lucide-react';
import { CmsArticle, CmsCategory, GlobalSeoSettings } from '../../types';
import { generateSerpPreview } from '../../services/seoEngine';

interface ArticlesManagerProps {
  articles: CmsArticle[];
  categories: CmsCategory[];
  globalSeo: GlobalSeoSettings;
  onSaveArticle: (article: CmsArticle) => void;
  onDeleteArticle: (id: string) => void;
}

export const ArticlesManager: React.FC<ArticlesManagerProps> = ({
  articles,
  categories,
  globalSeo,
  onSaveArticle,
  onDeleteArticle
}) => {
  const [selectedArticle, setSelectedArticle] = useState<CmsArticle | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [activeEditorTab, setActiveEditorTab] = useState<'CONTENT' | 'SEO' | 'REVISIONS'>('CONTENT');

  // Form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [author, setAuthor] = useState('');
  const [sourceCitation, setSourceCitation] = useState('');
  const [status, setStatus] = useState<'DRAFT' | 'PUBLISHED' | 'SCHEDULED'>('DRAFT');

  // SEO Form states
  const [seoTitle, setSeoTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [focusKeyword, setFocusKeyword] = useState('');
  const [secondaryKeywords, setSecondaryKeywords] = useState('');
  const [robotsIndex, setRobotsIndex] = useState(true);
  const [robotsFollow, setRobotsFollow] = useState(true);

  const filteredArticles = articles.filter(a => {
    if (filterCategory !== 'ALL' && a.categoryId !== filterCategory) return false;
    if (searchTerm && !a.title.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const handleStartCreate = () => {
    setSelectedArticle(null);
    setIsCreating(true);
    setTitle('');
    setSlug('');
    setCategoryId(categories[0]?.id || '');
    setExcerpt('');
    setContent('');
    setFeaturedImage('https://picsum.photos/id/1029/800/450');
    setAuthor('Ban Biên Tập Tâm Việt');
    setSourceCitation('');
    setStatus('PUBLISHED');

    setSeoTitle('');
    setMetaDescription('');
    setFocusKeyword('');
    setSecondaryKeywords('');
    setRobotsIndex(true);
    setRobotsFollow(true);
    setActiveEditorTab('CONTENT');
  };

  const handleStartEdit = (article: CmsArticle) => {
    setSelectedArticle(article);
    setIsCreating(false);
    setTitle(article.title);
    setSlug(article.slug);
    setCategoryId(article.categoryId);
    setExcerpt(article.excerpt);
    setContent(article.content);
    setFeaturedImage(article.featuredImage);
    setAuthor(article.author);
    setSourceCitation(article.sourceCitation || '');
    setStatus(article.status);

    setSeoTitle(article.seo.seoTitle || article.title);
    setMetaDescription(article.seo.metaDescription || article.excerpt);
    setFocusKeyword(article.seo.focusKeyword || '');
    setSecondaryKeywords(article.seo.secondaryKeywords || '');
    setRobotsIndex(article.seo.robotsIndex);
    setRobotsFollow(article.seo.robotsFollow);
    setActiveEditorTab('CONTENT');
  };

  const handleAutoSlug = (text: string) => {
    setTitle(text);
    if (!slug || isCreating) {
      const generated = text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      setSlug(generated);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      alert('Vui lòng nhập tiêu đề và đường dẫn slug bài viết.');
      return;
    }

    const updatedArticle: CmsArticle = {
      id: selectedArticle ? selectedArticle.id : 'art-' + (Date.now() % 100000),
      title,
      slug,
      categoryId,
      tags: ['Tâm Việt', 'Văn Hóa'],
      excerpt,
      content,
      featuredImage,
      author,
      sourceCitation,
      status,
      publishedAt: selectedArticle?.publishedAt || new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      readingTime: `${Math.ceil(content.split(' ').length / 150)} phút`,
      seo: {
        seoTitle: seoTitle || title,
        metaDescription: metaDescription || excerpt,
        focusKeyword,
        secondaryKeywords,
        slug,
        robotsIndex,
        robotsFollow,
        breadcrumbTitle: title
      },
      revisions: selectedArticle ? [
        ...selectedArticle.revisions,
        {
          id: 'rev-' + Date.now(),
          timestamp: new Date().toLocaleString('vi-VN'),
          author,
          summary: 'Cập nhật nội dung & SEO từ CMS AdminCP',
          content
        }
      ] : []
    };

    onSaveArticle(updatedArticle);
    setSelectedArticle(null);
    setIsCreating(false);
  };

  // Live SERP Preview
  const currentSerp = generateSerpPreview(
    {
      seoTitle: seoTitle || title,
      metaDescription: metaDescription || excerpt,
      focusKeyword,
      secondaryKeywords,
      slug,
      robotsIndex,
      robotsFollow
    },
    globalSeo
  );

  return (
    <div className="space-y-6">
      {/* Editor View */}
      {(isCreating || selectedArticle) ? (
        <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-stone-200 pb-4 mb-6">
            <button
              onClick={() => { setSelectedArticle(null); setIsCreating(false); }}
              className="text-xs text-stone-500 hover:text-[#7B2428] flex items-center space-x-1.5 font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay Lại Danh Sách Bài Viết</span>
            </button>

            {/* Tab switch */}
            <div className="flex bg-stone-100 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveEditorTab('CONTENT')}
                className={`px-3 py-1.5 rounded-lg transition ${activeEditorTab === 'CONTENT' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
              >
                Nội Dung Soạn Thảo
              </button>
              <button
                type="button"
                onClick={() => setActiveEditorTab('SEO')}
                className={`px-3 py-1.5 rounded-lg transition ${activeEditorTab === 'SEO' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
              >
                SEO & Hiển Thị Tìm Kiếm
              </button>
              {selectedArticle && (
                <button
                  type="button"
                  onClick={() => setActiveEditorTab('REVISIONS')}
                  className={`px-3 py-1.5 rounded-lg transition ${activeEditorTab === 'REVISIONS' ? 'bg-[#7B2428] text-white shadow' : 'text-stone-600'}`}
                >
                  Lịch Sử Phiên Bản ({selectedArticle.revisions.length})
                </button>
              )}
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            {activeEditorTab === 'CONTENT' && (
              <div className="space-y-4 text-xs font-serif">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Tiêu Đề Bài Viết *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => handleAutoSlug(e.target.value)}
                    placeholder="Nhập tiêu đề bài viết..."
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 text-base font-bold font-title text-[#7B2428] bg-stone-50 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Đường Dẫn Slug (URL) *</label>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Chuyên Mục</label>
                    <select
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans"
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Trạng Thái</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as 'DRAFT' | 'PUBLISHED' | 'SCHEDULED')}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans font-bold"
                    >
                      <option value="PUBLISHED">Xuất bản công khai</option>
                      <option value="DRAFT">Lưu bản nháp (Draft)</option>
                      <option value="SCHEDULED">Hẹn giờ đăng</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Trích Đoạn Tóm Tắt (Excerpt)</label>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Tóm tắt nội dung bài viết..."
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Thân Bài Viết (Trình Soạn Thảo Chuyên Sâu)</label>
                  <textarea
                    rows={10}
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Soạn thảo nội dung..."
                    className="w-full border border-stone-300 rounded-lg p-3 bg-stone-50 text-xs font-serif leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Nguồn Trích Dẫn Văn Bản Cổ Truyền</label>
                    <input
                      type="text"
                      value={sourceCitation}
                      onChange={(e) => setSourceCitation(e.target.value)}
                      placeholder="VD: Việt Nam Phong Tục – Phan Kế Bính..."
                      className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Ảnh Đại Diện (URL)</label>
                    <input
                      type="text"
                      value={featuredImage}
                      onChange={(e) => setFeaturedImage(e.target.value)}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono text-[11px]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tab SEO riêng cho từng bài */}
            {activeEditorTab === 'SEO' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs font-serif">
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="font-bold text-stone-700">SEO Title Tùy Chỉnh</label>
                      <span className={`text-[10px] font-mono ${currentSerp.isTitleOptimal ? 'text-emerald-700 font-bold' : 'text-amber-700'}`}>
                        {seoTitle.length}/65 ký tự
                      </span>
                    </div>
                    <input
                      type="text"
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      placeholder={title || 'Nhập tiêu đề hiển thị Google...'}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans text-sm"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="font-bold text-stone-700">Meta Description Tùy Chỉnh</label>
                      <span className={`text-[10px] font-mono ${currentSerp.isDescOptimal ? 'text-emerald-700 font-bold' : 'text-amber-700'}`}>
                        {metaDescription.length}/160 ký tự
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      placeholder={excerpt || 'Mô tả nội dung cho bọ tìm kiếm...'}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Từ Khóa Trọng Tâm (Focus Keyword)</label>
                      <input
                        type="text"
                        value={focusKeyword}
                        onChange={(e) => setFocusKeyword(e.target.value)}
                        placeholder="VD: dâng hương sóc vọng"
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Từ Khóa Phụ (Secondary Keywords)</label>
                      <input
                        type="text"
                        value={secondaryKeywords}
                        onChange={(e) => setSecondaryKeywords(e.target.value)}
                        placeholder="cúng rằm, văn khấn mùng một"
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 pt-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={robotsIndex}
                        onChange={(e) => setRobotsIndex(e.target.checked)}
                        className="rounded text-[#7B2428]"
                      />
                      <span className="font-bold text-stone-800">Cho phép Google lập chỉ mục (index)</span>
                    </label>

                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={robotsFollow}
                        onChange={(e) => setRobotsFollow(e.target.checked)}
                        className="rounded text-[#7B2428]"
                      />
                      <span className="font-bold text-stone-800">Theo dõi liên kết (follow)</span>
                    </label>
                  </div>
                </div>

                {/* Live SERP Preview */}
                <div className="lg:col-span-5">
                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                    <span className="text-xs font-bold text-stone-700 block mb-2">Xem Trước Trên Google (SERP Preview):</span>
                    <div className="bg-white p-3 rounded-lg border border-stone-200 font-sans shadow-sm">
                      <div className="text-[11px] text-stone-500 truncate">{currentSerp.url}</div>
                      <h5 className="text-sm text-[#1a0dab] font-medium hover:underline mt-0.5">{currentSerp.title}</h5>
                      <p className="text-xs text-stone-600 font-serif line-clamp-2 mt-1">{currentSerp.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Revisions Tab */}
            {activeEditorTab === 'REVISIONS' && selectedArticle && (
              <div className="space-y-3">
                <span className="text-xs font-bold text-stone-700 block">Các Bản Lưu Lịch Sử (Revisions):</span>
                {selectedArticle.revisions.length === 0 ? (
                  <div className="text-xs text-stone-500 italic">Chưa có bản sửa đổi nào được ghi nhận.</div>
                ) : (
                  selectedArticle.revisions.map((rev) => (
                    <div key={rev.id} className="p-3 bg-stone-50 border border-stone-200 rounded-lg text-xs flex justify-between items-center">
                      <div>
                        <div className="font-bold text-stone-900">{rev.summary}</div>
                        <div className="text-[11px] text-stone-500 font-serif">Bởi: {rev.author} • {rev.timestamp}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => { setContent(rev.content); alert('Đã khôi phục nội dung từ phiên bản này!'); }}
                        className="text-xs bg-[#7B2428] text-white px-3 py-1 rounded"
                      >
                        Khôi Phục Bản Này
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            <div className="pt-4 border-t border-stone-200 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => { setSelectedArticle(null); setIsCreating(false); }}
                className="px-4 py-2 border border-stone-300 rounded-xl text-stone-600 font-bold text-xs"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-[#7B2428] hover:bg-[#5C171B] text-white rounded-xl font-bold text-xs shadow flex items-center space-x-1.5"
              >
                <Save className="w-4 h-4 text-[#C6A56B]" />
                <span>Lưu & Xuất Bản Bài Viết</span>
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Articles List View */
        <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h3 className="font-bold font-title text-[#7B2428] text-lg">Quản Lý Toàn Bộ Bài Viết CMS</h3>

            <button
              onClick={handleStartCreate}
              className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
            >
              <Plus className="w-4 h-4 text-[#C6A56B]" />
              <span>Viết Bài Mới</span>
            </button>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm tiêu đề bài viết..."
                className="w-full pl-9 pr-3 py-1.5 text-xs border border-stone-300 rounded-lg bg-stone-50 outline-none"
              />
            </div>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="border border-stone-300 rounded-lg px-3 py-1.5 text-xs bg-stone-50 font-serif"
            >
              <option value="ALL">Tất cả chuyên mục</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-serif">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 font-sans uppercase text-[10px]">
                  <th className="py-2.5">Tiêu đề bài viết</th>
                  <th className="py-2.5">Chuyên mục</th>
                  <th className="py-2.5">Tác giả</th>
                  <th className="py-2.5">Trạng thái</th>
                  <th className="py-2.5">SEO Score</th>
                  <th className="py-2.5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredArticles.map((art) => (
                  <tr key={art.id} className="hover:bg-stone-50">
                    <td className="py-3 font-medium text-stone-900 max-w-xs truncate">
                      <div className="font-bold text-xs truncate">{art.title}</div>
                      <div className="text-[10px] text-stone-400 font-mono truncate">/{art.slug}</div>
                    </td>
                    <td className="py-3 text-stone-600">
                      {categories.find(c => c.id === art.categoryId)?.name || 'Chưa phân loại'}
                    </td>
                    <td className="py-3 text-stone-600">{art.author}</td>
                    <td className="py-3">
                      <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold">
                        {art.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className="text-emerald-700 font-bold font-mono">92/100 (Tốt)</span>
                    </td>
                    <td className="py-3 text-right space-x-2">
                      <button
                        onClick={() => handleStartEdit(art)}
                        className="text-stone-700 hover:text-[#7B2428] font-bold"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => onDeleteArticle(art.id)}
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
      )}
    </div>
  );
};
