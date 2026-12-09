interface ContactProps {
  onBack: () => void;
}

export function Contact({ onBack }: ContactProps) {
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
            تواصل معنا
          </h1>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="px-6 py-12 max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
          نحن هنا لمساعدتك
        </h2>

        <div className="space-y-4 mb-12">
          {/* Phone */}
          <a
            href="tel:+966501234567"
            className="block bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#B91C1C]/20 flex items-center justify-center">
                <span className="text-2xl">📞</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-1">الهاتف</h3>
                <p className="text-[#999999]" dir="ltr">+966 50 123 4567</p>
              </div>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/966501234567"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#25D366]/20 flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-1">واتساب</h3>
                <p className="text-[#999999]">تواصل معنا عبر الواتساب</p>
              </div>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:info@gheraissa.com"
            className="block bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#B91C1C]/20 flex items-center justify-center">
                <span className="text-2xl">📧</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-1">البريد الإلكتروني</h3>
                <p className="text-[#999999]" dir="ltr">info@gheraissa.com</p>
              </div>
            </div>
          </a>

          {/* Location */}
          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#B91C1C]/20 flex items-center justify-center">
                <span className="text-2xl">📍</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-1">الموقع</h3>
                <p className="text-[#999999]">الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
          <h3 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            أرسل رسالة
          </h3>
          <form className="space-y-4">
            <div>
              <label className="block text-white font-bold mb-2">الاسم</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="أدخل اسمك"
              />
            </div>

            <div>
              <label className="block text-white font-bold mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                placeholder="example@email.com"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-white font-bold mb-2">الرسالة</label>
              <textarea
                className="w-full px-4 py-3 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all min-h-32 resize-none"
                placeholder="اكتب رسالتك هنا"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#B91C1C] text-white font-bold text-lg rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
            >
              إرسال
            </button>
          </form>
        </div>

        {/* Working Hours */}
        <div className="mt-8 bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
          <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            ساعات العمل
          </h3>
          <div className="space-y-2 text-[#999999]">
            <div className="flex justify-between">
              <span>السبت - الخميس</span>
              <span>24 ساعة</span>
            </div>
            <div className="flex justify-between">
              <span>الجمعة</span>
              <span>24 ساعة</span>
            </div>
          </div>
          <p className="text-[#B91C1C] font-bold mt-4 text-center">
            متاحون على مدار الساعة
          </p>
        </div>
      </div>
    </div>
  );
}
