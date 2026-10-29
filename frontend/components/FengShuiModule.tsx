import React, { useState, useRef } from 'react';
import { UserProfile, FengShuiAnalysis } from '../types';
import { analyzeFengShuiSpace } from '../services/geminiService';
import { ttsService } from '../services/ttsService';
import { PrintReportModal } from './PrintReportModal';
import { 
  Camera, Upload, Eye, CheckCircle2, AlertTriangle, 
  Lightbulb, Volume2, Play, Pause, Send, Compass, Sparkles, Printer 
} from 'lucide-react';

interface FengShuiModuleProps {
  currentUser: UserProfile;
  onUpdateUsage: (type: 'fengShuiAnalyses') => void;
}

export const FengShuiModule: React.FC<FengShuiModuleProps> = ({ currentUser, onUpdateUsage }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [spaceType, setSpaceType] = useState<string>('Phòng khách');
  const [direction, setDirection] = useState<string>('Hướng Nam');
  const [birthYear, setBirthYear] = useState<string>('1990 (Canh Ngọ)');
  const [notes, setNotes] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<Partial<FengShuiAnalysis> | null>(null);
  const [ttsPlaying, setTtsPlaying] = useState<boolean>(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Xử lý upload ảnh
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Chọn ảnh mẫu nhanh nếu chưa có ảnh thực
  const handleLoadSample = (sampleUrl: string, sampleSpace: string) => {
    setSelectedImage(sampleUrl);
    setSpaceType(sampleSpace);
  };

  const handleRunAnalysis = async () => {
    if (!selectedImage) {
      alert('Vui lòng chọn hoặc tải lên một hình ảnh không gian cần khảo sát.');
      return;
    }
    if (currentUser.usage.fengShuiAnalyses >= currentUser.usage.maxFengShuiAnalyses) {
      alert('Quý khách đã sử dụng hết lượt phân tích phong thủy không gian trong kỳ. Vui lòng nâng cấp gói VIP.');
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeFengShuiSpace(
        selectedImage,
        spaceType,
        direction,
        birthYear,
        notes
      );
      setAnalysisResult(result);
      onUpdateUsage('fengShuiAnalyses');
    } finally {
      setIsAnalyzing(false);
    }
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="bg-[#30241D] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B] shadow-xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#7B2428] border border-[#C6A56B]/60 px-3 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>Khảo Sát Hình Thái Không Gian & Tàng Phong Tụ Khí</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-title text-[#F8F4EC] tracking-wide mb-3">
            PHÂN TÍCH KHÔNG GIAN SỐNG
          </h1>
          <p className="text-stone-300 font-serif text-sm sm:text-base leading-relaxed">
            Tải lên hình ảnh phòng khách, bàn làm việc, ban thờ hoặc phòng ngủ. Hệ thống nhận diện quang học bố cục thực tế và diễn giải các gợi ý phong thủy truyền thống giúp gia tăng vượng khí.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Upload & Form Section (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFFDF9] border border-[#C6A56B]/40 rounded-xl p-6 shadow-md">
            <h3 className="font-bold font-title text-[#7B2428] text-base mb-4 border-b border-stone-200 pb-2">
              1. Tải Lên Ảnh Khảo Sát
            </h3>

            {/* Dropzone container */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#C6A56B]/60 hover:border-[#7B2428] rounded-xl p-4 text-center cursor-pointer transition bg-stone-50 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden"
            >
              {selectedImage ? (
                <div className="w-full h-full relative group">
                  <img
                    src={selectedImage}
                    alt="Không gian khảo sát"
                    className="w-full h-52 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-semibold rounded-lg">
                    Nhấn để đổi hình ảnh khác
                  </div>
                </div>
              ) : (
                <div className="space-y-2 py-4">
                  <div className="w-12 h-12 rounded-full bg-[#7B2428]/10 text-[#7B2428] mx-auto flex items-center justify-center">
                    <Upload className="w-6 h-6 text-[#7B2428]" />
                  </div>
                  <div className="text-sm font-semibold text-stone-700">Tải ảnh phòng khách, bàn thờ, phòng ngủ...</div>
                  <div className="text-xs text-stone-400">Hỗ trợ JPG, PNG hoặc WEBP</div>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* Ảnh mẫu chọn nhanh */}
            <div className="mt-3">
              <span className="text-xs text-stone-500 font-medium">Hoặc dùng ảnh mẫu khảo sát:</span>
              <div className="flex gap-2 mt-1.5">
                <button
                  type="button"
                  onClick={() => handleLoadSample('https://picsum.photos/id/1068/800/600', 'Phòng làm việc')}
                  className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-1 rounded border border-stone-200"
                >
                  Bàn làm việc
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadSample('https://picsum.photos/id/1070/800/600', 'Phòng khách')}
                  className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-1 rounded border border-stone-200"
                >
                  Phòng khách
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadSample('https://picsum.photos/id/1029/800/600', 'Không gian thờ')}
                  className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-1 rounded border border-stone-200"
                >
                  Góc thờ tự
                </button>
              </div>
            </div>

            {/* Input fields */}
            <div className="space-y-4 mt-6 text-sm">
              <div>
                <label className="block font-medium text-stone-700 mb-1">Loại không gian</label>
                <select
                  value={spaceType}
                  onChange={(e) => setSpaceType(e.target.value)}
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none"
                >
                  <option value="Phòng khách">Phòng khách gia đình</option>
                  <option value="Bàn làm việc">Bàn làm việc & Góc nghiên cứu</option>
                  <option value="Phòng ngủ">Phòng ngủ gia chủ</option>
                  <option value="Không gian thờ">Bàn thờ & Không gian tâm linh</option>
                  <option value="Phòng bếp">Khu vực bếp ăn</option>
                  <option value="Cửa chính">Cửa chính & Huyền quan vào nhà</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Hướng khảo sát</label>
                  <select
                    value={direction}
                    onChange={(e) => setDirection(e.target.value)}
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none"
                  >
                    <option value="Hướng Nam">Hướng Nam (Ly)</option>
                    <option value="Hướng Bắc">Hướng Bắc (Khảm)</option>
                    <option value="Hướng Đông">Hướng Đông (Chấn)</option>
                    <option value="Hướng Tây">Hướng Tây (Đoài)</option>
                    <option value="Hướng Đông Nam">Đông Nam (Tốn)</option>
                    <option value="Hướng Đông Bắc">Đông Bắc (Cấn)</option>
                    <option value="Hướng Tây Nam">Tây Nam (Khôn)</option>
                    <option value="Hướng Tây Bắc">Tây Bắc (Càn)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-stone-700 mb-1">Năm sinh gia chủ</label>
                  <input
                    type="text"
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value)}
                    placeholder="VD: 1988 Mậu Thìn"
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Mong muốn cải thiện</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Ghi chú thêm về vị trí cửa sổ, gương hoặc cảm giác ngột ngạt khi sinh hoạt..."
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 bg-stone-50 outline-none text-xs"
                />
              </div>

              <button
                onClick={handleRunAnalysis}
                disabled={isAnalyzing || !selectedImage}
                className="w-full bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-[#F8F4EC] font-bold py-3 rounded-lg shadow-md transition flex items-center justify-center space-x-2"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#C6A56B] border-t-transparent rounded-full animate-spin"></div>
                    <span>Đang Quan Sát & Phân Tích Bố Cục...</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-5 h-5 text-[#C6A56B]" />
                    <span>TIẾN HÀNH PHÂN TÍCH KHÔNG GIAN</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Results & Actions Section (7 cols) */}
        <div className="lg:col-span-7">
          {!analysisResult ? (
            <div className="bg-[#FFFDF9] border border-[#C6A56B]/30 rounded-xl p-10 text-center text-stone-500 shadow-sm flex flex-col items-center justify-center min-h-[450px]">
              <Compass className="w-16 h-16 text-[#C6A56B] mb-3 opacity-60" />
              <h3 className="text-xl font-bold font-title text-[#7B2428] mb-2">Chưa Có Dữ Liệu Khảo Sát</h3>
              <p className="max-w-md text-stone-600 font-serif text-sm">
                Tải ảnh không gian ở cột bên trái và nhấn "Tiến Hành Phân Tích Không Gian" để nhận báo cáo đa chiều về bố cục, ánh sáng và nguyên lý tụ khí phong thủy truyền thống.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Thẻ báo cáo chính */}
              <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-xl p-6 shadow-md">
                <div className="flex justify-between items-center border-b border-[#C6A56B]/30 pb-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-title text-[#7B2428]">
                      KẾT QUẢ KHẢO SÁT PHONG THỦY
                    </h3>
                    <div className="text-xs text-stone-500 font-serif">
                      Không gian: {spaceType} | {direction} | Tuổi: {birthYear}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setIsPrintModalOpen(true)}
                      className="bg-white hover:bg-stone-100 text-[#7B2428] border border-[#7B2428] px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 shadow-sm transition"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>In Bản Khổ A4</span>
                    </button>

                    <button
                      onClick={() => toggleTTS(analysisResult.observation + '. ' + analysisResult.interpretation)}
                      className="bg-[#7B2428] hover:bg-[#5C171B] text-[#F8F4EC] px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 shadow"
                    >
                      {ttsPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                      <span>{ttsPlaying ? 'Tạm Dừng' : 'Nghe Thuyết Minh'}</span>
                    </button>
                  </div>
                </div>

                {/* Phần A & Phần B */}
                <div className="space-y-4 text-sm font-serif leading-relaxed text-stone-800">
                  <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
                    <h4 className="font-bold font-title text-[#7B2428] text-base mb-1.5 flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-[#7B2428]"></span>
                      <span>Phần A – Quan Sát Thực Tế Bố Cục</span>
                    </h4>
                    <p>{analysisResult.observation}</p>
                  </div>

                  <div className="bg-amber-50/70 p-4 rounded-lg border border-amber-200">
                    <h4 className="font-bold font-title text-[#7B2428] text-base mb-1.5 flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-[#C6A56B]"></span>
                      <span>Phần B – Diễn Giải Phong Thủy Truyền Thống</span>
                    </h4>
                    <p>{analysisResult.interpretation}</p>
                  </div>
                </div>

                {/* Danh sách đề xuất cải thiện */}
                {analysisResult.improvements && analysisResult.improvements.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-stone-200">
                    <h4 className="font-bold font-title text-stone-900 text-sm mb-3 flex items-center space-x-2">
                      <Lightbulb className="w-4 h-4 text-amber-600" />
                      <span>Đề Xuất Hóa Giải & Tăng Cường Vượng Khí:</span>
                    </h4>
                    <div className="space-y-2">
                      {analysisResult.improvements.map((item, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs bg-white p-3 rounded-lg border border-stone-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-stone-800">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Danh mục hành động */}
                {analysisResult.actionItems && analysisResult.actionItems.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <h4 className="font-bold font-title text-stone-900 text-xs mb-2">Hành Động Cụ Thể Gợi Ý:</h4>
                    <ul className="list-disc list-inside text-xs text-stone-600 space-y-1">
                      {analysisResult.actionItems.map((act, i) => (
                        <li key={i}>{act}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal In Bản Cứng Phong Thủy */}
      {isPrintModalOpen && analysisResult && (
        <PrintReportModal
          type="PHONGTHUY"
          fengShuiAnalysis={analysisResult}
          onClose={() => setIsPrintModalOpen(false)}
        />
      )}
    </div>
  );
};
