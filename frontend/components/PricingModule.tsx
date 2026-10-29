import React, { useState } from 'react';
import { PlanId, PricingPlan, UserProfile } from '../types';
import { DEFAULT_PLANS } from '../services/mockDatabase';
import { Crown, Check, ShieldCheck, Sparkles, QrCode, ArrowRight, X } from 'lucide-react';

interface PricingModuleProps {
  currentUser: UserProfile;
  onUpgradePlan: (planId: PlanId, billingCycle: 'monthly' | 'yearly') => void;
}

export const PricingModule: React.FC<PricingModuleProps> = ({ currentUser, onUpgradePlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [checkoutPlan, setCheckoutPlan] = useState<PricingPlan | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);
  const [processing, setProcessing] = useState<boolean>(false);

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const handleStartPayment = (plan: PricingPlan) => {
    setCheckoutPlan(plan);
    setPaymentSuccess(false);
  };

  const handleConfirmMockTransfer = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaymentSuccess(true);
      if (checkoutPlan) {
        onUpgradePlan(checkoutPlan.id, billingCycle);
      }
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Pricing Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center space-x-2 bg-[#7B2428]/10 text-[#7B2428] px-3.5 py-1.5 rounded-full text-xs font-bold mb-3 border border-[#7B2428]/20">
          <Crown className="w-4 h-4 text-[#C6A56B]" />
          <span>Hội Viên VIP Tâm Việt</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold font-title text-[#30241D] tracking-tight mb-4">
          BẢNG GIÁ ĐẶC QUYỀN HỘI VIÊN
        </h1>
        <p className="text-stone-600 font-serif text-sm sm:text-base leading-relaxed">
          Khai phóng không giới hạn báo cáo Tử Vi chuyên sâu, khảo sát phong thủy đa góc độ và nghe thuyết minh truyền cảm trọn đời.
        </p>

        {/* Toggle Tháng / Năm */}
        <div className="mt-8 inline-flex items-center bg-stone-200/80 p-1 rounded-full border border-stone-300">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition ${
              billingCycle === 'monthly'
                ? 'bg-[#7B2428] text-white shadow'
                : 'text-stone-700 hover:text-black'
            }`}
          >
            Đăng Ký Theo Tháng
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition flex items-center space-x-1.5 ${
              billingCycle === 'yearly'
                ? 'bg-[#7B2428] text-white shadow'
                : 'text-stone-700 hover:text-black'
            }`}
          >
            <span>Đăng Ký Theo Năm</span>
            <span className="bg-[#C6A56B] text-[#30241D] text-[10px] px-2 py-0.5 rounded-full font-black uppercase">
              Tiết kiệm 50%
            </span>
          </button>
        </div>
      </div>

      {/* 3 VIP Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {DEFAULT_PLANS.map((plan) => {
          const isCurrent = currentUser.planId === plan.id;
          const displayPrice = billingCycle === 'yearly' ? plan.annualPrice : plan.monthlyPrice;
          const originalYearlyPrice = plan.monthlyPrice * 12;

          return (
            <div
              key={plan.id}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all transform hover:-translate-y-1 relative ${
                plan.highlight
                  ? 'bg-[#FFFDF9] border-2 border-[#C6A56B] shadow-2xl ring-4 ring-[#C6A56B]/20'
                  : 'bg-white border border-stone-200 shadow-md'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-[#C6A56B] text-[#30241D] text-[11px] font-black uppercase px-4 py-1 rounded-full shadow tracking-wider">
                  Được Thân Chủ Tin Dùng Nhất
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold font-title text-[#7B2428] mb-1">{plan.name}</h3>
                <p className="text-xs text-stone-500 font-serif mb-6">
                  {plan.id === PlanId.VIP_BASIC && 'Phù hợp trải nghiệm và chiêm nghiệm cá nhân định kỳ.'}
                  {plan.id === PlanId.VIP_PRO && 'Hoàn hảo cho gia đình, nghiên cứu sự nghiệp & phong thủy.'}
                  {plan.id === PlanId.VIP_ELITE && 'Đặc quyền thượng lưu, hỗ trợ gia phả và vượng khí dòng họ.'}
                </p>

                {/* Price Display */}
                <div className="mb-6 pb-6 border-b border-stone-200">
                  {billingCycle === 'yearly' && (
                    <div className="text-xs text-stone-400 line-through mb-1">
                      {formatVND(originalYearlyPrice)}
                    </div>
                  )}
                  <div className="flex items-baseline">
                    <span className="text-3xl sm:text-4xl font-extrabold font-title text-stone-900">
                      {formatVND(displayPrice)}
                    </span>
                    <span className="text-xs text-stone-500 ml-1.5">
                      /{billingCycle === 'yearly' ? 'năm' : 'tháng'}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 text-xs sm:text-sm text-stone-700 font-serif mb-8">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div>
                <button
                  onClick={() => handleStartPayment(plan)}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition shadow flex items-center justify-center space-x-2 ${
                    isCurrent
                      ? 'bg-stone-200 text-stone-600 cursor-default'
                      : plan.highlight
                      ? 'bg-[#7B2428] hover:bg-[#5C171B] text-white'
                      : 'bg-[#C6A56B] hover:bg-[#b5945a] text-[#30241D]'
                  }`}
                >
                  <span>{isCurrent ? 'Gói Quý Khách Đang Dùng' : 'Đăng Ký Ngay'}</span>
                  {!isCurrent && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Thanh Toán Tự Động VietQR */}
      {checkoutPlan && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border-2 border-[#C6A56B] rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setCheckoutPlan(null)}
              className="absolute top-4 right-4 p-1 rounded-full text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            {!paymentSuccess ? (
              <div>
                <div className="text-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#7B2428]/10 text-[#7B2428] mx-auto flex items-center justify-center mb-2">
                    <QrCode className="w-6 h-6 text-[#7B2428]" />
                  </div>
                  <h3 className="text-lg font-bold font-title text-[#7B2428]">
                    THANH TOÁN TỰ ĐỘNG VIETQR
                  </h3>
                  <p className="text-xs text-stone-500 font-serif">
                    Kích hoạt đặc quyền {checkoutPlan.name} ({billingCycle === 'yearly' ? 'Gói 1 Năm' : 'Gói 1 Tháng'})
                  </p>
                </div>

                {/* QR Code Demo */}
                <div className="bg-white p-4 rounded-xl border border-stone-300 text-center mb-4 shadow-inner">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=TAMVIET_${checkoutPlan.id}_${billingCycle}`}
                    alt="VietQR Code"
                    className="w-44 h-44 mx-auto mb-2 border border-stone-200 p-1"
                  />
                  <div className="text-xs font-mono font-bold text-stone-700">
                    Số tiền: <span className="text-[#7B2428] text-sm">{formatVND(billingCycle === 'yearly' ? checkoutPlan.annualPrice : checkoutPlan.monthlyPrice)}</span>
                  </div>
                  <div className="text-[11px] text-stone-500 mt-0.5">
                    Nội dung CK: <strong className="text-black font-mono">TAMVIET {currentUser.id}</strong>
                  </div>
                </div>

                <div className="text-xs text-stone-500 space-y-1 mb-4 font-serif">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Hệ thống đối chiếu mã đơn và kích hoạt tức thì.</span>
                  </div>
                </div>

                <button
                  onClick={handleConfirmMockTransfer}
                  disabled={processing}
                  className="w-full bg-[#7B2428] hover:bg-[#5C171B] disabled:opacity-50 text-white font-bold py-3 rounded-xl text-sm transition shadow flex items-center justify-center space-x-2"
                >
                  {processing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#C6A56B] border-t-transparent rounded-full animate-spin"></div>
                      <span>Đang Xác Thực Giao Dịch Ngân Hàng...</span>
                    </>
                  ) : (
                    <span>Tôi Đã Chuyển Khoản Hoàn Tất</span>
                  )}
                </button>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-title text-[#7B2428]">
                  KÍCH HOẠT VIP THÀNH CÔNG!
                </h3>
                <p className="text-xs text-stone-600 font-serif leading-relaxed">
                  Cảm ơn quý thân chủ đã tin tưởng và đồng hành cùng Tâm Việt. Toàn bộ hạn mức báo cáo chuyên sâu và thuyết minh đã được bổ sung vào hồ sơ của bạn.
                </p>
                <button
                  onClick={() => setCheckoutPlan(null)}
                  className="bg-[#7B2428] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow hover:bg-[#5C171B]"
                >
                  Bắt Đầu Trải Nghiệm
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
