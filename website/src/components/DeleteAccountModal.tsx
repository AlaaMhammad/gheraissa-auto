interface DeleteAccountModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteAccountModal({ isOpen, onCancel, onConfirm }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6" dir="rtl">
      <div className="absolute inset-0 bg-black/80" onClick={onCancel}></div>
      <div className="relative bg-[#1A1A1A] rounded-2xl p-8 max-w-md w-full border border-[#2A2A2A]">
        <div className="text-center mb-6">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#B91C1C]/20 flex items-center justify-center">
            <span className="text-4xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            حذف الحساب
          </h2>
          <p className="text-[#999999] leading-relaxed">
            هل أنت متأكد من رغبتك في حذف حسابك؟ سيتم حذف جميع بياناتك بشكل نهائي ولا يمكن استرجاعها.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={onConfirm}
            className="w-full py-4 bg-[#B91C1C] text-white font-bold rounded-xl hover:bg-[#991B1B] transition-all"
          >
            نعم، احذف الحساب
          </button>
          <button
            onClick={onCancel}
            className="w-full py-4 bg-[#2A2A2A] text-white font-bold rounded-xl hover:bg-[#3A3A3A] transition-all"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}
