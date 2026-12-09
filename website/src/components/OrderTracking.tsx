import { Order } from '../App';

interface OrderTrackingProps {
  order: Order;
  onBack: () => void;
}

export function OrderTracking({ order, onBack }: OrderTrackingProps) {
  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'تم استلام الطلب';
      case 'on-the-way':
        return 'الفني في الطريق';
      case 'arrived':
        return 'تم الوصول';
      case 'completed':
        return 'تم إنجاز الخدمة';
      default:
        return 'تم استلام الطلب';
    }
  };

  const getEstimatedTime = (status: string) => {
    switch (status) {
      case 'pending':
        return 'الوقت المتوقع: 20-30 دقيقة';
      case 'on-the-way':
        return 'الوقت المتوقع: 10-15 دقيقة';
      case 'arrived':
        return 'الفني وصل إلى الموقع';
      case 'completed':
        return 'تم إنجاز الخدمة بنجاح';
      default:
        return '';
    }
  };

  const statuses = [
    { key: 'pending', label: 'تم استلام الطلب' },
    { key: 'on-the-way', label: 'الفني في الطريق' },
    { key: 'arrived', label: 'تم الوصول' },
    { key: 'completed', label: 'تم الإنجاز' }
  ];

  const getCurrentStatusIndex = () => {
    return statuses.findIndex(s => s.key === order.status);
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
            تتبع الطلب
          </h1>
        </div>
      </div>

      {/* Status Hero */}
      <div className="bg-gradient-to-b from-[#1A1A1A] to-[#0A0A0A] px-6 py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#B91C1C]/20 flex items-center justify-center border-4 border-[#B91C1C]">
            <div className="text-4xl font-bold text-[#B91C1C]">
              {getCurrentStatusIndex() + 1}
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            {getStatusText(order.status)}
          </h2>
          <p className="text-xl text-[#999999]">
            {getEstimatedTime(order.status)}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 py-8 max-w-md mx-auto">
        <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
          <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            حالة الطلب
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute right-6 top-6 bottom-6 w-1 bg-[#2A2A2A]"></div>
            
            {/* Timeline Items */}
            <div className="space-y-8">
              {statuses.map((status, index) => {
                const isCompleted = index <= getCurrentStatusIndex();
                const isCurrent = index === getCurrentStatusIndex();
                
                return (
                  <div key={status.key} className="flex items-start gap-4 relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 z-10 transition-all ${
                      isCompleted 
                        ? 'bg-[#B91C1C] border-[#B91C1C]' 
                        : 'bg-[#1A1A1A] border-[#2A2A2A]'
                    } ${isCurrent ? 'ring-4 ring-[#B91C1C]/30' : ''}`}>
                      <span className={`font-bold text-lg ${
                        isCompleted ? 'text-white' : 'text-[#666666]'
                      }`}>
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1 pt-2">
                      <h4 className={`font-bold text-lg mb-1 ${
                        isCompleted ? 'text-white' : 'text-[#666666]'
                      }`}>
                        {status.label}
                      </h4>
                      {isCurrent && (
                        <p className="text-[#999999] text-sm">
                          جاري التنفيذ...
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Order Details */}
      <div className="px-6 pb-8 max-w-md mx-auto">
        <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
          <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            تفاصيل الطلب
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-[#999999]">رقم الطلب</span>
              <span className="text-white font-bold">#{order.id}</span>
            </div>
            <div className="h-px bg-[#2A2A2A]"></div>
            <div className="flex justify-between items-start">
              <span className="text-[#999999]">الاسم</span>
              <span className="text-white font-bold">{order.customerName}</span>
            </div>
            <div className="h-px bg-[#2A2A2A]"></div>
            <div className="flex justify-between items-start">
              <span className="text-[#999999]">الهاتف</span>
              <span className="text-white font-bold" dir="ltr">{order.phone}</span>
            </div>
            <div className="h-px bg-[#2A2A2A]"></div>
            <div className="flex justify-between items-start">
              <span className="text-[#999999]">الموقع</span>
              <span className="text-white font-bold text-left">{order.location}</span>
            </div>
            <div className="h-px bg-[#2A2A2A]"></div>
            <div className="flex justify-between items-start">
              <span className="text-[#999999]">نوع السيارة</span>
              <span className="text-white font-bold text-left">{order.carType}</span>
            </div>
            <div className="h-px bg-[#2A2A2A]"></div>
            <div className="flex justify-between items-start">
              <span className="text-[#999999]">المشكلة</span>
              <span className="text-white font-bold text-left max-w-[200px]">{order.issue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <div className="px-6 pb-8 max-w-md mx-auto">
        <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] text-center">
          <h4 className="text-lg font-bold text-white mb-3">
            تحتاج مساعدة؟
          </h4>
          <p className="text-[#999999] mb-4">
            تواصل مع الدعم الفني على مدار الساعة
          </p>
          <a
            href="tel:+966501234567"
            className="inline-block px-8 py-3 bg-[#2A2A2A] text-white font-bold rounded-xl hover:bg-[#3A3A3A] transition-all"
          >
            اتصل الآن
          </a>
        </div>
      </div>
    </div>
  );
}
