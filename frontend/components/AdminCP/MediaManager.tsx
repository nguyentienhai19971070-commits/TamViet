import React, { useState } from 'react';
import { Image, Upload, Search, Trash2, Edit3, Check, Copy } from 'lucide-react';
import { MediaAsset } from '../../types';

interface MediaManagerProps {
  mediaList: MediaAsset[];
  onAddMedia: (media: MediaAsset) => void;
  onDeleteMedia: (id: string) => void;
  onUpdateMediaAlt: (id: string, altText: string) => void;
}

export const MediaManager: React.FC<MediaManagerProps> = ({
  mediaList,
  onAddMedia,
  onDeleteMedia,
  onUpdateMediaAlt
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(mediaList[0] || null);
  const [editAlt, setEditAlt] = useState(selectedAsset?.altText || '');
  const [copied, setCopied] = useState(false);

  const filteredMedia = mediaList.filter(m =>
    m.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.altText.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (asset: MediaAsset) => {
    setSelectedAsset(asset);
    setEditAlt(asset.altText);
  };

  const handleUploadMock = () => {
    const newMedia: MediaAsset = {
      id: 'med-' + (Date.now() % 100000),
      fileName: 'anh-phong-thuy-thang-long.jpg',
      url: `https://picsum.photos/id/${Math.floor(Math.random() * 50) + 1000}/800/600`,
      fileSize: 155,
      dimensions: '1920x1080',
      mimeType: 'image/jpeg',
      altText: 'Không gian phong thủy tàng phong tụ khí truyền thống',
      caption: 'Ảnh minh họa không gian sinh khí',
      uploadedAt: new Date().toISOString().split('T')[0],
      usedInCount: 1
    };
    onAddMedia(newMedia);
    setSelectedAsset(newMedia);
    setEditAlt(newMedia.altText);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm flex flex-wrap justify-between items-center gap-3">
        <div>
          <h3 className="font-bold font-title text-[#7B2428] text-lg">Thư Viện Ảnh & Media Assets</h3>
          <p className="text-xs text-stone-500 font-serif">Tối ưu hóa hình ảnh, quản lý thuộc tính Alt Text chuẩn SEO và kích thước hiển thị.</p>
        </div>

        <button
          onClick={handleUploadMock}
          className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
        >
          <Upload className="w-4 h-4 text-[#C6A56B]" />
          <span>Tải Lên Media Mới</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Media Grid (8 cols) */}
        <div className="lg:col-span-8 bg-[#FFFDF9] border border-stone-200 rounded-2xl p-6 shadow-sm">
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm theo tên file hoặc thẻ alt text..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-stone-300 rounded-lg bg-stone-50 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filteredMedia.map((m) => {
              const isSelected = selectedAsset?.id === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => handleSelect(m)}
                  className={`border-2 rounded-xl overflow-hidden cursor-pointer transition p-1 bg-white relative ${
                    isSelected ? 'border-[#7B2428] ring-2 ring-[#C6A56B]/50' : 'border-stone-200 hover:border-[#C6A56B]'
                  }`}
                >
                  <img src={m.url} alt={m.altText} className="w-full h-28 object-cover rounded-lg" />
                  <div className="p-1.5 text-[10px] font-mono truncate text-stone-700">{m.fileName}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Asset Details (4 cols) */}
        <div className="lg:col-span-4">
          {selectedAsset ? (
            <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4 text-xs font-serif">
              <h4 className="font-bold font-title text-[#7B2428] text-sm border-b border-stone-200 pb-2">
                Chi Tiết Tệp Media
              </h4>

              <img src={selectedAsset.url} alt={selectedAsset.altText} className="w-full h-40 object-cover rounded-xl border border-stone-300 shadow" />

              <div className="space-y-1.5 text-stone-600">
                <div>Tên file: <strong className="text-stone-900 font-mono">{selectedAsset.fileName}</strong></div>
                <div>Kích thước: <strong className="text-stone-900 font-mono">{selectedAsset.dimensions}</strong> ({selectedAsset.fileSize} KB)</div>
                <div>Số bài viết đang sử dụng: <strong className="text-[#7B2428] font-bold">{selectedAsset.usedInCount} bài</strong></div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Thẻ Alt Text (Tối Ưu SEO Ảnh) *</label>
                <textarea
                  rows={2}
                  value={editAlt}
                  onChange={(e) => setEditAlt(e.target.value)}
                  className="w-full border border-stone-300 rounded-lg p-2 bg-stone-50 text-xs"
                />
                <button
                  onClick={() => {
                    onUpdateMediaAlt(selectedAsset.id, editAlt);
                    alert('Đã cập nhật Alt Text thành công!');
                  }}
                  className="mt-1.5 text-[11px] bg-[#7B2428] text-white px-3 py-1 rounded font-bold"
                >
                  Lưu Thẻ Alt Text
                </button>
              </div>

              <div className="pt-2 border-t border-stone-200 flex justify-between items-center">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(selectedAsset.url);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="text-stone-600 hover:text-stone-900 flex items-center space-x-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Đã sao chép URL' : 'Sao chép URL'}</span>
                </button>

                <button
                  onClick={() => onDeleteMedia(selectedAsset.id)}
                  className="text-rose-600 hover:text-rose-900 font-bold"
                >
                  Xóa Ảnh
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-8 text-center text-stone-400 text-xs">
              Chọn một ảnh để xem và chỉnh sửa thuộc tính SEO.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
