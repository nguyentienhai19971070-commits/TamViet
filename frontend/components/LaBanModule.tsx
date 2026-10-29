import React, { useState, useEffect } from 'react';
import { Compass, RotateCw, RotateCcw, Smartphone, ShieldCheck, Home, ArrowUp, Sparkles, User, Info } from 'lucide-react';
import { MOUNTAINS_24, getMountainByDegree, calculateCungPhi } from '../services/compassEngine';
import { Mountain24 } from '../types';

export const LaBanModule: React.FC = () => {
  const [currentDegree, setCurrentDegree] = useState<number>(0);
  const [isSensorActive, setIsSensorActive] = useState<boolean>(false);
  const [birthYear, setBirthYear] = useState<number>(1990);
  const [gender, setGender] = useState<'NAM' | 'NU'>('NAM');

  const currentMountain: Mountain24 = getMountainByDegree(currentDegree);
  const batTrach = calculateCungPhi(birthYear, gender);

  // Lắng nghe cảm biến la bàn thiết bị nếu người dùng bật
  useEffect(() => {
    let handler: ((e: DeviceOrientationEvent) => void) | null = null;

    if (isSensorActive && typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      handler = (e: DeviceOrientationEvent) => {
        if (e.alpha !== null) {
          // alpha là góc la bàn theo trục Z (0° - 360°)
          const compassHeading = 360 - e.alpha;
          setCurrentDegree(Math.round(compassHeading));
        }
      };

      window.addEventListener('deviceorientation', handler, true);
    }

    return () => {
      if (handler) {
        window.removeEventListener('deviceorientation', handler, true);
      }
    };
  }, [isSensorActive]);

  const toggleSensor = () => {
    if (!isSensorActive) {
      // Yêu cầu quyền trên iOS nếu cần
      if (typeof (DeviceOrientationEvent as any)?.requestPermission === 'function') {
        (DeviceOrientationEvent as any).requestPermission()
          .then((permissionState: string) => {
            if (permissionState === 'granted') {
              setIsSensorActive(true);
            } else {
              alert('Cần cấp quyền cảm biến góc quay thiết bị để kích hoạt la bàn tự động.');
            }
          })
          .catch(console.error);
      } else {
        setIsSensorActive(true);
      }
    } else {
      setIsSensorActive(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Header Banner */}
      <div className="bg-[#7B2428] text-[#F8F4EC] rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#C6A56B] shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#5C171B] border border-[#C6A56B]/50 px-3 py-1 rounded-full text-xs text-[#E8D4AE] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#C6A56B]" />
            <span>Thuật Số Địa Lý – Tam Nguyên Cửu Vận</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-title text-[#F8F4EC] tracking-wide mb-3">
            LA BÀN PHONG THỦY 24 SƠN HƯỚNG
          </h1>
          <p className="text-[#E8D4AE] font-serif text-sm sm:text-base leading-relaxed">
            Định vị độ số chính xác từng sơn hướng, phân định cung bát trạch Đông Tứ / Tây Tứ và kiểm tra hướng vượng khí cho cửa chính, ban thờ, phòng khách và bàn làm việc.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Vòng La Bàn Tương Tác 24 Sơn Hướng (Col 7) */}
        <div className="lg:col-span-7 bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-6 shadow-xl flex flex-col items-center">
          <div className="flex justify-between items-center w-full mb-4">
            <div>
              <span className="text-xs text-stone-500 font-serif">Độ số ngắm hiện tại:</span>
              <div className="text-3xl font-extrabold font-mono text-[#7B2428]">
                {currentDegree}° ({currentMountain.directionGroup} – Sơn {currentMountain.name})
              </div>
            </div>

            <button
              onClick={toggleSensor}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition ${
                isSensorActive
                  ? 'bg-emerald-700 text-white shadow-md animate-pulse'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-300'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>{isSensorActive ? 'Cảm Biến Đang Xoay' : 'Bật Cảm Biến Điện Thoại'}</span>
            </button>
          </div>

          {/* Khung Mặt La Bàn */}
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 my-4 flex items-center justify-center">
            {/* Kim chỉ nam cố định ở đỉnh */}
            <div className="absolute top-0 z-30 flex flex-col items-center pointer-events-none -mt-3">
              <ArrowUp className="w-6 h-6 text-[#7B2428] fill-current animate-bounce" />
              <div className="w-1.5 h-6 bg-[#7B2428] rounded-full"></div>
            </div>

            {/* Đĩa La Bàn Xoay */}
            <div
              className="w-full h-full rounded-full border-8 border-[#30241D] bg-gradient-to-br from-[#F8F4EC] via-[#FFFDF9] to-[#E8D4AE] shadow-2xl relative transition-transform duration-100 flex items-center justify-center overflow-hidden"
              style={{ transform: `rotate(${-currentDegree}deg)` }}
            >
              {/* Vòng 8 Cung Bát Quái */}
              <div className="absolute inset-4 rounded-full border border-[#C6A56B]/60"></div>

              {/* 24 Sơn Hướng vạch khắc */}
              {MOUNTAINS_24.map((m) => (
                <div
                  key={m.name}
                  className="absolute w-full h-full flex justify-center items-start pt-1 pointer-events-none"
                  style={{ transform: `rotate(${m.centerDegree}deg)` }}
                >
                  <div className="flex flex-col items-center">
                    <span className={`text-[10px] font-bold ${
                      m.name === 'Tý' || m.name === 'Ngọ' || m.name === 'Mão' || m.name === 'Dậu'
                        ? 'text-[#7B2428] text-xs'
                        : 'text-stone-800'
                    }`}>
                      {m.name}
                    </span>
                    <span className="w-0.5 h-2 bg-[#C6A56B]/80 mt-0.5"></span>
                  </div>
                </div>
              ))}

              {/* Tâm la bàn (Thiên Trì / Thái Cực) */}
              <div className="w-20 h-20 rounded-full border-4 border-[#7B2428] bg-[#30241D] text-[#C6A56B] flex flex-col items-center justify-center z-20 shadow-lg">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#E8D4AE]">TÂM VIỆT</span>
                <span className="text-xs font-mono font-bold">{currentDegree}°</span>
              </div>
            </div>
          </div>

          {/* Thanh trượt xoay thủ công */}
          <div className="w-full max-w-md mt-4 space-y-2">
            <div className="flex justify-between items-center text-xs text-stone-600 font-serif">
              <span>Xoay góc thủ công:</span>
              <div className="flex space-x-1">
                <button
                  onClick={() => setCurrentDegree(prev => (prev - 1 + 360) % 360)}
                  className="p-1 bg-stone-100 hover:bg-stone-200 rounded border border-stone-300"
                  title="Giảm 1 độ"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setCurrentDegree(prev => (prev + 1) % 360)}
                  className="p-1 bg-stone-100 hover:bg-stone-200 rounded border border-stone-300"
                  title="Tăng 1 độ"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="359"
              value={currentDegree}
              onChange={(e) => setCurrentDegree(parseInt(e.target.value, 10))}
              className="w-full accent-[#7B2428] cursor-pointer"
            />
          </div>
        </div>

        {/* Bảng Chi Tiết Sơn Hướng & Cung Mệnh Bát Trạch (Col 5) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Thông tin Sơn đang ngắm */}
          <div className="bg-[#FFFDF9] border border-[#C6A56B]/60 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="font-bold font-title text-[#7B2428] text-base border-b border-stone-200 pb-2 flex items-center justify-between">
              <span>Chi Tiết Tọa Sơn: Sơn {currentMountain.name}</span>
              <span className="text-xs font-mono bg-[#7B2428] text-white px-2 py-0.5 rounded font-bold">
                {currentMountain.centerDegree}°
              </span>
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs font-serif text-stone-700">
              <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                <span className="text-stone-400 block text-[10px]">Phương hướng lớn:</span>
                <strong className="text-stone-900 text-sm">{currentMountain.directionGroup}</strong>
              </div>
              <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                <span className="text-stone-400 block text-[10px]">Ngũ hành nạp khí:</span>
                <strong className="text-[#7B2428] text-sm">Hành {currentMountain.element} ({currentMountain.polarity})</strong>
              </div>
              <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200 col-span-2">
                <span className="text-stone-400 block text-[10px]">Biên độ góc độ an định:</span>
                <span className="font-mono">{currentMountain.degreeStart}° đến {currentMountain.degreeEnd}°</span>
              </div>
            </div>
          </div>

          {/* Khảo sát theo tuổi gia chủ (Cung Phi Bát Trạch) */}
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl p-5 shadow-md space-y-4">
            <div className="border-b border-[#C6A56B]/40 pb-2">
              <h3 className="font-bold font-title text-[#7B2428] text-base flex items-center space-x-1.5">
                <User className="w-4 h-4 text-[#C6A56B]" />
                <span>Tra Cứu Bát Trạch Cung Mệnh</span>
              </h3>
              <p className="text-xs text-stone-500 font-serif">
                Xem phương vị cát hung của sơn hướng này với bản mệnh gia chủ.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-serif">
              <div>
                <label className="block text-stone-600 mb-1">Năm sinh gia chủ</label>
                <input
                  type="number"
                  min="1930"
                  max="2030"
                  value={birthYear}
                  onChange={(e) => setBirthYear(parseInt(e.target.value, 10) || 1990)}
                  className="w-full border border-stone-300 rounded-lg px-2.5 py-1.5 bg-stone-50 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-stone-600 mb-1">Giới tính</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as 'NAM' | 'NU')}
                  className="w-full border border-stone-300 rounded-lg px-2.5 py-1.5 bg-stone-50 font-bold"
                >
                  <option value="NAM">Nam (Dương cơ)</option>
                  <option value="NU">Nữ (Âm nhu)</option>
                </select>
              </div>
            </div>

            {/* Kết quả Cung Phi */}
            <div className="bg-[#F8F4EC] border border-[#C6A56B]/60 rounded-xl p-3 text-xs font-serif space-y-2">
              <div className="flex justify-between items-center">
                <span>Cung Phi bản mệnh:</span>
                <strong className="text-[#7B2428] text-sm">{batTrach.cungName}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span>Trạch mệnh:</span>
                <span className="bg-[#7B2428] text-white px-2 py-0.5 rounded font-bold text-[11px]">
                  {batTrach.quaiGroup}
                </span>
              </div>
            </div>

            {/* Các hướng Cát tinh */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-emerald-800 uppercase block tracking-wider">
                4 Phương Vị Cát Lợi (Nên đặt Cửa, Ban Thờ, Bàn Làm Việc):
              </span>
              <div className="space-y-1">
                {batTrach.auspiciousDirections.map((dir, i) => (
                  <div key={i} className="text-xs bg-emerald-50 border border-emerald-200 p-2 rounded-lg text-emerald-950">
                    <strong className="text-emerald-900">{dir.direction}:</strong> {dir.meaning}
                  </div>
                ))}
              </div>
            </div>

            {/* Các hướng Hung tinh */}
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-bold text-rose-800 uppercase block tracking-wider">
                4 Phương Vị Hung Cần Tránh (Hợp đặt Nhà Vệ Sinh, Bếp Đốt Hung):
              </span>
              <div className="space-y-1">
                {batTrach.inauspiciousDirections.map((dir, i) => (
                  <div key={i} className="text-xs bg-rose-50 border border-rose-200 p-2 rounded-lg text-rose-950">
                    <strong className="text-rose-900">{dir.direction}:</strong> {dir.meaning}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
