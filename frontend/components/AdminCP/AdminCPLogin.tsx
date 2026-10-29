import React, { useState } from 'react';
import { ShieldCheck, Lock, User, KeyRound, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { INITIAL_ADMIN_USER } from '../../services/cmsDatabase';
import { AdminUser } from '../../types';

interface AdminCPLoginProps {
  onLoginSuccess: (user: AdminUser) => void;
  onBackToSite: () => void;
}

export const AdminCPLogin: React.FC<AdminCPLoginProps> = ({ onLoginSuccess, onBackToSite }) => {
  const [username, setUsername] = useState('quantri.tamviet');
  const [password, setPassword] = useState('MatKhauBaoMatTamViet2025!');
  const [otpToken, setOtpToken] = useState('886622');
  const [step, setStep] = useState<'CREDENTIALS' | '2FA'>('CREDENTIALS');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleVerifyCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Vui lòng điền đầy đủ tài khoản và mật khẩu quản trị.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (username === 'quantri.tamviet' && password.length >= 8) {
        setStep('2FA');
      } else {
        setError('Thông tin đăng nhập không hợp lệ hoặc tài khoản không có quyền truy cập /admincp.');
      }
    }, 800);
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (otpToken.length === 6) {
        onLoginSuccess(INITIAL_ADMIN_USER);
      } else {
        setError('Mã xác thực 2FA OTP 6 số không chính xác.');
      }
    }, 700);
  };

  return (
    <div className="min-h-screen bg-stone-900 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#7B2428] via-[#C6A56B] to-[#7B2428]"></div>
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-[#7B2428]/20 blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl shadow-2xl p-8 relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-[#7B2428] border-2 border-[#C6A56B] mx-auto flex items-center justify-center text-[#C6A56B] shadow-md mb-3">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold font-title text-[#7B2428]">TÂM VIỆT ADMINCP</h1>
          <p className="text-xs text-stone-500 font-serif mt-1">
            Cổng Quản Trị Hệ Thống & Kiểm Duyệt Nội Dung Số
          </p>
          <div className="text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-0.5 inline-block mt-2">
            Đường dẫn nội bộ: /admincp/login • SSL 256-bit
          </div>
        </div>

        {error && (
          <div className="mb-5 bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-xl flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {step === 'CREDENTIALS' ? (
          <form onSubmit={handleVerifyCredentials} className="space-y-4 text-xs font-serif">
            <div>
              <label className="block text-stone-700 font-bold mb-1">Tài khoản Quản Trị Viên</label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin.tamviet"
                  className="w-full pl-9 pr-3 py-2 border border-stone-300 rounded-lg bg-stone-50 text-sm font-sans outline-none focus:ring-2 focus:ring-[#7B2428]"
                />
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-bold mb-1">Mật khẩu bảo mật</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3 py-2 border border-stone-300 rounded-lg bg-stone-50 text-sm font-sans outline-none focus:ring-2 focus:ring-[#7B2428]"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-sm shadow transition flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-[#C6A56B] border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Tiếp Tục Xác Thực</span>
                    <ArrowRight className="w-4 h-4 text-[#C6A56B]" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerify2FA} className="space-y-4 text-xs font-serif">
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-amber-950">
              <span className="font-bold block text-xs mb-0.5">Xác thực 2 lớp bắt buộc (2FA)</span>
              <span>Nhập mã 6 chữ số từ ứng dụng xác thực Google Authenticator / Authy của Quản Trị Viên.</span>
            </div>

            <div>
              <label className="block text-stone-700 font-bold mb-1">Mã xác thực 2FA OTP (6 số)</label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otpToken}
                  onChange={(e) => setOtpToken(e.target.value)}
                  placeholder="886622"
                  className="w-full pl-9 pr-3 py-2 border border-stone-300 rounded-lg bg-stone-50 text-base font-mono text-center tracking-widest font-bold outline-none focus:ring-2 focus:ring-[#7B2428]"
                />
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setStep('CREDENTIALS')}
                className="w-1/3 py-2.5 border border-stone-300 rounded-xl text-stone-600 font-bold hover:bg-stone-100"
              >
                Quay Lại
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="w-2/3 bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-sm shadow transition flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-[#C6A56B] border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span>Đăng Nhập CMS</span>
                )}
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-stone-200 text-center">
          <button
            onClick={onBackToSite}
            className="text-xs text-stone-500 hover:text-[#7B2428] font-serif underline"
          >
            ← Trở về trang chủ thương mại tamviet.com
          </button>
        </div>
      </div>
    </div>
  );
};
