interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
            الشروط والأحكام
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8 max-w-md mx-auto">
        <div className="space-y-6">
          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              قبول الشروط
            </h2>
            <p className="text-[#999999] leading-relaxed">
              باستخدامك لتطبيق GHERAISSA AUTO، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              الخدمات المقدمة
            </h2>
            <p className="text-[#999999] leading-relaxed mb-3">
              نقدم خدمات فتح السيارات المقفلة، برمجة المفاتيح، وإصلاح أنظمة القفل. تشمل خدماتنا:
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">فتح السيارات المقفلة بشكل آمن</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">برمجة وتصنيع مفاتيح جديدة</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">إصلاح أنظمة القفل الإلكترونية</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              مسؤوليات المستخدم
            </h2>
            <p className="text-[#999999] leading-relaxed mb-3">
              يجب على المستخدم:
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">تقديم معلومات دقيقة وصحيحة</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">إثبات ملكية السيارة عند الطلب</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">الدفع مقابل الخدمات المقدمة</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">عدم استخدام الخدمة لأغراض غير قانونية</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              الأسعار والدفع
            </h2>
            <p className="text-[#999999] leading-relaxed">
              جميع الأسعار المعروضة تقريبية وقد تختلف حسب نوع السيارة والموقع. يتم إعلامك بالسعر النهائي قبل البدء بالخدمة. نقبل الدفع النقدي وبطاقات الائتمان.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              الإلغاء والاسترداد
            </h2>
            <p className="text-[#999999] leading-relaxed">
              يمكنك إلغاء الطلب قبل وصول الفني دون أي رسوم. بعد وصول الفني، قد تطبق رسوم إلغاء. لا يتم استرداد المبالغ بعد إنجاز الخدمة إلا في حالات خاصة.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              الضمان والمسؤولية
            </h2>
            <p className="text-[#999999] leading-relaxed">
              نقدم ضماناً لمدة 30 يوماً على جميع خدماتنا. نحن مؤمنون بالكامل ونتحمل المسؤولية عن أي أضرار قد تحدث أثناء تقديم الخدمة (وهي نادرة جداً).
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              حقوق الملكية الفكرية
            </h2>
            <p className="text-[#999999] leading-relaxed">
              جميع المحتويات في التطبيق محمية بحقوق الملكية الفكرية. لا يجوز نسخ أو استخدام أي محتوى دون إذن كتابي مسبق.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              تعديل الشروط
            </h2>
            <p className="text-[#999999] leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إعلامك بأي تغييرات مهمة، واستمرارك في استخدام التطبيق يعني موافقتك على الشروط المحدثة.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              القانون الحاكم
            </h2>
            <p className="text-[#999999] leading-relaxed">
              تخضع هذه الشروط لقوانين المملكة العربية السعودية. أي نزاع ينشأ عن هذه الشروط يتم حله في المحاكم السعودية المختصة.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              التواصل
            </h2>
            <p className="text-[#999999] leading-relaxed mb-4">
              لأي استفسارات حول الشروط والأحكام:
            </p>
            <div className="space-y-2">
              <p className="text-white" dir="ltr">info@gheraissa.com</p>
              <p className="text-white" dir="ltr">+966 50 123 4567</p>
            </div>
          </div>

          <div className="bg-[#B91C1C]/10 border border-[#B91C1C] rounded-xl p-5">
            <p className="text-[#CCCCCC] text-sm text-center leading-relaxed">
              آخر تحديث: 25 مارس 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
