import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/455880ad5341d517600575b15027584a2b2b1f85.png';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-32">
      {/* Hero Section */}
      <div className="relative h-[500px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1623326373635-8d5b9abbb3c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="سيارة"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent"></div>
        
        <div className="absolute inset-0 flex flex-col justify-end p-6 pb-12">
          <div className="max-w-md mx-auto w-full">
            <div className="flex items-center gap-4 mb-6">
              <img src={logo} alt="GHERAISSA AUTO" className="w-16 h-16" />
              <h1 className="text-5xl font-bold text-white" style={{ fontFamily: 'Tajawal, sans-serif', letterSpacing: '-0.02em' }}>
                GHERAISSA AUTO
              </h1>
            </div>
            <p className="text-xl text-white/90 mb-2 font-bold">
              فتح سيارتك بسرعة وأمان
            </p>
            <p className="text-base text-white/70 mb-8 leading-relaxed">
              خدمة متنقلة متخصصة في فتح السيارات المقفلة على مدار الساعة
            </p>
            <button
              onClick={() => onNavigate('order')}
              className="w-full py-5 bg-[#B91C1C] text-white font-bold text-lg rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
              style={{ fontFamily: 'Tajawal, sans-serif' }}
            >
              اطلب الخدمة الآن
            </button>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="px-6 py-12 max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: 'Tajawal, sans-serif' }}>
          خدماتنا
        </h2>

        <div className="space-y-4">
          {/* Service 1 */}
          <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-xl border border-[#2A2A2A]">
            <div className="h-48 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1654805841158-bd6f44901d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="فتح سيارات مغلقة"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                فتح سيارات مغلقة
              </h3>
              <p className="text-[#999999] mb-4 leading-relaxed">
                فتح احترافي للسيارات المقفلة بدون أي أضرار، خدمة سريعة وآمنة
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="w-full py-3 bg-[#2A2A2A] text-white font-bold rounded-xl hover:bg-[#3A3A3A] transition-all"
              >
                تفاصيل
              </button>
            </div>
          </div>

          {/* Service 2 */}
          <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-xl border border-[#2A2A2A]">
            <div className="h-48 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1678869519789-ad584abb0089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="برمجة المفاتيح"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                برمجة المفاتيح
              </h3>
              <p className="text-[#999999] mb-4 leading-relaxed">
                برمجة وتصنيع مفاتيح جديدة لجميع أنواع السيارات الحديثة
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="w-full py-3 bg-[#2A2A2A] text-white font-bold rounded-xl hover:bg-[#3A3A3A] transition-all"
              >
                تفاصيل
              </button>
            </div>
          </div>

          {/* Service 3 */}
          <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-xl border border-[#2A2A2A]">
            <div className="h-48 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1770656505767-32ed52b1a8ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="إصلاح أنظمة القفل"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                إصلاح أنظمة القفل
              </h3>
              <p className="text-[#999999] mb-4 leading-relaxed">
                صيانة وإصلاح جميع أنظمة القفل الإلكترونية والميكانيكية
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="w-full py-3 bg-[#2A2A2A] text-white font-bold rounded-xl hover:bg-[#3A3A3A] transition-all"
              >
                تفاصيل
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Why Us Section */}
      <div className="px-6 py-12 max-w-md mx-auto bg-[#1A1A1A] mx-6 rounded-2xl border border-[#2A2A2A]">
        <h2 className="text-3xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
          لماذا نحن؟
        </h2>

        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-2 bg-[#B91C1C] rounded-full"></div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">سرعة الوصول</h3>
              <p className="text-[#999999] leading-relaxed">
                نصل إليك في أقل من 30 دقيقة في معظم مناطق المملكة
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-2 bg-[#B91C1C] rounded-full"></div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">احترافية عالية</h3>
              <p className="text-[#999999] leading-relaxed">
                فنيون مدربون على أعلى مستوى مع خبرة تزيد عن 10 سنوات
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-2 bg-[#B91C1C] rounded-full"></div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">خدمة 24/7</h3>
              <p className="text-[#999999] leading-relaxed">
                متاحون على مدار الساعة طوال أيام الأسبوع
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-2 bg-[#B91C1C] rounded-full"></div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">أسعار منافسة</h3>
              <p className="text-[#999999] leading-relaxed">
                أفضل الأسعار في السوق مع ضمان الجودة
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="px-6 py-12 max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
          تقييمات العملاء
        </h2>

        <div className="space-y-4">
          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-[#2A2A2A] flex items-center justify-center">
                <span className="text-white font-bold text-lg">م</span>
              </div>
              <div>
                <h4 className="text-white font-bold">محمد العتيبي</h4>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-[#B91C1C]">★</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-[#999999] leading-relaxed">
              خدمة ممتازة وسريعة جداً، وصلوا في أقل من 20 دقيقة وفتحوا السيارة بدون أي مشاكل
            </p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-[#2A2A2A] flex items-center justify-center">
                <span className="text-white font-bold text-lg">ع</span>
              </div>
              <div>
                <h4 className="text-white font-bold">عبدالله السعيد</h4>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-[#B91C1C]">★</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-[#999999] leading-relaxed">
              احترافية في التعامل والأسعار ممتازة، أنصح الجميع بالتعامل معهم
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}