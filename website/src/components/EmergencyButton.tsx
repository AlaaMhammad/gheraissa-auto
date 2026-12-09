interface EmergencyButtonProps {
  onClick: () => void;
}

export function EmergencyButton({ onClick }: EmergencyButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-30 px-8 py-4 bg-[#B91C1C] text-white font-bold text-lg rounded-full shadow-2xl shadow-[#B91C1C]/50 hover:bg-[#991B1B] transition-all animate-pulse"
      style={{ fontFamily: 'Tajawal, sans-serif' }}
    >
      طلب طارئ
    </button>
  );
}
