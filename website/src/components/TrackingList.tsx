import { Order } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TrackingListProps {
  orders: Order[];
  onViewOrder: (order: Order) => void;
}

export function TrackingList({ orders, onViewOrder }: TrackingListProps) {
  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'قيد الانتظار';
      case 'on-the-way':
        return 'في الطريق';
      case 'arrived':
        return 'تم الوصول';
      case 'completed':
        return 'مكتمل';
      default:
        return 'قيد الانتظار';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-900/30 text-yellow-500 border-yellow-500/30';
      case 'on-the-way':
        return 'bg-blue-900/30 text-blue-500 border-blue-500/30';
      case 'arrived':
        return 'bg-purple-900/30 text-purple-500 border-purple-500/30';
      case 'completed':
        return 'bg-green-900/30 text-green-500 border-green-500/30';
      default:
        return 'bg-[#2A2A2A] text-[#999999]';
    }
  };

  const activeOrders = orders.filter(o => o.status !== 'completed');
  const completedOrders = orders.filter(o => o.status === 'completed');

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-32">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#1A1A1A] border-b border-[#2A2A2A]">
        <div className="max-w-md mx-auto px-6 py-5">
          <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            تتبع الطلبات
          </h1>
          <p className="text-[#999999] mt-1">
            تابع حالة طلباتك في الوقت الفعلي
          </p>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1771227241320-8fc5388259c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="تتبع الطلبات"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent"></div>
      </div>

      {/* Active Orders */}
      {activeOrders.length > 0 && (
        <div className="px-6 py-8 max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            الطلبات النشطة
          </h2>
          <div className="space-y-4">
            {activeOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => onViewOrder(order)}
                className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      طلب #{order.id}
                    </h3>
                    <p className="text-[#999999] text-sm">
                      {order.date} • {order.time}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-xl text-sm font-bold border ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#666666]">📍</span>
                    <span className="text-white">{order.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#666666]">🚗</span>
                    <span className="text-white">{order.carType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#666666]">⚙️</span>
                    <span className="text-white">{order.issue}</span>
                  </div>
                </div>

                <button
                  className="w-full mt-4 py-3 bg-[#B91C1C] text-white font-bold rounded-xl hover:bg-[#991B1B] transition-all"
                >
                  عرض التفاصيل
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Orders */}
      {completedOrders.length > 0 && (
        <div className="px-6 pb-8 max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            الطلبات المكتملة
          </h2>
          <div className="space-y-4">
            {completedOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => onViewOrder(order)}
                className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] hover:border-[#2A2A2A] transition-all cursor-pointer opacity-70 hover:opacity-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      طلب #{order.id}
                    </h3>
                    <p className="text-[#999999] text-sm">
                      {order.date} • {order.time}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-xl text-sm font-bold border ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#666666]">📍</span>
                    <span className="text-white">{order.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#666666]">🚗</span>
                    <span className="text-white">{order.carType}</span>
                  </div>
                </div>

                <button
                  className="w-full mt-4 py-3 bg-[#2A2A2A] text-white font-bold rounded-xl hover:bg-[#3A3A3A] transition-all"
                >
                  عرض التفاصيل
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {orders.length === 0 && (
        <div className="px-6 py-16 max-w-md mx-auto text-center">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-[#1A1A1A] flex items-center justify-center border-4 border-[#2A2A2A]">
            <span className="text-6xl">📦</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            لا توجد طلبات حالياً
          </h2>
          <p className="text-[#999999] mb-8 leading-relaxed">
            عندما تقوم بإنشاء طلب، ستظهر هنا لتتمكن من متابعتها
          </p>
        </div>
      )}
    </div>
  );
}