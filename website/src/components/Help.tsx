interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const faqs = [
    {
      question: 'كم يستغرق وصول الفني؟',
      answer: 'عادةً نصل خلال 20-30 دقيقة في المدن الرئيسية. قد يختلف الوقت حسب موقعك وحالة الطريق.'
    },
    {
      question: 'هل الخدمة متاحة 24 ساعة؟',
      answer: 'نعم، نحن متاحون على مدار الساعة طوال أيام الأسبوع بما في ذلك العطلات والأعياد.'
    },
    {
      question: 'كيف يتم الدفع؟',
      answer: 'نقبل الدفع النقدي، بطاقات الائتمان، والتحويل البنكي. يتم الدفع بعد إنجاز الخدمة.'
    },
    {
      question: 'هل تقدمون ضمان على الخدمة؟',
      answer: 'نعم، نقدم ضماناً لمدة 30 يوماً على جميع خدماتنا.'
    },
    {
      question: 'ماذا لو تضررت السيارة أثناء الفتح؟',
      answer: 'نستخدم أحدث التقنيات لضمان عدم حدوث أي ضرر. في حال حدوث أي ضرر (وهو نادر جداً)، نحن مؤمنون بالكامل ونتحمل المسؤولية.'
    },
    {
      question: 'هل تخدمون جميع أنواع السيارات؟',
      answer: 'نعم، نخدم جميع أنواع وموديلات السيارات من جميع الماركات.'
    }
  ];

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
            المساعدة والدعم
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8 max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
          الأسئلة الشائعة
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
              <h3 className="text-xl font-bold text-white mb-3">
                {faq.question}
              </h3>
              <p className="text-[#999999] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-12 bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] text-center">
          <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            لم تجد إجابتك؟
          </h3>
          <p className="text-[#999999] mb-6 leading-relaxed">
            فريق الدعم الفني متاح لمساعدتك على مدار الساعة
          </p>
          <div className="space-y-3">
            <a
              href="tel:+966501234567"
              className="block w-full py-4 bg-[#B91C1C] text-white font-bold rounded-xl hover:bg-[#991B1B] transition-all"
            >
              اتصل بنا
            </a>
            <a
              href="https://wa.me/966501234567"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#20BA5A] transition-all"
            >
              واتساب
            </a>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-8 bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
          <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            نصائح سريعة
          </h3>
          <div className="space-y-3 text-[#999999]">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
              <p className="leading-relaxed">احتفظ برقم هاتفنا في هاتفك للطوارئ</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
              <p className="leading-relaxed">تأكد من موقعك الدقيق عند الطلب</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
              <p className="leading-relaxed">اصنع نسخة احتياطية من مفتاحك</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
