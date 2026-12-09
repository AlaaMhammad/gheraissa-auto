import { useState } from 'react';
import logo from 'figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6" dir="rtl">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <img src={logo} alt="GHERAISSA AUTO" className="w-20 h-20 mx-auto" />
          </div>
          <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A] text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-900/30 flex items-center justify-center">
              <span className="text-4xl">✓</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              تم إرسال الرابط
            </h2>
            <p className="text-[#999999] mb-8 leading-relaxed">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد.
            </p>
            <button
              onClick={onBack}
              className="w-full py-4 bg-[#B91C1C] text-white font-bold rounded-xl hover:bg-[#991B1B] transition-all"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6" dir="rtl">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img src={logo} alt="GHERAISSA AUTO" className="w-20 h-20 mx-auto" />
        </div>

        {/* Reset Form */}
        <form onSubmit={handleSubmit} className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            نسيت كلمة المرور؟
          </h2>
          <p className="text-[#999999] mb-6 leading-relaxed">
            أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
          </p>

          <div className="space-y-5">
            <div>
              <label className="block text-white font-bold mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="example@gheraissa.shop"
                dir="ltr"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#B91C1C] text-white font-bold text-lg rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
              style={{ fontFamily: 'Tajawal, sans-serif' }}
            >
              إرسال الرابط
            </button>

            <button
              type="button"
              onClick={onBack}
              className="w-full py-4 bg-[#2A2A2A] text-white font-bold rounded-xl hover:bg-[#3A3A3A] transition-all"
            >
              رجوع
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}