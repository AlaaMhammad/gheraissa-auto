interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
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
            سياسة الخصوصية
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8 max-w-md mx-auto">
        <div className="space-y-6">
          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              جمع المعلومات
            </h2>
            <p className="text-[#999999] leading-relaxed">
              نقوم بجمع المعلومات الضرورية فقط لتقديم خدماتنا، مثل الاسم ورقم الهاتف والموقع. نحن نحترم خصوصيتك ولا نشارك معلوماتك مع أطراف ثالثة بدون إذنك.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              استخدام البيانات
            </h2>
            <p className="text-[#999999] leading-relaxed mb-3">
              نستخدم بياناتك للأغراض التالية:
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">تقديم الخدمة المطلوبة</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">التواصل معك بخصوص الطلبات</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">تحسين جودة خدماتنا</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">إرسال تحديثات مهمة</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              حماية البيانات
            </h2>
            <p className="text-[#999999] leading-relaxed">
              نستخدم تقنيات تشفير متقدمة لحماية بياناتك. جميع المعلومات الشخصية محمية بأنظمة أمان عالية المستوى.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              حقوقك
            </h2>
            <p className="text-[#999999] leading-relaxed mb-3">
              لديك الحق في:
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">الوصول إلى بياناتك الشخصية</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">تعديل أو تحديث معلوماتك</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">حذف حسابك وبياناتك</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
                <p className="text-[#999999]">الاعتراض على معالجة بياناتك</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              ملفات تعريف الارتباط
            </h2>
            <p className="text-[#999999] leading-relaxed">
              نستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربتك في استخدام التطبيق. يمكنك إدارة تفضيلات ملفات تعريف الارتباط من إعدادات المتصفح.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              التحديثات
            </h2>
            <p className="text-[#999999] leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سيتم إعلامك بأي تغييرات مهمة عبر البريد الإلكتروني أو التطبيق.
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              التواصل معنا
            </h2>
            <p className="text-[#999999] leading-relaxed mb-4">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا:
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
