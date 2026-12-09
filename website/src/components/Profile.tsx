import { User, Order } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfileProps {
  user: User;
  orders: Order[];
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onViewOrder: (order: Order) => void;
}

export function Profile({ user, orders, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms, onViewOrder }: ProfileProps) {
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const activeOrders = orders.filter(o => o.status !== 'completed').length;

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-32">
      {/* Header with User Info */}
      <div className="relative overflow-hidden">
        {/* Background Image */}
        <div className="h-56 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1571001437100-9d282569809b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0A]/70 to-[#0A0A0A]"></div>
        </div>
        
        {/* Profile Info */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-6">
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full border-4 border-[#B91C1C] shadow-lg shadow-[#B91C1C]/30 overflow-hidden bg-white">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#2A2A2A] flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">
                    {user.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Tajawal, sans-serif' }}>
              {user.name}
            </h1>
            <p className="text-[#999999]" dir="ltr">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-8 max-w-md mx-auto">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] text-center">
            <div className="text-4xl font-bold text-[#B91C1C] mb-2">
              {completedOrders}
            </div>
            <p className="text-[#999999]">طلبات منجزة</p>
          </div>
          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A] text-center">
            <div className="text-4xl font-bold text-[#B91C1C] mb-2">
              {activeOrders}
            </div>
            <p className="text-[#999999]">طلبات نشطة</p>
          </div>
        </div>
      </div>

      {/* Service Gallery */}
      <div className="px-6 pb-8 max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
          نحن في خدمتك
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative h-40 rounded-xl overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1771340012378-3c86cb649193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="فريقنا"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent flex items-end p-3">
              <p className="text-white font-bold text-sm">فريق محترف</p>
            </div>
          </div>
          <div className="relative h-40 rounded-xl overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1770656505767-32ed52b1a8ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="خدمة سريعة"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent flex items-end p-3">
              <p className="text-white font-bold text-sm">خدمة سريعة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      {orders.length > 0 && (
        <div className="px-6 pb-8 max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            آخر الطلبات
          </h2>
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <button
                key={order.id}
                onClick={() => onViewOrder(order)}
                className="w-full bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all text-right"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-bold">#{order.id}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    order.status === 'completed' 
                      ? 'bg-green-900/30 text-green-400' 
                      : order.status === 'on-the-way'
                      ? 'bg-[#B91C1C]/20 text-[#B91C1C]'
                      : 'bg-yellow-900/30 text-yellow-400'
                  }`}>
                    {order.status === 'completed' ? 'منجز' : order.status === 'on-the-way' ? 'في الطريق' : 'قيد الانتظار'}
                  </span>
                </div>
                <p className="text-[#999999] text-sm mb-2">{order.carType}</p>
                <p className="text-[#666666] text-sm">{order.location}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Menu Options */}
      <div className="px-6 pb-8 max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
          الإعدادات
        </h2>
        <div className="space-y-3">
          <button
            onClick={onAccountInfo}
            className="w-full bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all text-right"
          >
            <h3 className="text-white font-bold text-lg mb-1">تعديل الحساب</h3>
            <p className="text-[#666666] text-sm">تحديث معلوماتك الشخصية</p>
          </button>

          <button
            onClick={onHelp}
            className="w-full bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all text-right"
          >
            <h3 className="text-white font-bold text-lg mb-1">المساعدة والدعم</h3>
            <p className="text-[#666666] text-sm">احصل على المساعدة التي تحتاجها</p>
          </button>

          <button
            onClick={onPrivacy}
            className="w-full bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all text-right"
          >
            <h3 className="text-white font-bold text-lg mb-1">سياسة الخصوصية</h3>
            <p className="text-[#666666] text-sm">كيف نحمي بياناتك</p>
          </button>

          <button
            onClick={onTerms}
            className="w-full bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A] hover:border-[#B91C1C] transition-all text-right"
          >
            <h3 className="text-white font-bold text-lg mb-1">الشروط والأحكام</h3>
            <p className="text-[#666666] text-sm">شروط استخدام الخدمة</p>
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 pb-8 max-w-md mx-auto space-y-3">
        <button
          onClick={onLogout}
          className="w-full bg-[#2A2A2A] rounded-xl p-5 border border-[#3A3A3A] hover:border-[#B91C1C] transition-all"
        >
          <h3 className="text-white font-bold text-lg">تسجيل الخروج</h3>
        </button>

        <button
          onClick={onDeleteAccount}
          className="w-full bg-[#1A1A1A] rounded-xl p-5 border-2 border-[#B91C1C]/30 hover:border-[#B91C1C] transition-all"
        >
          <h3 className="text-[#B91C1C] font-bold text-lg">حذف الحساب</h3>
        </button>
      </div>
    </div>
  );
}