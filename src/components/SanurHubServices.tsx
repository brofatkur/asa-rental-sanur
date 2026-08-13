import React from 'react';
import { Luggage, Footprints, Anchor, Droplet, ShieldCheck, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SanurHubServices: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-10 px-3.5 bg-slate-50 dark:bg-slate-950/70 border-t border-blue-100 dark:border-blue-950/80 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-1.5 max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-extrabold border border-blue-500/20">
            <Anchor size={13} className="text-blue-500" />
            <span>Fasilitas Lengkap Pelabuhan Sanur</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            {t('services.title')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t('services.subtitle')}
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Card 1: Luggage Storage */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2.5 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Luggage size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.luggage_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.luggage_desc')}
            </p>
          </div>

          {/* Card 2: Proximity */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2.5 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Footprints size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.proximity_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.proximity_desc')}
            </p>
          </div>

          {/* Card 3: Free Gate Delivery */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2.5 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Anchor size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.delivery_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.delivery_desc')}
            </p>
          </div>

          {/* Card 4: Shower & Fresh Up */}
          <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-2.5 hover:border-blue-500 transition-all shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Droplet size={20} />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              {t('services.shower_title')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('services.shower_desc')}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SanurHubServices;
