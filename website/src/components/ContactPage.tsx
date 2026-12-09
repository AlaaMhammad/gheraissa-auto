import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png';

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="text-[#B91C1C] font-bold text-lg hover:underline">
                ← العودة
              </button>
              <img src={logo} alt="GHERAISSA AUTO" className="h-10" />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#1A1A1A] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-6xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              تواصل معنا
            </h1>
            <p className="text-2xl text-[#999999] max-w-3xl mx-auto">
              نحن هنا لمساعدتك! تواصل معنا وسنرد عليك في أقرب وقت ممكن
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]">
                <h2 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                  أرسل رسالة
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-900/30 border border-green-500 rounded-xl">
                    <p className="text-green-400 text-center font-bold">
                      ✓ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-white font-bold mb-3">
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                      placeholder="أدخل اسمك"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-white font-bold mb-3">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                      placeholder="example@email.com"
                      dir="ltr"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-white font-bold mb-3">
                      رقم الهاتف
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-5 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                      placeholder="+966 50 123 4567"
                      dir="ltr"
                      required
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-white font-bold mb-3">
                      الموضوع
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-5 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
                      required
                    >
                      <option value="">اختر الموضوع</option>
                      <option value="service">استفسار عن الخدمات</option>
                      <option value="support">دعم تقني</option>
                      <option value="partnership">فرص الشراكة</option>
                      <option value="feedback">ملاحظات واقتراحات</option>
                      <option value="other">أخرى</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-white font-bold mb-3">
                      الرسالة
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-5 py-4 bg-[#0A0A0A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all resize-none"
                      rows={6}
                      placeholder="اكتب رسالتك هنا..."
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-5 bg-[#B91C1C] text-white font-bold text-xl rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
                    style={{ fontFamily: 'Tajawal, sans-serif' }}
                  >
                    إرسال الرسالة
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Quick Contact */}
              <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]">
                <h3 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                  معلومات التواصل
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#B91C1C]/20 flex items-center justify-center text-2xl">
                      📞
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">الهاتف</h4>
                      <a href="tel:+966501234567" className="text-[#999999] hover:text-[#B91C1C]" dir="ltr">
                        +966 50 123 4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#B91C1C]/20 flex items-center justify-center text-2xl">
                      📧
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">البريد الإلكتروني</h4>
                      <a href="mailto:info@gheraissa.shop" className="text-[#999999] hover:text-[#B91C1C]" dir="ltr">
                        info@gheraissa.shop
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#B91C1C]/20 flex items-center justify-center text-2xl">
                      📍
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">الموقع</h4>
                      <p className="text-[#999999]">
                        الرياض، المملكة العربية السعودية
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#B91C1C]/20 flex items-center justify-center text-2xl">
                      🕐
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-2">ساعات العمل</h4>
                      <p className="text-[#999999]">
                        24/7 - خدمة على مدار الساعة
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A]">
                <h3 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                  تابعنا على وسائل التواصل
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="px-6 py-4 bg-[#0A0A0A] text-white rounded-xl border border-[#2A2A2A] hover:border-[#B91C1C] transition-all flex items-center justify-center gap-2">
                    <span className="text-2xl">🐦</span>
                    <span>Twitter</span>
                  </button>
                  <button className="px-6 py-4 bg-[#0A0A0A] text-white rounded-xl border border-[#2A2A2A] hover:border-[#B91C1C] transition-all flex items-center justify-center gap-2">
                    <span className="text-2xl">📘</span>
                    <span>Facebook</span>
                  </button>
                  <button className="px-6 py-4 bg-[#0A0A0A] text-white rounded-xl border border-[#2A2A2A] hover:border-[#B91C1C] transition-all flex items-center justify-center gap-2">
                    <span className="text-2xl">📷</span>
                    <span>Instagram</span>
                  </button>
                  <button className="px-6 py-4 bg-[#0A0A0A] text-white rounded-xl border border-[#2A2A2A] hover:border-[#B91C1C] transition-all flex items-center justify-center gap-2">
                    <span className="text-2xl">💼</span>
                    <span>LinkedIn</span>
                  </button>
                </div>
              </div>

              {/* Developed By */}
              <div className="bg-gradient-to-br from-[#B91C1C]/20 to-[#B91C1C]/5 rounded-2xl p-8 border border-[#B91C1C]/30">
                <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                  طورنا بواسطة
                </h3>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <h4 className="text-3xl font-bold text-[#B91C1C] mb-2 group-hover:underline">
                    Hoska Dev
                  </h4>
                  <p className="text-[#CCCCCC] leading-relaxed mb-4">
                    شركة متخصصة في تطوير التطبيقات والحلول البرمجية المبتكرة. نحول أفكارك إلى منتجات رقمية ناجحة.
                  </p>
                  <span className="text-[#B91C1C] font-bold group-hover:underline">
                    زيارة الموقع →
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#0A0A0A] rounded-2xl overflow-hidden border border-[#2A2A2A] h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🗺️</div>
              <h3 className="text-2xl font-bold text-white mb-2">خريطة الموقع</h3>
              <p className="text-[#999999]">نغطي جميع مناطق الرياض والمدن المحيطة</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A] py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#666666]">
            © 2026 GHERAISSA AUTO. تم التطوير بواسطة 
            <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#B91C1C] hover:underline mx-1">
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}