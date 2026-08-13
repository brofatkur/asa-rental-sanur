import React, { useState, useEffect } from 'react';
import { Timer, Zap, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROMO_CODE } from '../constants';

const PromoTicker: React.FC = () => {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        }
        return { minutes: 14, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 text-white py-1.5 px-3 shadow-md transition-colors">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 text-xs">
        
        {/* Left: Promo Tag & Text */}
        <div className="flex items-center gap-1.5 font-bold truncate">
          <span className="bg-yellow-300 text-blue-950 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0 animate-pulse">
            <Zap size={11} fill="currentColor" /> {t('promo.flash_badge')}
          </span>
          <span className="truncate hidden xs:inline font-semibold">
            {t('promo.banner_title')}
          </span>
          <span className="bg-black/25 text-yellow-200 text-[10px] font-mono px-1.5 py-0.5 rounded border border-yellow-300/30 shrink-0 flex items-center gap-1">
            <Tag size={10} /> {PROMO_CODE}
          </span>
        </div>

        {/* Right: Live Countdown Timer */}
        <div className="flex items-center gap-1 bg-black/30 px-2.5 py-0.5 rounded-lg border border-blue-400/40 text-yellow-300 font-mono font-black text-xs shrink-0 shadow-inner">
          <Timer size={13} className="text-yellow-300 animate-spin-slow" />
          <span className="hidden sm:inline text-[11px] font-sans font-medium text-blue-200 mr-0.5">
            {t('promo.timer_label')}
          </span>
          <span className="tracking-wider">
            {pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
          </span>
        </div>

      </div>
    </div>
  );
};

export default PromoTicker;
