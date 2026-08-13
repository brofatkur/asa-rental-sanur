import React, { useState } from 'react';
import { 
  BadgeCheck, Smartphone, Fuel, Zap, 
  MessageCircle, Sparkles 
} from 'lucide-react';
import { FLEET_DATA, WHATSAPP_NUMBER, PROMO_CODE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

interface FleetGridProps {
  onSelectBike: (bikeId: string) => void;
}

const FleetGrid: React.FC<FleetGridProps> = ({ onSelectBike }) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'All' | 'Standard' | 'Premium'>('All');

  const filteredFleet = filter === 'All' 
    ? FLEET_DATA 
    : FLEET_DATA.filter(b => b.category === filter);

  const formatRupiah = (num: number) => {
    return "Rp " + Math.round(num).toLocaleString('id-ID');
  };

  const handleSelectToCalc = (bikeId: string) => {
    onSelectBike(bikeId);
    const element = document.getElementById('calculator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="fleet" className="py-10 px-3.5 bg-white dark:bg-slate-900 border-t border-blue-100 dark:border-blue-950/80 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-5">
        
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-extrabold border border-blue-500/20">
            <Zap size={13} className="text-blue-500 fill-blue-500" />
            <span>Katalog 13 Unit Motor ASA Sanur</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            {t('fleet.title')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t('fleet.subtitle')}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center">
          <div className="inline-grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl max-w-sm w-full">
            {(['All', 'Standard', 'Premium'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`py-2 text-xs font-bold rounded-xl transition-all ${
                  filter === cat
                    ? 'bg-blue-600 text-white shadow-sm font-extrabold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat === 'All' ? t('fleet.filter_all') : cat === 'Standard' ? t('fleet.filter_std') : t('fleet.filter_prem')}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 pt-2">
          {filteredFleet.map((bike) => {
            const discountedPrice = Math.round(bike.priceOriginal * 0.9);
            const isLowStock = bike.stockLeft <= 2;

            return (
              <div
                key={bike.id}
                className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3 flex flex-col justify-between hover:shadow-md transition-all group relative overflow-hidden"
              >
                {/* Top Badges */}
                <div className="flex items-center justify-between gap-1 mb-1">
                  {bike.category === 'Premium' ? (
                    <span className="bg-slate-900 dark:bg-black text-sky-400 text-[9px] font-black px-1.5 py-0.5 rounded border border-blue-500/30">
                      PREMIUM
                    </span>
                  ) : (
                    <span className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                      STD
                    </span>
                  )}

                  {isLowStock ? (
                    <span className="bg-red-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full flex items-center gap-0.5 animate-pulse">
                      Sisa {bike.stockLeft}
                    </span>
                  ) : (
                    <span className="text-[9px] text-blue-600 dark:text-blue-400 font-bold bg-blue-100 dark:bg-blue-950/60 px-1.5 py-0.5 rounded">
                      Tersedia
                    </span>
                  )}
                </div>

                {/* Bike Image */}
                <div className="aspect-square w-full flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={bike.image}
                    alt={bike.name}
                    className="w-full h-full object-contain drop-shadow-sm"
                    loading="lazy"
                  />
                </div>

                {/* Bike Title & Specs */}
                <div className="space-y-1 my-1 text-center">
                  <h3 className="font-heading font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                    {bike.name}
                  </h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    {bike.cc} • Matic Injection
                  </p>
                </div>

                {/* Features Included */}
                <div className="flex flex-wrap items-center justify-center gap-1 text-[9px] text-slate-600 dark:text-slate-300 py-1 bg-white/70 dark:bg-slate-900/50 rounded-lg my-1.5">
                  <span className="flex items-center gap-0.5">
                    <BadgeCheck size={10} className="text-blue-500" /> 2 Helm
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Smartphone size={10} className="text-sky-500" /> Holder
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Fuel size={10} className="text-amber-500" /> Full Tank
                  </span>
                </div>

                {/* Pricing & 10% Discount Badge */}
                <div className="text-center pt-1 border-t border-slate-200 dark:border-slate-700/60 mb-2">
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="text-[10px] text-slate-400 line-through">
                      {formatRupiah(bike.priceOriginal)}
                    </span>
                    <span className="bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 text-[9px] font-black px-1 rounded">
                      -10%
                    </span>
                  </div>
                  <div className="flex items-baseline justify-center gap-0.5">
                    <span className="font-heading font-black text-sm sm:text-base text-blue-600 dark:text-blue-400">
                      {formatRupiah(discountedPrice)}
                    </span>
                    <span className="text-[9px] text-slate-400 font-normal">/24 Jam</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-1">
                  <button
                    onClick={() => handleSelectToCalc(bike.id)}
                    className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-extrabold text-[11px] py-2 px-2 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Zap size={12} fill="currentColor" />
                    <span>{t('fleet.book_now')}</span>
                  </button>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo ASA Rental Sanur, saya mau sewa motor ${bike.name} (${bike.cc}) dengan diskon promo 10% (Kode: ${PROMO_CODE}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold text-[10px] py-1 px-2 rounded-lg transition-all flex items-center justify-center gap-1"
                  >
                    <MessageCircle size={11} className="text-blue-500" />
                    <span>Chat WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FleetGrid;
