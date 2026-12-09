import { useState } from 'react';
import { User } from '../App';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name: formData.name,
      email: formData.email,
      phone: formData.phone
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-32">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#1A1A1A] border-b border-[#2A2A2A]">
        <div className="max-w-md mx-auto px-6 py-5 flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-[#B91C1C] font-bold text-lg"
          >
            رجوع
          </button>
          <h1 className="text-2xl font-bold text-white flex-1" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            تعديل الحساب
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 py-8 max-w-md mx-auto">
        {saved && (
          <div className="mb-6 p-4 bg-green-900/30 border border-green-500 rounded-xl">
            <p className="text-green-400 text-center font-bold">تم حفظ التغييرات بنجاح</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Picture */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full border-4 border-[#B91C1C] overflow-hidden bg-white">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={formData.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#2A2A2A] flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">
                    {formData.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            <button
              type="button"
              className="text-[#B91C1C] font-bold hover:underline"
            >
              تغيير الصورة
            </button>
          </div>

          {/* Name */}
          <div>
            <label className="block text-white font-bold mb-3 text-lg">
              الاسم الكامل
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-5 py-4 bg-[#1A1A1A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white font-bold mb-3 text-lg">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-5 py-4 bg-[#1A1A1A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
              dir="ltr"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-white font-bold mb-3 text-lg">
              رقم الهاتف
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-5 py-4 bg-[#1A1A1A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
              dir="ltr"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-5 bg-[#B91C1C] text-white font-bold text-lg rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
            style={{ fontFamily: 'Tajawal, sans-serif' }}
          >
            حفظ التغييرات
          </button>
        </form>

        {/* Change Password Section */}
        <div className="mt-8 bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
          <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            تغيير كلمة المرور
          </h3>
          <p className="text-[#999999] mb-4">
            هل تريد تغيير كلمة المرور الخاصة بك؟
          </p>
          <button className="w-full py-3 bg-[#2A2A2A] text-white font-bold rounded-xl hover:bg-[#3A3A3A] transition-all">
            تغيير كلمة المرور
          </button>
        </div>
      </div>
    </div>
  );
}