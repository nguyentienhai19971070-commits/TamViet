import React, { useState } from 'react';
import { FolderTree, Plus, Edit3, Trash2, Save, X, Globe, CheckCircle2 } from 'lucide-react';
import { CmsCategory, GlobalSeoSettings } from '../../types';

interface CategoriesManagerProps {
  categories: CmsCategory[];
  globalSeo: GlobalSeoSettings;
  onSaveCategory: (cat: CmsCategory) => void;
  onDeleteCategory: (id: string) => void;
}

export const CategoriesManager: React.FC<CategoriesManagerProps> = ({
  categories,
  globalSeo,
  onSaveCategory,
  onDeleteCategory
}) => {
  const [editingCategory, setEditingCategory] = useState<CmsCategory | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [parentId, setParentId] = useState('');
  const [description, setDescription] = useState('');
  const [introContent, setIntroContent] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [focusKeyword, setFocusKeyword] = useState('');

  const handleStartCreate = () => {
    setEditingCategory(null);
    setIsCreating(true);
    setName('');
    setSlug('');
    setParentId('');
    setDescription('');
    setIntroContent('');
    setSeoTitle('');
    setMetaDescription('');
    setFocusKeyword('');
  };

  const handleStartEdit = (cat: CmsCategory) => {
    setEditingCategory(cat);
    setIsCreating(false);
    setName(cat.name);
    setSlug(cat.slug);
    setParentId(cat.parentId || '');
    setDescription(cat.description);
    setIntroContent(cat.introContent || '');
    setSeoTitle(cat.seo.seoTitle);
    setMetaDescription(cat.seo.metaDescription);
    setFocusKeyword(cat.seo.focusKeyword);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) {
      alert('Vui lòng nhập tên danh mục và slug.');
      return;
    }

    const updatedCat: CmsCategory = {
      id: editingCategory ? editingCategory.id : 'cat-' + (Date.now() % 10000),
      name,
      slug,
      parentId: parentId || undefined,
      description,
      introContent,
      postCount: editingCategory ? editingCategory.postCount : 0,
      seo: {
        seoTitle: seoTitle || `${name} | ${globalSeo.siteName}`,
        metaDescription: metaDescription || description,
        focusKeyword,
        secondaryKeywords: '',
        slug,
        robotsIndex: true,
        robotsFollow: true,
        breadcrumbTitle: name
      }
    };

    onSaveCategory(updatedCat);
    setEditingCategory(null);
    setIsCreating(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm flex justify-between items-center">
        <div>
          <h3 className="font-bold font-title text-[#7B2428] text-lg">Cấu Trúc Danh Mục Chuyên Mục</h3>
          <p className="text-xs text-stone-500 font-serif">Quản lý phân cấp cha/con, giới thiệu trang danh mục và tối ưu hóa SEO độc lập.</p>
        </div>
        <button
          onClick={handleStartCreate}
          className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
        >
          <Plus className="w-4 h-4 text-[#C6A56B]" />
          <span>Thêm Danh Mục Mới</span>
        </button>
      </div>

      {/* Editor Modal / Panel */}
      {(isCreating || editingCategory) && (
        <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center border-b border-stone-200 pb-3 mb-4">
            <h4 className="font-bold font-title text-[#7B2428] text-sm">
              {editingCategory ? `Chỉnh Sửa Danh Mục: ${editingCategory.name}` : 'Tạo Danh Mục Mới'}
            </h4>
            <button onClick={() => { setEditingCategory(null); setIsCreating(false); }} className="text-stone-400 hover:text-stone-700">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4 text-xs font-serif">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Tên Danh Mục *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (!slug || isCreating) {
                      setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                    }
                  }}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Đường Dẫn Slug *</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Danh Mục Cha (Cấp bậc)</label>
                <select
                  value={parentId}
                  onChange={(e) => setParentId(e.target.value)}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
                >
                  <option value="">(Cấp Cao Nhất – Không có cha)</option>
                  {categories.filter(c => !editingCategory || c.id !== editingCategory.id).map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Mô Tả Ngắn (Description)</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50"
              />
            </div>

            {/* SEO Danh mục */}
            <div className="pt-2 border-t border-stone-200">
              <span className="font-bold text-[#7B2428] block mb-2">Cấu Hình Thẻ SEO Danh Mục:</span>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 mb-1">SEO Title Danh Mục</label>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    placeholder="VD: Danh Mục Văn Khấn Cổ Truyền | TÂM VIỆT"
                    className="w-full border border-stone-300 rounded-lg px-3 py-1.5 bg-stone-50 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1">Từ Khóa Trọng Tâm</label>
                  <input
                    type="text"
                    value={focusKeyword}
                    onChange={(e) => setFocusKeyword(e.target.value)}
                    placeholder="văn khấn cổ truyền"
                    className="w-full border border-stone-300 rounded-lg px-3 py-1.5 bg-stone-50 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => { setEditingCategory(null); setIsCreating(false); }}
                className="px-4 py-2 border border-stone-300 rounded-lg text-stone-600 font-bold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#7B2428] hover:bg-[#5C171B] text-white rounded-lg font-bold"
              >
                Lưu Danh Mục
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories List */}
      <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat.id} className="p-4 rounded-xl border border-stone-200 bg-white flex justify-between items-center">
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-stone-900 text-sm">{cat.name}</h4>
                  <span className="text-[10px] bg-stone-100 text-stone-600 font-mono px-2 py-0.5 rounded">
                    /{cat.slug}
                  </span>
                </div>
                <p className="text-xs text-stone-500 font-serif mt-1">{cat.description}</p>
                <div className="text-[11px] text-emerald-800 font-serif mt-1">
                  SEO: <strong>{cat.seo.seoTitle}</strong>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleStartEdit(cat)}
                  className="text-stone-700 hover:text-[#7B2428] font-bold text-xs"
                >
                  Sửa SEO & Nội Dung
                </button>
                <button
                  onClick={() => onDeleteCategory(cat.id)}
                  className="text-rose-600 hover:text-rose-900 font-bold text-xs"
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
