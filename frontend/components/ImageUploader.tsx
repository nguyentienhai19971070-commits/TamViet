import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, Upload, Trash2, RotateCw, ZoomIn, ZoomOut, 
  Check, X, RefreshCw, User, Image as ImageIcon, Sliders 
} from 'lucide-react';
import { mediaStorage } from '../services/mediaStorage';
import { Gender } from '../types';

interface ImageUploaderProps {
  currentImageUrl?: string;
  gender?: Gender;
  title?: string;
  onImageChange: (newImageUrl: string) => void;
  onImageRemove?: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  currentImageUrl,
  gender = Gender.MALE,
  title = 'Ảnh chân dung',
  onImageChange,
  onImageRemove
}) => {
  const [imagePreview, setImagePreview] = useState<string>(currentImageUrl || '');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [rawImage, setRawImage] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isHoveringDropzone, setIsHoveringDropzone] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setImagePreview(currentImageUrl || '');
  }, [currentImageUrl]);

  // Đọc file tải lên từ thư viện hoặc kéo thả
  const processSelectedFile = (file: File) => {
    // Kiểm tra định dạng hợp lệ
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif'];
    if (!validTypes.includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp|heic|heif)$/i)) {
      alert('Định dạng tệp không được hỗ trợ. Vui lòng chọn ảnh JPG, PNG hoặc WEBP.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('Dung lượng tệp vượt quá 10MB. Vui lòng chọn ảnh có kích thước nhỏ hơn.');
      return;
    }

    setIsLoading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setRawImage(result);
      setZoom(1);
      setRotation(0);
      setPan({ x: 0, y: 0 });
      setIsEditorOpen(true);
      setIsLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsHoveringDropzone(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  // Vẽ hình ảnh lên canvas 1:1 với tỉ lệ zoom, pan, rotate
  useEffect(() => {
    if (!isEditorOpen || !rawImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const size = 320;
      canvas.width = size;
      canvas.height = size;

      ctx.clearRect(0, 0, size, size);
      ctx.save();

      // Đưa gốc tọa độ về tâm canvas để xoay và zoom
      ctx.translate(size / 2 + pan.x, size / 2 + pan.y);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(zoom, zoom);

      // Căn chỉnh ảnh chính giữa
      const hRatio = size / img.width;
      const vRatio = size / img.height;
      const ratio = Math.max(hRatio, vRatio);

      const centerShiftX = (-img.width * ratio) / 2;
      const centerShiftY = (-img.height * ratio) / 2;

      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShiftX,
        centerShiftY,
        img.width * ratio,
        img.height * ratio
      );

      ctx.restore();
    };
    img.src = rawImage;
  }, [rawImage, zoom, rotation, pan, isEditorOpen]);

  // Xử lý kéo di chuyển (Pan) trong trình cắt ảnh
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - pan.x,
        y: e.touches[0].clientY - pan.y
      });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    setPan({
      x: e.touches[0].clientX - dragStart.x,
      y: e.touches[0].clientY - dragStart.y
    });
  };

  // Xác nhận lưu ảnh sau khi chỉnh sửa
  const handleApplyCroppedImage = async () => {
    if (!canvasRef.current) return;
    const finalDataUrl = canvasRef.current.toDataURL('image/jpeg', 0.9);
    
    // Lưu vào IndexedDB an toàn
    const storedUrl = await mediaStorage.saveImage(finalDataUrl);
    setImagePreview(storedUrl);
    onImageChange(storedUrl);
    setIsEditorOpen(false);
    setRawImage(null);
  };

  // Xóa ảnh hiện tại
  const handleRemoveImage = () => {
    setImagePreview('');
    if (onImageRemove) {
      onImageRemove();
    } else {
      onImageChange('');
    }
  };

  // Avatar mặc định theo giới tính khi chưa có ảnh
  const defaultAvatarSvg = gender === Gender.FEMALE ? (
    <div className="w-full h-full flex flex-col items-center justify-center bg-rose-50 text-rose-300">
      <User className="w-12 h-12 stroke-[1.5]" />
      <span className="text-[10px] font-serif text-rose-700/60 mt-1">Nữ cơ</span>
    </div>
  ) : (
    <div className="w-full h-full flex flex-col items-center justify-center bg-stone-100 text-stone-400">
      <User className="w-12 h-12 stroke-[1.5]" />
      <span className="text-[10px] font-serif text-stone-600/60 mt-1">Nam cơ</span>
    </div>
  );

  return (
    <div className="space-y-2 font-sans">
      <label className="block font-bold text-stone-700 text-xs">{title}</label>

      <div className="flex flex-col sm:flex-row items-center gap-4 bg-stone-50/80 p-3.5 rounded-xl border border-stone-200">
        {/* Khung hiển thị chân dung tỷ lệ 1:1 */}
        <div
          onDragOver={(e) => { e.preventDefault(); setIsHoveringDropzone(true); }}
          onDragLeave={() => setIsHoveringDropzone(false)}
          onDrop={handleDrop}
          className={`w-28 h-28 rounded-2xl overflow-hidden border-2 flex-shrink-0 relative group shadow-sm transition ${
            isHoveringDropzone 
              ? 'border-[#7B2428] ring-4 ring-[#7B2428]/20 scale-105' 
              : imagePreview 
              ? 'border-[#C6A56B]' 
              : 'border-dashed border-stone-300'
          }`}
        >
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Ảnh chân dung thành viên"
              className="w-full h-full object-cover"
            />
          ) : (
            defaultAvatarSvg
          )}

          {/* Overlay khi hover */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="absolute inset-0 bg-black/50 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer text-center p-1"
          >
            <Camera className="w-5 h-5 mb-0.5 text-[#E8D4AE]" />
            <span className="text-[10px] font-bold leading-tight">Đổi ảnh</span>
          </div>
        </div>

        {/* Nút hành động */}
        <div className="flex-1 space-y-2 text-center sm:text-left">
          <div className="text-xs text-stone-600 font-serif leading-snug">
            {imagePreview ? (
              <span className="text-emerald-700 font-bold flex items-center justify-center sm:justify-start space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>Đã có ảnh chân dung lưu trữ an toàn</span>
              </span>
            ) : (
              <span>Chọn ảnh từ điện thoại, máy tính hoặc kéo thả trực tiếp vào khung.</span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {/* Tải ảnh từ thư viện */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              className="bg-[#7B2428] hover:bg-[#5C171B] text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-sm transition"
            >
              <Upload className="w-3.5 h-3.5 text-[#C6A56B]" />
              <span>{imagePreview ? 'Thay Ảnh' : 'Tải Ảnh Lên'}</span>
            </button>

            {/* Chụp bằng Camera trên điện thoại / Laptop */}
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="bg-stone-200 hover:bg-stone-300 text-stone-800 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition"
            >
              <Camera className="w-3.5 h-3.5 text-[#7B2428]" />
              <span>Chụp Ảnh</span>
            </button>

            {/* Xóa ảnh nếu đã có */}
            {imagePreview && (
              <button
                type="button"
                onClick={handleRemoveImage}
                className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition"
                title="Xóa ảnh và dùng ảnh mặc định"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa Ảnh</span>
              </button>
            )}
          </div>

          <div className="text-[10px] text-stone-400 font-serif">
            Hỗ trợ JPG, PNG, WEBP (tự động cắt 1:1, phóng to & xoay trực tiếp).
          </div>
        </div>
      </div>

      {/* Hidden native inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif"
        onChange={handleFileInputChange}
        className="hidden"
      />

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="user"
        onChange={handleFileInputChange}
        className="hidden"
      />

      {/* MODAL CẮT VÀ ĐIỀU CHỈNH ẢNH 1:1 (CROPPER & ROTATOR) */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <div className="flex justify-between items-center border-b border-stone-200 pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-[#7B2428]" />
                <h4 className="font-bold font-title text-[#7B2428] text-sm">
                  CẮT & CĂN CHỈNH ẢNH CHÂN DUNG 1:1
                </h4>
              </div>
              <button
                type="button"
                onClick={() => { setIsEditorOpen(false); setRawImage(null); }}
                className="text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Canvas Viewport 1:1 */}
            <div className="flex flex-col items-center">
              <div
                className="w-72 h-72 rounded-2xl overflow-hidden border-2 border-[#7B2428] relative shadow-inner bg-stone-900 cursor-move flex items-center justify-center"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleMouseUp}
              >
                <canvas ref={canvasRef} className="w-full h-full object-contain pointer-events-none" />

                {/* Vạch kẻ ô hướng dẫn căn gương mặt */}
                <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 border border-white/20">
                  <div className="border-r border-b border-white/20"></div>
                  <div className="border-r border-b border-white/20"></div>
                  <div className="border-b border-white/20"></div>
                  <div className="border-r border-b border-white/20"></div>
                  <div className="border-r border-b border-white/20 rounded-full border-dashed border-amber-300/40"></div>
                  <div className="border-b border-white/20"></div>
                  <div className="border-r border-white/20"></div>
                  <div className="border-r border-white/20"></div>
                  <div></div>
                </div>

                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded font-mono pointer-events-none">
                  Kéo để di chuyển mặt
                </div>
              </div>

              {/* Điều khiển Thu phóng & Xoay */}
              <div className="w-full mt-4 space-y-3 text-xs font-serif">
                {/* Zoom */}
                <div className="flex items-center space-x-3">
                  <ZoomOut className="w-4 h-4 text-stone-500" />
                  <input
                    type="range"
                    min="0.6"
                    max="3"
                    step="0.05"
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="flex-1 accent-[#7B2428] cursor-pointer"
                  />
                  <ZoomIn className="w-4 h-4 text-stone-500" />
                  <span className="font-mono text-[11px] w-12 text-right">{Math.round(zoom * 100)}%</span>
                </div>

                {/* Xoay 90 độ & Đặt lại */}
                <div className="flex justify-between items-center pt-1 border-t border-stone-200">
                  <button
                    type="button"
                    onClick={() => setRotation((prev) => (prev + 90) % 360)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 rounded-lg text-stone-700 font-bold transition"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Xoay 90° ({rotation}°)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setZoom(1); setRotation(0); setPan({ x: 0, y: 0 }); }}
                    className="flex items-center space-x-1 text-stone-500 hover:text-stone-800 text-[11px] underline"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Đặt lại gốc</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex justify-end space-x-2.5 mt-5 pt-3 border-t border-stone-200">
              <button
                type="button"
                onClick={() => { setIsEditorOpen(false); setRawImage(null); }}
                className="px-4 py-2 border border-stone-300 rounded-xl text-stone-600 font-bold text-xs hover:bg-stone-100"
              >
                Hủy Bỏ
              </button>

              <button
                type="button"
                onClick={handleApplyCroppedImage}
                className="px-5 py-2 bg-[#7B2428] hover:bg-[#5C171B] text-white rounded-xl font-bold text-xs shadow flex items-center space-x-1.5 transition"
              >
                <Check className="w-4 h-4" />
                <span>Xác Nhận Dùng Ảnh Này</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
