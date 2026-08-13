import React from 'react';
import { 
  Star, Zap, ShieldCheck, MapPin, CheckCircle2, 
  Fuel, Smartphone, ArrowRight, Flame, HeartHandshake, Luggage, Clock
} from 'lucide-react';
import { FLEET_DATA, WHATSAPP_NUMBER, OPERATING_HOURS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

interface HeroSectionProps {
  onSelectBike?: (bikeId: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSelectBike }) => {
  const { t } = useLanguage();

  const featuredBikes = FLEET_DATA.filter(bike => 
    ['1', '4', '10', '12', '11'].includes(bike.id)
  );

  const scrollToCalculator = (bikeId?: string) => {
    if (bikeId && onSelectBike) {
      onSelectBike(bikeId);
    }
    const element = document.getElementById('calculator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToFleet = () => {
    const element = document.getElementById('fleet');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToStorage = () => {
    const element = document.getElementById('luggage-hub');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-4 pb-6 px-3.5 overflow-hidden">
      {/* Blue Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-72 bg-gradient-to-b from-blue-500/15 via-sky-500/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-md mx-auto space-y-4">
        
        {/* Top Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
          {/* Google 5.0 Star Badge */}
          <a 
            href="#reviews"
            className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 px-3 py-1.5 rounded-full shadow-sm transition-all transform active:scale-95 group"
          >
            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <div className="flex text-amber-400">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={11} fill="currentColor" />
              ))}
            </div>
            <span className="text-[11px] font-extrabold text-slate-800 dark:text-slate-200">
              5.0 (820+ Reviews)
            </span>
          </a>

          {/* Sanur Port 100m Badge */}
          <span className="inline-flex items-center gap-1 bg-blue-500/15 border border-blue-500/30 text-blue-700 dark:text-blue-300 text-[11px] font-extrabold px-3 py-1.5 rounded-full">
            <MapPin size={12} className="text-blue-600 dark:text-blue-400" />
            100m Pintu Pelabuhan Sanur
          </span>
        </div>

        {/* Main App Hero Card */}
        <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-950/70 rounded-3xl p-5 shadow-app dark:shadow-app-dark relative overflow-hidden text-center space-y-4">
          
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Urgency Stock Alert */}
          <div className="bg-gradient-to-r from-blue-50 to-sky-50 dark:from-blue-950/40 dark:to-sky-950/40 border border-blue-200/80 dark:border-blue-800/60 rounded-2xl p-2.5 flex items-center justify-between gap-2 shadow-xs">
            <div className="flex items-center gap-2 text-left">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
              </span>
              <p className="text-[11px] font-bold text-blue-900 dark:text-blue-200 leading-tight">
                {t('hero.stock_warning')}
              </p>
            </div>
            <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 animate-pulse">
              10% OFF
            </span>
          </div>

          {/* Headline & Value Proposition */}
          <div className="space-y-2">
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight leading-tight">
              {t('hero.title_p1')}{' '}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
                {t('hero.title_p2')}
              </span>
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm mx-auto">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Primary CRO Action Buttons */}
          <div className="space-y-2 pt-1">
            <button
              onClick={() => scrollToCalculator()}
              className="w-full btn-shimmer bg-gradient-to-r from-blue-600 via-sky-600 to-blue-700 hover:from-blue-700 hover:to-sky-700 text-white font-heading font-black text-base py-3.5 px-5 rounded-2xl shadow-glow-blue transform active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap size={18} className="text-yellow-300 fill-current animate-pulse" />
              <span>{t('hero.cta_calc')}</span>
              <ArrowRight size={16} className="ml-0.5" />
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo ASA Rental Sanur, saya mau sewa motor / titip koper untuk penyeberangan Sanur - Nusa Penida dan klaim diskon 10% (Kode: ASA10).')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <HeartHandshake size={14} className="text-blue-500" />
              <span>{t('hero.cta_wa')}</span>
            </a>
          </div>

          {/* Quick Operating Hours Strip */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 font-semibold">
            <Clock size={12} className="text-blue-500" />
            <span>{OPERATING_HOURS}</span>
          </div>

          {/* Trust Value Points Grid */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 font-medium">
              <CheckCircle2 size={13} className="text-blue-500 shrink-0" />
              <span className="truncate">{t('hero.benefit_delivery')}</span>
            </div>
            <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 font-medium">
              <CheckCircle2 size={13} className="text-blue-500 shrink-0" />
              <span className="truncate">{t('hero.benefit_helmets')}</span>
            </div>
            <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 font-medium">
              <Fuel size={13} className="text-amber-500 shrink-0" />
              <span className="truncate">{t('hero.benefit_fuel')}</span>
            </div>
            <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 font-medium">
              <ShieldCheck size={13} className="text-emerald-500 shrink-0" />
              <span className="truncate">{t('hero.benefit_nocc')}</span>
            </div>
          </div>
        </div>

        {/* Featured Fleet Quick Selector Reel */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-blue-100 dark:border-blue-950/60 rounded-2xl p-3 shadow-xs">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <div className="flex items-center gap-1.5">
              <Flame size={14} className="text-blue-500 fill-blue-500" />
              <span className="font-heading font-extrabold text-xs text-slate-900 dark:text-white">
                Paling Diminati di Pelabuhan Sanur
              </span>
            </div>
            <button
              onClick={scrollToFleet}
              className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5"
            >
              Lihat Semua <ArrowRight size={11} />
            </button>
          </div>

          {/* Horizontal Swipe Reel */}
          <div className="flex gap-2.5 overflow-x-auto pb-1.5 no-scrollbar snap-x snap-mandatory">
            {featuredBikes.map((bike) => {
              const discountedPrice = Math.round(bike.priceOriginal * 0.9);
              return (
                <div
                  key={bike.id}
                  onClick={() => scrollToCalculator(bike.id)}
                  className="min-w-[130px] sm:min-w-[140px] snap-center bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2 flex flex-col items-center text-center cursor-pointer hover:border-blue-500 hover:shadow-md transition-all active:scale-95 group relative"
                >
                  {bike.stockLeft <= 2 && (
                    <span className="absolute top-1.5 left-1.5 bg-red-500 text-white text-[8px] font-black px-1.5 py-0.2 rounded-full">
                      Sisa {bike.stockLeft}
                    </span>
                  )}
                  <div className="w-16 h-16 flex items-center justify-center p-1 my-1">
                    <img
                      src={bike.image}
                      alt={bike.name}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-[11px] font-bold text-slate-900 dark:text-white truncate w-full">
                    {bike.name.split(' ')[1] || bike.name}
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[9px] text-slate-400 line-through">
                      {(bike.priceOriginal / 1000).toFixed(0)}k
                    </span>
                    <span className="text-[11px] font-black text-blue-600 dark:text-blue-400">
                      Rp {(discountedPrice / 1000).toFixed(0)}k
                    </span>
                  </div>
                  <span className="text-[8px] text-blue-700 dark:text-blue-300 font-bold bg-blue-100 dark:bg-blue-950/60 px-1.5 py-0.5 rounded mt-1">
                    Diskon 10%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
