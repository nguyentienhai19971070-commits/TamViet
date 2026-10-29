import React, { useState } from 'react';
import { Sparkles, Coins, HelpCircle, CheckCircle2, RotateCcw, Volume2, Play, Pause, BookOpen, AlertCircle } from 'lucide-react';
import { DivinationResult, HexagramLine } from '../types';
import { tossThreeCoins, compileDivination } from '../services/ichingEngine';
import { ttsService } from '../services/ttsService';

export const KinhDichModule: React.FC = () => {
  const [inquiry, setInquiry] = useState('Định hướng công danh sự nghiệp và việc hợp tác kinh doanh năm nay');
  const [category, setCategory] = useState<DivinationResult['category']>('Công Danh - Thi Cử');
  const [currentLines, setCurrentLines] = useState<HexagramLine[]>([]);
  const [isTossing, setIsTossing] = useState(false);
  const [lastCoins, setLastCoins] = useState<[number, number, number] | null>(null);
  const [result, setResult] = useState<DivinationResult | null>(null);
  const [ttsPlaying, setTtsPlaying] = useState(false);

  // Tiến hành gieo 1 hào (cần gieo 6 lần để hoàn thành 6 hào của quẻ)
  const handleTossLine = () => {
    if (currentLines.length >= 6) return;

    setIsTossing(true);
    setTimeout(() => {
      setIsTossing(false);
      const toss = tossThreeCoins();
      setLastCoins(toss.coins);

      const newLine: HexagramLine = {
        position: currentLines.length + 1,
        isYang: toss.isYang,
        isChanging: toss.isChanging,
        coinsSum: toss.sum
      };

      const updated = [...currentLines, newLine];
      setCurrentLines(updated);

      if (updated.length === 6) {
        // Hoàn thành đủ 6 hào -> lập quẻ
        const divResult = compileDivination(inquiry, category, updated);
        setResult(divResult);
      }
    }, 600);
  };

  const handleReset = () => {
    setCurrentLines([]);
    setLastCoins(null);
    setResult(null);
  };

  const toggleTTS = (text: string) => {
    if (ttsPlaying) {
      ttsService.stop();
      setTtsPlaying(false);
    } else {
      ttsService.speak(text, 1.0);
      setTtsPlaying(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Banner */}
      <div className="bg-[#30241D] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B] shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#7B2428] border border-[#C6A56B]/60 px-3.5 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
            <Coins className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>Kinh Dịch Chiêm Bốc – 64 Quẻ Chu Dịch Cổ Truyền</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-title text-[#F8F4EC] tracking-wide mb-3">
            GIEO QUẺ KINH DỊCH – ĐỒNG XU LẠC THƯ
          </h1>
          <p className="text-stone-300 font-serif text-sm sm:text-base leading-relaxed">
            Thành tâm chiêm bái, gieo 6 lượt đồng xu tìm Quẻ Gốc, thấu triệt hào động và suy ngẫm Quẻ Biến để định hướng cát hung cho mọi sự vụ đời sống.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Đài Gieo Quẻ (Col 5) */}
        <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-2xl p-6 shadow-md space-y-5">
          <h3 className="font-bold font-title text-[#7B2428] text-base border-b border-stone-200 pb-2">
            1. Khởi Tâm Thỉnh Vấn
          </h3>

          <div className="space-y-3 text-xs font-serif">
            <div>
              <label className="block text-stone-700 font-bold mb-1">Phương diện thỉnh cầu:</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DivinationResult['category'])}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 font-sans font-bold"
              >
                <option value="Công Danh - Thi Cử">Công Danh – Sự Nghiệp & Thi Cử</option>
                <option value="Tài Vận">Tài Vận – Kinh Doanh & Đầu Tư</option>
                <option value="Gia Đạo">Gia Đạo – Tình Duyên & Hôn Nhân</option>
                <option value="Sức Khỏe">Sức Khỏe – Bình An Bản Mệnh</option>
                <option value="Xuất Hành - Hợp Tác">Xuất Hành – Khởi Sự & Hợp Tác</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-700 font-bold mb-1">Nội dung sự việc cần soi chiếu:</label>
              <textarea
                rows={2}
                value={inquiry}
                onChange={(e) => setInquiry(e.target.value)}
                placeholder="Ghi rõ điều bạn đang phân vân cầu xin lời khuyên từ Dịch học..."
                className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 text-xs"
              />
            </div>
          </div>

          {/* Mô phỏng 3 đồng xu Lạc Thư */}
          <div className="bg-[#F8F4EC] border-2 border-dashed border-[#C6A56B] rounded-2xl p-6 text-center space-y-4">
            <span className="text-xs text-stone-500 font-serif block">
              Lượt gieo: <strong className="text-[#7B2428] text-sm">{currentLines.length}/6 hào</strong>
            </span>

            {/* 3 Đồng tiền cổ hiển thị */}
            <div className="flex justify-center space-x-4">
              {[0, 1, 2].map((idx) => {
                const coinVal = lastCoins ? lastCoins[idx] : 3;
                return (
                  <div
                    key={idx}
                    className={`w-14 h-14 rounded-full border-4 flex items-center justify-center font-bold text-xs shadow-md transition-transform ${
                      isTossing ? 'rotate-180 scale-110' : ''
                    } ${
                      coinVal === 3
                        ? 'bg-amber-100 border-[#C6A56B] text-amber-900'
                        : 'bg-stone-200 border-stone-400 text-stone-700'
                    }`}
                  >
                    <div className="w-4 h-4 border border-current rounded-sm flex items-center justify-center text-[9px]">
                      {coinVal === 3 ? 'D' : 'A'}
                    </div>
                  </div>
                );
              })}
            </div>

            {lastCoins && (
              <div className="text-xs text-stone-600 font-mono">
                Tổng điểm: <strong>{lastCoins.reduce((a, b) => a + b, 0)}</strong> (
                {lastCoins.reduce((a, b) => a + b, 0) === 9 ? 'Lão Dương – Động' :
                 lastCoins.reduce((a, b) => a + b, 0) === 6 ? 'Lão Âm – Động' :
                 lastCoins.reduce((a, b) => a + b, 0) === 7 ? 'Thiếu Dương' : 'Thiếu Âm'})
              </div>
            )}

            <button
              onClick={handleTossLine}
              disabled={isTossing || currentLines.length >= 6}
              className="w-full bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-white font-bold py-3 rounded-xl text-sm shadow-md transition flex items-center justify-center space-x-2"
            >
              {isTossing ? (
                <span>Đang Lắc Đồng Xu...</span>
              ) : currentLines.length >= 6 ? (
                <span>Đã Hoàn Thành 6 Hào</span>
              ) : (
                <>
                  <Coins className="w-4 h-4 text-[#C6A56B]" />
                  <span>Gieo Hào Thứ {currentLines.length + 1}</span>
                </>
              )}
            </button>

            {currentLines.length > 0 && (
              <button
                onClick={handleReset}
                className="text-xs text-stone-500 hover:text-[#7B2428] underline flex items-center justify-center space-x-1 mx-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Gieo Lại Từ Đầu</span>
              </button>
            )}
          </div>
        </div>

        {/* Kết quả Luận Quẻ (Col 7) */}
        <div className="lg:col-span-7">
          {!result ? (
            <div className="bg-[#FFFDF9] border border-stone-200 rounded-2xl p-10 text-center text-stone-400 flex flex-col items-center justify-center min-h-[420px]">
              <Sparkles className="w-12 h-12 text-[#C6A56B] mb-3 opacity-60" />
              <h4 className="text-lg font-bold font-title text-[#7B2428] mb-1">Chưa Hoàn Tất 6 Lần Gieo</h4>
              <p className="text-xs text-stone-500 font-serif max-w-sm">
                Vui lòng gieo đủ 6 lượt đồng xu ở bảng bên trái từ Hào 1 (Sơ Hào) lên Hào 6 (Thượng Hào) để hoàn tất quẻ đồ.
              </p>

              {/* Tiến trình hào đang gieo */}
              {currentLines.length > 0 && (
                <div className="mt-6 w-48 space-y-1.5 flex flex-col-reverse">
                  {currentLines.map((l) => (
                    <div key={l.position} className="flex items-center space-x-2 text-xs">
                      <span className="text-[10px] text-stone-400 font-mono w-4">H{l.position}</span>
                      {l.isYang ? (
                        <div className="h-2 flex-1 bg-[#7B2428] rounded"></div>
                      ) : (
                        <div className="flex-1 flex space-x-1">
                          <div className="h-2 flex-1 bg-[#7B2428] rounded"></div>
                          <div className="h-2 flex-1 bg-[#7B2428] rounded"></div>
                        </div>
                      )}
                      {l.isChanging && <span className="text-[10px] text-amber-700 font-bold">*Động</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              {/* Header Kết Quả Quẻ */}
              <div className="flex flex-wrap justify-between items-start border-b border-[#C6A56B]/40 pb-4 gap-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs bg-[#7B2428] text-white px-2.5 py-0.5 rounded-full font-bold">
                      Quẻ số {result.originalHexagram.number}/64
                    </span>
                    <span className="text-xs font-mono text-stone-500">{result.castTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-title text-[#7B2428] mt-1.5">
                    {result.originalHexagram.name} ({result.originalHexagram.chineseName})
                  </h3>
                  <div className="text-xs text-stone-600 font-serif">
                    Thượng quái: {result.originalHexagram.upperTrigram} • Hạ quái: {result.originalHexagram.lowerTrigram}
                  </div>
                </div>

                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    result.interpretation.overallVerdict === 'Đại Cát'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : result.interpretation.overallVerdict === 'Tiểu Hung'
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : 'bg-amber-100 text-amber-800 border border-amber-300'
                  }`}>
                    {result.interpretation.overallVerdict}
                  </span>
                </div>
              </div>

              {/* Hiển thị Quẻ Gốc và Quẻ Biến song song */}
              <div className="grid grid-cols-2 gap-4 bg-stone-50 p-4 rounded-xl border border-stone-200">
                {/* Quẻ Gốc */}
                <div className="text-center space-y-2">
                  <div className="font-bold text-xs text-[#7B2428] uppercase">QUẺ GỐC</div>
                  <div className="w-28 mx-auto flex flex-col-reverse space-y-1.5 space-y-reverse py-2">
                    {result.lines.map((l) => (
                      <div key={l.position} className="flex items-center space-x-1">
                        {l.isYang ? (
                          <div className={`h-2 flex-1 rounded ${l.isChanging ? 'bg-amber-600' : 'bg-[#7B2428]'}`}></div>
                        ) : (
                          <div className="flex-1 flex space-x-1">
                            <div className={`h-2 flex-1 rounded ${l.isChanging ? 'bg-amber-600' : 'bg-[#7B2428]'}`}></div>
                            <div className={`h-2 flex-1 rounded ${l.isChanging ? 'bg-amber-600' : 'bg-[#7B2428]'}`}></div>
                          </div>
                        )}
                        {l.isChanging && <span className="text-[10px] text-amber-700 font-bold">○</span>}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-bold">{result.originalHexagram.name}</div>
                </div>

                {/* Quẻ Biến nếu có */}
                <div className="text-center space-y-2 border-l border-stone-200">
                  <div className="font-bold text-xs text-stone-500 uppercase">
                    {result.transformedHexagram ? 'QUẺ BIẾN (HẬU VẬN)' : 'KHÔNG CÓ QUẺ BIẾN'}
                  </div>
                  {result.transformedHexagram ? (
                    <>
                      <div className="w-28 mx-auto flex flex-col-reverse space-y-1.5 space-y-reverse py-2">
                        {result.lines.map((l) => {
                          const isTransYang = l.isChanging ? !l.isYang : l.isYang;
                          return (
                            <div key={l.position} className="flex items-center space-x-1">
                              {isTransYang ? (
                                <div className="h-2 flex-1 bg-stone-800 rounded"></div>
                              ) : (
                                <div className="flex-1 flex space-x-1">
                                  <div className="h-2 flex-1 bg-stone-800 rounded"></div>
                                  <div className="h-2 flex-1 bg-stone-800 rounded"></div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="text-xs font-bold text-stone-800">{result.transformedHexagram.name}</div>
                    </>
                  ) : (
                    <div className="text-xs text-stone-400 italic pt-6">
                      Quẻ thuần tĩnh, vạn sự giữ ổn định như ban đầu.
                    </div>
                  )}
                </div>
              </div>

              {/* Lời Thoán & Luận Giải Chi Tiết */}
              <div className="space-y-4 text-xs font-serif leading-relaxed text-stone-800">
                <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200">
                  <span className="font-bold text-[#7B2428] block mb-1">Thoán Từ Cổ Truyền:</span>
                  <p className="italic">{result.originalHexagram.judgement}</p>
                </div>

                <div>
                  <span className="font-bold text-stone-900 block mb-1 text-sm">
                    Luận Giải Về Sự Vụ: "{result.inquiry}"
                  </span>
                  <p className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                    {result.interpretation.inquirySpecificAdvice}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-stone-900 block mb-1">Chỉ Dẫn Hành Động Cát Tường:</span>
                  <p className="text-stone-700 bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-200 text-emerald-950">
                    {result.interpretation.actionGuidance}
                  </p>
                </div>
              </div>

              {/* Thuyết Minh Âm Thanh */}
              <div className="pt-3 border-t border-stone-200 flex justify-between items-center">
                <button
                  onClick={() => toggleTTS(result.originalHexagram.name + '. ' + result.interpretation.inquirySpecificAdvice + '. ' + result.interpretation.actionGuidance)}
                  className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
                >
                  {ttsPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{ttsPlaying ? 'Tạm Dừng Thuyết Minh' : 'Nghe Thuyết Minh Lời Quẻ'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
