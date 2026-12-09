interface BottomNavProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const isActive = (screen: string) => currentScreen === screen;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 bg-[#1A1A1A] border-t border-[#2A2A2A]">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex justify-around items-center">
          {/* Home */}
          <button
            onClick={() => onNavigate('home')}
            className="flex flex-col items-center gap-1 transition-all"
          >
            <div className={`text-sm font-bold transition-all ${
              isActive('home') ? 'text-[#B91C1C]' : 'text-[#666666]'
            }`}>
              الرئيسية
            </div>
            {isActive('home') && (
              <div className="w-12 h-1 bg-[#B91C1C] rounded-full"></div>
            )}
          </button>

          {/* Services */}
          <button
            onClick={() => onNavigate('services')}
            className="flex flex-col items-center gap-1 transition-all"
          >
            <div className={`text-sm font-bold transition-all ${
              isActive('services') ? 'text-[#B91C1C]' : 'text-[#666666]'
            }`}>
              الخدمات
            </div>
            {isActive('services') && (
              <div className="w-12 h-1 bg-[#B91C1C] rounded-full"></div>
            )}
          </button>

          {/* Tracking */}
          <button
            onClick={() => onNavigate('tracking')}
            className="flex flex-col items-center gap-1 transition-all"
          >
            <div className={`text-sm font-bold transition-all ${
              isActive('tracking') ? 'text-[#B91C1C]' : 'text-[#666666]'
            }`}>
              التتبع
            </div>
            {isActive('tracking') && (
              <div className="w-12 h-1 bg-[#B91C1C] rounded-full"></div>
            )}
          </button>

          {/* Contact */}
          <button
            onClick={() => onNavigate('contact')}
            className="flex flex-col items-center gap-1 transition-all"
          >
            <div className={`text-sm font-bold transition-all ${
              isActive('contact') ? 'text-[#B91C1C]' : 'text-[#666666]'
            }`}>
              تواصل
            </div>
            {isActive('contact') && (
              <div className="w-12 h-1 bg-[#B91C1C] rounded-full"></div>
            )}
          </button>

          {/* Profile */}
          <button
            onClick={() => onNavigate('profile')}
            className="flex flex-col items-center gap-1 transition-all"
          >
            <div className={`text-sm font-bold transition-all ${
              isActive('profile') || isActive('account-info') || isActive('help') || isActive('privacy') || isActive('terms') ? 'text-[#B91C1C]' : 'text-[#666666]'
            }`}>
              الملف الشخصي
            </div>
            {(isActive('profile') || isActive('account-info') || isActive('help') || isActive('privacy') || isActive('terms')) && (
              <div className="w-12 h-1 bg-[#B91C1C] rounded-full"></div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
