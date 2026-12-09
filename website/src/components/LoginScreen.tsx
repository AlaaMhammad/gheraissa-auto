import { useState } from 'react';
import { User } from '../App';
import logo from 'figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png';
import defaultAvatar from 'figma:asset/f99a75de4f9b0061e06f296716c3a732ce7c919f.png';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onSignUp: () => void;
  onForgotPassword: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onBack?: () => void;
}

export function LoginScreen({ onLogin, onSignUp, onForgotPassword, onPrivacy, onTerms, onBack }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.toLowerCase().endsWith('.shop')) {
      setError('البريد الإلكتروني يجب أن ينتهي بـ .shop');
      return;
    }
    
    setError('');
    const user: User = {
      name: 'احمد مجتبى',
      email: email,
      phone: '+966 50 123 4567',
      photoURL: defaultAvatar
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6" dir="rtl">
      <div className="w-full max-w-md">
        {/* Back Button */}
        {onBack && (
          <button
            onClick={onBack}
            className="mb-6 text-[#B91C1C] hover:underline font-bold text-lg flex items-center gap-2"
          >
            ← العودة للموقع
          </button>
        )}

        {/* Logo */}
        <div className="text-center mb-12">
          <img src={logo} alt="GHERAISSA AUTO" className="w-32 h-32 mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif', letterSpacing: '-0.02em' }}>
            GHERAISSA AUTO
          </h1>
          <p className="text-[#999999] text-lg">
            فتح سيارتك بسرعة وأمان
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]">
          <h2 className="text-3xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            تسجيل الدخول
          </h2>

          {error && (
            <div className="mb-6 p-4 bg-[#B91C1C]/20 border border-[#B91C1C] rounded-xl">
              <p className="text-[#B91C1C] text-sm">{error}</p>
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block text-white font-bold mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="demo@gheraissa.shop"
                dir="ltr"
                required
              />
            </div>

            <div>
              <label className="block text-white font-bold mb-2">كلمة المرور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="button"
              onClick={onForgotPassword}
              className="text-[#B91C1C] font-bold hover:underline"
            >
              نسيت كلمة المرور؟
            </button>

            <button
              type="submit"
              className="w-full py-5 bg-[#B91C1C] text-white font-bold text-lg rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
              style={{ fontFamily: 'Tajawal, sans-serif' }}
            >
              دخول
            </button>
          </div>
        </form>

        {/* Sign Up Link */}
        <div className="mt-6 text-center">
          <p className="text-[#999999] mb-2">
            ليس لديك حساب؟
          </p>
          <button
            onClick={onSignUp}
            className="text-[#B91C1C] font-bold text-lg hover:underline"
          >
            إنشاء حساب جديد
          </button>
        </div>

        {/* Footer Links */}
        <div className="mt-8 flex justify-center gap-6 text-sm">
          <button onClick={onPrivacy} className="text-[#666666] hover:text-[#B91C1C] transition-colors">
            سياسة الخصوصية
          </button>
          <span className="text-[#666666]">•</span>
          <button onClick={onTerms} className="text-[#666666] hover:text-[#B91C1C] transition-colors">
            الشروط والأحكام
          </button>
        </div>
      </div>
    </div>
  );
}