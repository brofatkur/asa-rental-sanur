import React from 'react';
import { Star, BadgeCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { REVIEWS_DATA, MAPS_LINK } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const GoogleReviews: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="py-10 px-3.5 bg-white dark:bg-slate-900 border-t border-blue-100 dark:border-blue-950/80 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-1.5 max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-extrabold border border-blue-500/20">
            <Star size={13} className="text-amber-400 fill-amber-400" />
            <span>Google Reviews & Social Proof</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            {t('reviews.title')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t('reviews.subtitle')}
          </p>
        </div>

        {/* Google 5.0 Official Badge Card */}
        <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-5 shadow-app dark:shadow-app-dark max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-700/80">
            {/* Rating Big Number */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center p-2.5 shadow-xs shrink-0">
                <svg className="w-full h-full" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
              </div>
              
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading font-black text-3xl text-slate-900 dark:text-white">5.0</span>
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Berdasarkan <span className="font-bold text-slate-800 dark:text-slate-200">820+ Ulasan Google Maps</span>
                </p>
              </div>
            </div>

            {/* Google Maps Link */}
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-xs"
            >
              <span>Lihat di Google Maps</span>
              <ExternalLink size={13} />
            </a>
          </div>

          {/* Breakdown Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs">
            <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
              <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200 mb-1">
                <span>{t('reviews.criteria_motor')}</span>
                <span className="text-blue-600 dark:text-blue-400 font-black">5.0 ★</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-full rounded-full"></div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
              <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200 mb-1">
                <span>{t('reviews.criteria_service')}</span>
                <span className="text-blue-600 dark:text-blue-400 font-black">5.0 ★</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-full rounded-full"></div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
              <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200 mb-1">
                <span>{t('reviews.criteria_ontime')}</span>
                <span className="text-blue-600 dark:text-blue-400 font-black">5.0 ★</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-full rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Swipeable Customer Reviews Cards */}
        <div className="flex gap-3 overflow-x-auto pb-3 pt-1 no-scrollbar snap-x snap-mandatory">
          {REVIEWS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="min-w-[280px] sm:min-w-[320px] max-w-[340px] snap-center bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover border border-blue-500/40"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {rev.name}
                      </p>
                      <BadgeCheck size={13} className="text-blue-500 shrink-0" />
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      {rev.cityOrCountry} • <span className="italic">{rev.date}</span>
                    </p>
                  </div>
                </div>

                {/* Stars & Unit Rented */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-[9px] font-bold text-blue-800 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/50 px-1.5 py-0.5 rounded">
                    {rev.bikeRented}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic line-clamp-4">
                  "{rev.text}"
                </p>
              </div>

              {/* Verified Tag & Trip Destination */}
              <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-700/80 flex items-center justify-between text-[10px] text-blue-700 dark:text-blue-300 font-semibold">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-blue-500" />
                  {rev.transitDestination || 'Wisatawan Sanur'}
                </span>
                <span className="text-[9px] text-slate-400">Google Review</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GoogleReviews;
