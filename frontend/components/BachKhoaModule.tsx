import React, { useState } from 'react';
import { EncyclopediaArticle } from '../types';
import { INITIAL_ARTICLES } from '../services/mockDatabase';
import { BookOpen, Clock, Tag, Share2, Bookmark, Volume2 } from 'lucide-react';
import { ttsService } from '../services/ttsService';

export const BachKhoaModule: React.FC = () => {
  const [articles, setArticles] = useState<EncyclopediaArticle[]>(INITIAL_ARTICLES);
  const [selectedArticle, setSelectedArticle] = useState<EncyclopediaArticle>(INITIAL_ARTICLES[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Banner */}
      <div className="bg-[#7B2428] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B] shadow-xl">
        <div className="inline-flex items-center space-x-2 bg-[#5C171B] border border-[#C6A56B]/40 px-3 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
          <BookOpen className="w-3.5 h-3.5 text-[#C6A56B]" />
          <span>Kho Tàng Văn Hiến & Di Sản Dân Gian</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-title tracking-wide mb-2">
          BÁCH KHOA TÍN NGƯỠNG VIỆT NAM
        </h1>
        <p className="text-[#E8D4AE] font-serif text-sm sm:text-base max-w-2xl leading-relaxed">
          Hệ thống bài viết khảo cứu công phu về phong tục thờ tự, đạo Mẫu, đình đền miếu, 60 hoa giáp và triết lý sống nhân văn của người Việt.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Danh sách bài viết (Col 4) */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="font-bold font-title text-[#7B2428] text-base mb-2">Chuyên Đề Tuyển Chọn</h3>
          {articles.map((art) => {
            const isSelected = selectedArticle.id === art.id;
            return (
              <div
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                className={`p-4 rounded-xl border cursor-pointer transition ${
                  isSelected
                    ? 'bg-[#7B2428] text-[#F8F4EC] border-[#C6A56B] shadow-md'
                    : 'bg-white border-stone-200 hover:border-[#C6A56B] text-stone-800'
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-wider ${
                  isSelected ? 'text-[#E8D4AE]' : 'text-stone-500'
                }`}>
                  {art.category}
                </span>
                <h4 className="text-sm font-bold font-title mt-1 mb-1.5 leading-snug">
                  {art.title}
                </h4>
                <p className={`text-xs line-clamp-2 font-serif ${
                  isSelected ? 'text-stone-200' : 'text-stone-600'
                }`}>
                  {art.excerpt}
                </p>
              </div>
            );
          })}
        </div>

        {/* Nội dung bài viết chi tiết (Col 8) */}
        <div className="lg:col-span-8">
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 sm:p-10 shadow-lg">
            <div className="border-b-2 border-[#C6A56B]/30 pb-4 mb-6">
              <span className="text-xs bg-[#7B2428]/10 text-[#7B2428] px-3 py-1 rounded-full font-bold">
                {selectedArticle.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-title text-[#7B2428] mt-3 mb-2 leading-tight">
                {selectedArticle.title}
              </h2>
              <div className="flex items-center space-x-4 text-xs text-stone-500 font-serif">
                <span className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Đọc: {selectedArticle.readingTime}</span>
                </span>
                <span>•</span>
                <span>Cập nhật: {selectedArticle.updatedAt}</span>
              </div>
            </div>

            {/* Trích yếu */}
            <div className="bg-[#F8F4EC] border-l-4 border-[#C6A56B] p-4 rounded-r-lg font-serif italic text-stone-700 text-sm mb-6">
              "{selectedArticle.excerpt}"
            </div>

            {/* Thân bài viết */}
            <div className="font-serif text-stone-800 leading-relaxed text-sm sm:text-base whitespace-pre-line space-y-4">
              {selectedArticle.content}
            </div>

            {/* Nguồn tài liệu tham khảo */}
            <div className="mt-8 pt-4 border-t border-stone-200 flex justify-between items-center text-xs text-stone-500">
              <div>
                <strong>Nguồn trích dẫn:</strong> {selectedArticle.source}
              </div>
              <button
                onClick={() => ttsService.speak(selectedArticle.title + '. ' + selectedArticle.content, 1.0)}
                className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-3 py-1.5 rounded-full flex items-center space-x-1.5"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Nghe Bài Viết</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
