import { useState } from 'react';
import { User } from '../App';

interface OrderFormProps {
  onSubmit: (orderData: any) => void;
  onCancel: () => void;
  user: User | null;
}

export function OrderForm({ onSubmit, onCancel, user }: OrderFormProps) {
  const [formData, setFormData] = useState({
    customerName: user?.name || '',
    phone: user?.phone || '',
    location: '',
    carType: '',
    issue: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-32">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#1A1A1A] border-b border-[#2A2A2A]">
        <div className="max-w-md mx-auto px-6 py-5 flex items-center gap-4">
          <button
            onClick={onCancel}
            className="text-[#B91C1C] font-bold text-lg"
          >
            إلغاء
          </button>
          <h1 className="text-2xl font-bold text-white flex-1" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            طلب الخدمة
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 py-8 max-w-md mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-white font-bold mb-3 text-lg">
              الاسم الكامل
            </label>
            <input
              type="text"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              className="w-full px-5 py-4 bg-[#1A1A1A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
              placeholder="أدخل اسمك الكامل"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-white font-bold mb-3 text-lg">
              رقم الهاتف
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-5 py-4 bg-[#1A1A1A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
              placeholder="+966 50 123 4567"
              dir="ltr"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-white font-bold mb-3 text-lg">
              الموقع
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-5 py-4 bg-[#1A1A1A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
              placeholder="المدينة والحي"
              required
            />
          </div>

          {/* Car Type */}
          <div>
            <label className="block text-white font-bold mb-3 text-lg">
              نوع السيارة
            </label>
            <input
              type="text"
              value={formData.carType}
              onChange={(e) => setFormData({ ...formData, carType: e.target.value })}
              className="w-full px-5 py-4 bg-[#1A1A1A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all"
              placeholder="مثال: تويوتا كامري 2023"
              required
            />
          </div>

          {/* Issue */}
          <div>
            <label className="block text-white font-bold mb-3 text-lg">
              وصف المشكلة
            </label>
            <textarea
              value={formData.issue}
              onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
              className="w-full px-5 py-4 bg-[#1A1A1A] text-white rounded-xl border-2 border-[#2A2A2A] focus:border-[#B91C1C] focus:outline-none transition-all min-h-32 resize-none"
              placeholder="اشرح المشكلة بالتفصيل"
              required
            />
          </div>

          {/* Info */}
          <div className="bg-[#1A1A1A] rounded-xl p-5 border border-[#2A2A2A]">
            <p className="text-[#999999] text-sm leading-relaxed">
              سيتم التواصل معك خلال دقائق لتأكيد الطلب والوقت المتوقع للوصول
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-5 bg-[#B91C1C] text-white font-bold text-lg rounded-xl hover:bg-[#991B1B] transition-all shadow-lg shadow-[#B91C1C]/30"
            style={{ fontFamily: 'Tajawal, sans-serif' }}
          >
            إرسال الطلب
          </button>
        </form>
      </div>
    </div>
  );
}
