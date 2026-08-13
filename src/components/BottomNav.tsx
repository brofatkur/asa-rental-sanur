import React from 'react';
import { Home, Bike, Calculator, MessageCircle, MapPin, Luggage } from 'lucide-react';
import { WHATSAPP_NUMBER, PROMO_CODE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const BottomNav: React.FC = () => {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-blue-100 dark:border-blue-950/80 pb-[env(safe-area-inset-bottom,0px)] shadow-floating transition-colors duration-300">
      <div className="max-w-md mx-auto grid grid-cols-5 h-16 items-center px-1">
        
        {/* Tab 1: Home */}
        <button
          onClick={() => scrollTo('home')}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 active:scale-95 transition-all"
        >
          <Home size={18} />
          <span className="text-[9px] font-bold">{t('nav.home')}</span>
        </button>

        {/* Tab 2: Fleet */}
        <button
          onClick={() => scrollTo('fleet')}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 active:scale-95 transition-all"
        >
          <Bike size={18} />
          <span className="text-[9px] font-bold">{t('nav.fleet')}</span>
        </button>

        {/* Tab 3: Calc (Center Highlight) */}
        <button
          onClick={() => scrollTo('calculator')}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 active:scale-95 transition-all relative"
        >
          <div className="w-8 h-8 rounded-full bg-blue-500/15 dark:bg-blue-500/25 text-blue-600 dark:text-blue-400 flex items-center justify-center -mt-2 shadow-xs">
            <Calculator size={17} />
          </div>
          <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400">{t('nav.calc')}</span>
        </button>

        {/* Tab 4: Luggage Hub / Location */}
        <button
          onClick={() => scrollTo('luggage-hub')}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 active:scale-95 transition-all"
        >
          <Luggage size={18} />
          <span className="text-[9px] font-bold">{t('nav.storage')}</span>
        </button>

        {/* Tab 5: Direct WhatsApp CTA */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo ASA Rental Sanur, saya ingin sewa motor / titip koper di Pelabuhan Sanur dengan promo diskon 10% (Kode: ' + PROMO_CODE + ').')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-2xl py-1.5 px-1 shadow-md hover:from-blue-700 hover:to-sky-700 active:scale-95 transition-all relative overflow-hidden group mr-1"
        >
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-400 rounded-full ring-2 ring-white dark:ring-slate-900 animate-ping"></span>
          <MessageCircle size={17} fill="currentColor" />
          <span className="text-[9px] font-black">{t('nav.whatsapp')}</span>
        </a>

      </div>
    </div>
  );
};

export default BottomNav;
