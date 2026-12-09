import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServicesProps {
  onBack: () => void;
  onOrderService: () => void;
}

export function Services({ onBack, onOrderService }: ServicesProps) {
  const services = [
    {
      title: 'فتح سيارات مغلقة',
      description: 'نقدم خدمة فتح احترافية للسيارات المقفلة بدون إحداث أي أضرار، مع استخدام أحدث الأدوات والتقنيات المتخصصة',
      image: 'https://images.unsplash.com/photo-1654805841158-bd6f44901d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      price: 'ابتداءً من 150 ريال',
      features: [
        'خدمة سريعة خلال 20-30 دقيقة',
        'فتح احترافي بدون أضرار',
        'جميع أنواع السيارات',
        'متاح على مدار الساعة'
      ]
    },
    {
      title: 'برمجة المفاتيح',
      description: 'برمجة وتصنيع مفاتيح جديدة لجميع أنواع السيارات الحديثة والقديمة مع ضمان الجودة',
      image: 'https://images.unsplash.com/photo-1678869519789-ad584abb0089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      price: 'ابتداءً من 300 ريال',
      features: [
        'برمجة فورية للمفتاح',
        'نسخ احتياطية',
        'ضمان لمدة سنة',
        'دعم جميع الموديلات'
      ]
    },
    {
      title: 'إصلاح أنظمة القفل',
      description: 'صيانة وإصلاح شامل لجميع أنظمة القفل الإلكترونية والميكانيكية في السيارات',
      image: 'https://images.unsplash.com/photo-1770656505767-32ed52b1a8ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      price: 'ابتداءً من 200 ريال',
      features: [
        'تشخيص دقيق للمشكلة',
        'قطع غيار أصلية',
        'فحص شامل للنظام',
        'ضمان على الإصلاح'
      ]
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
            خدماتنا
          </h1>
        </div>
      </div>

      {/* Services List */}
      <div className="px-6 py-8 max-w-md mx-auto space-y-6">
        {services.map((service, index) => (
          <div key={index} className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-[#2A2A2A] shadow-xl">
            <div className="h-56 overflow-hidden">
              <ImageWithFallback
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                {service.title}
              </h2>
              <p className="text-[#999999] leading-relaxed mb-4">
                {service.description}
              </p>
              
              <div className="mb-4">
                <p className="text-[#B91C1C] font-bold text-xl mb-3">
                  {service.price}
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#B91C1C] mt-2"></div>
                      <p className="text-[#CCCCCC] text-sm">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onOrderService}
                className="w-full py-4 bg-[#B91C1C] text-white font-bold rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
              >
                اطلب الخدمة
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Info Section */}
      <div className="px-6 py-8 max-w-md mx-auto">
        <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
          <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            معلومات إضافية
          </h3>
          <div className="space-y-3 text-[#999999]">
            <p className="leading-relaxed">
              • جميع الأسعار تقريبية وقد تختلف حسب نوع السيارة والموقع
            </p>
            <p className="leading-relaxed">
              • نقدم خدماتنا في جميع مناطق المملكة العربية السعودية
            </p>
            <p className="leading-relaxed">
              • الوقت المتوقع للوصول: 20-45 دقيقة حسب الموقع
            </p>
            <p className="leading-relaxed">
              • خدمة عملاء متاحة 24/7 للرد على استفساراتكم
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
