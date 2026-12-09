import { ImageWithFallback } from './figma/ImageWithFallback';

interface EmergencyProps {
  onBack: () => void;
  onOrder: () => void;
}

export function Emergency({ onBack, onOrder }: EmergencyProps) {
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
            خدمة طوارئ
          </h1>
        </div>
      </div>

      {/* Hero */}
      <div className="relative h-[400px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1742069028920-c2acf52aaa9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="خدمة طوارئ"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent"></div>
        
        <div className="absolute inset-0 flex flex-col justify-end p-6 pb-12">
          <div className="max-w-md mx-auto w-full text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#B91C1C] flex items-center justify-center animate-pulse">
              <span className="text-4xl text-white font-bold">!</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              خدمة 24/7
            </h2>
            <p className="text-xl text-white/90">
              نصل إليك في أي وقت
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Info */}
      <div className="px-6 py-12 max-w-md mx-auto">
        <div className="bg-[#B91C1C]/10 border-2 border-[#B91C1C] rounded-2xl p-6 mb-8">
          <h3 className="text-2xl font-bold text-white mb-4 text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            متاحون الآن
          </h3>
          <p className="text-[#CCCCCC] text-center leading-relaxed mb-6">
            فريقنا جاهز للوصول إليك في أسرع وقت ممكن
          </p>
          <div className="text-center">
            <p className="text-[#B91C1C] font-bold text-3xl mb-2">
              15-25 دقيقة
            </p>
            <p className="text-[#999999]">
              الوقت المتوقع للوصول
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-4 mb-8">
          <div className="bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A]">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
              <div className="flex-1">
                <h4 className="text-white font-bold text-lg mb-1">استجابة سريعة</h4>
                <p className="text-[#999999]">نصل إليك في أقل من 30 دقيقة</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A]">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
              <div className="flex-1">
                <h4 className="text-white font-bold text-lg mb-1">متاح دائماً</h4>
                <p className="text-[#999999]">خدمة 24 ساعة طوال أيام الأسبوع</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A]">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
              <div className="flex-1">
                <h4 className="text-white font-bold text-lg mb-1">فنيون محترفون</h4>
                <p className="text-[#999999]">خبرة تزيد عن 10 سنوات في المجال</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A]">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#B91C1C] mt-2"></div>
              <div className="flex-1">
                <h4 className="text-white font-bold text-lg mb-1">تغطية شاملة</h4>
                <p className="text-[#999999]">نخدم جميع مناطق المملكة</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="space-y-4">
          <button
            onClick={onOrder}
            className="w-full py-6 bg-[#B91C1C] text-white font-bold text-xl rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
            style={{ fontFamily: 'Tajawal, sans-serif' }}
          >
            اطلب الخدمة الآن
          </button>

          <a
            href="tel:+966501234567"
            className="block w-full py-5 bg-[#2A2A2A] text-white font-bold text-lg rounded-xl hover:bg-[#3A3A3A] transition-all text-center"
          >
            اتصل مباشرة
          </a>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A]">
          <p className="text-[#999999] text-sm text-center leading-relaxed">
            رسوم الخدمة الطارئة قد تختلف حسب الوقت والموقع. سيتم إبلاغك بالسعر قبل البدء بالخدمة.
          </p>
        </div>
      </div>
    </div>
  );
}
