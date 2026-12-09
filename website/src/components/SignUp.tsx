import { useState } from 'react';
import { User } from '../App';
import logo from 'figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png';
import defaultAvatar from 'figma:asset/f99a75de4f9b0061e06f296716c3a732ce7c919f.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email.toLowerCase().endsWith('.shop')) {
      setError('البريد الإلكتروني يجب أن ينتهي بـ .shop');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }
    
    setError('');
    const user: User = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      photoURL: defaultAvatar
    };
    onSignUp(user);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6 py-12" dir="rtl">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img src={logo} alt="GHERAISSA AUTO" className="w-24 h-24 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Tajawal, sans-serif', letterSpacing: '-0.02em' }}>
            GHERAISSA AUTO
          </h1>
          <p className="text-[#999999]">
            إنشاء حساب جديد
          </p>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]">
          <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            التسجيل
          </h2>

          {error && (
            <div className="mb-6 p-4 bg-[#B91C1C]/20 border border-[#B91C1C] rounded-xl">
              <p className="text-[#B91C1C] text-sm">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-white font-bold mb-2">الاسم الكامل</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="أدخل اسمك الكامل"
                required
              />
            </div>

            <div>
              <label className="block text-white font-bold mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="example@gheraissa.shop"
                dir="ltr"
                required
              />
            </div>

            <div>
              <label className="block text-white font-bold mb-2">رقم الهاتف</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="+966 50 123 4567"
                dir="ltr"
                required
              />
            </div>

            <div>
              <label className="block text-white font-bold mb-2">كلمة المرور</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="block text-white font-bold mb-2">تأكيد كلمة المرور</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="text-sm text-[#999999] leading-relaxed">
              بإنشاء حساب، أنت توافق على{' '}
              <button type="button" onClick={onTerms} className="text-[#B91C1C] hover:underline">
                الشروط والأحكام
              </button>
              {' '}و{' '}
              <button type="button" onClick={onPrivacy} className="text-[#B91C1C] hover:underline">
                سياسة الخصوصية
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#B91C1C] text-white font-bold text-lg rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
              style={{ fontFamily: 'Tajawal, sans-serif' }}
            >
              إنشاء حساب
            </button>
          </div>
        </form>

        {/* Back to Login */}
        <div className="mt-6 text-center">
          <p className="text-[#999999] mb-2">
            لديك حساب بالفعل؟
          </p>
          <button
            onClick={onBack}
            className="text-[#B91C1C] font-bold text-lg hover:underline"
          >
            تسجيل الدخول
          </button>
        </div>
      </div>
    </div>
  );
}