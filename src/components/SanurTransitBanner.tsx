import React from 'react';
import { Luggage, ShieldCheck, Clock, Navigation, CheckCircle2, ArrowRight, Anchor } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_NUMBER } from '../constants';

const SanurTransitBanner: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="luggage-hub" className="py-6 px-3.5 max-w-md mx-auto">
      <div className="bg-gradient-to-br from-blue-600 via-sky-600 to-blue-800 text-white rounded-3xl p-5 shadow-lg relative overflow-hidden space-y-4 border border-blue-400/40">
        
        {/* Subtle Decorative Ocean Waves */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        {/* Top Tag */}
        <div className="flex items-center justify-between gap-2">
          <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-full border border-white/30 flex items-center gap-1.5">
            <Anchor size={12} className="text-yellow-300" />
            {t('penida.badge')}
          </span>
          <span className="text-[10px] font-extrabold text-sky-200">
            07.00 - 18.00 WITA
          </span>
        </div>

        {/* Headline */}
        <div className="space-y-1.5">
          <h2 className="font-heading font-black text-xl sm:text-2xl leading-tight text-white">
            {t('penida.title')}
          </h2>
          <p className="text-xs text-blue-100 leading-relaxed">
            {t('penida.desc')}
          </p>
        </div>

        {/* 4 Feature Points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm p-2 rounded-xl border border-white/15">
            <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
            <span className="font-semibold text-white">{t('penida.f1')}</span>
          </div>
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm p-2 rounded-xl border border-white/15">
            <Clock size={16} className="text-yellow-300 shrink-0" />
            <span className="font-semibold text-white">{t('penida.f2')}</span>
          </div>
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm p-2 rounded-xl border border-white/15">
            <Navigation size={16} className="text-cyan-300 shrink-0" />
            <span className="font-semibold text-white">{t('penida.f3')}</span>
          </div>
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm p-2 rounded-xl border border-white/15">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span className="font-semibold text-white">{t('penida.f4')}</span>
          </div>
        </div>

        {/* Fast Action Button */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo ASA Rental Sanur, saya mau titip koper di Pelabuhan Sanur untuk penyeberangan fast boat ke Nusa Penida (Kode Promo Diskon 10%: ASA10).')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-white text-blue-800 hover:bg-yellow-300 hover:text-blue-950 font-heading font-black text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
        >
          <Luggage size={16} className="text-blue-600" />
          <span>Booking Loker Titip Koper Nusa Penida</span>
          <ArrowRight size={14} />
        </a>

      </div>
    </section>
  );
};

export default SanurTransitBanner;
