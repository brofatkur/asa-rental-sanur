import React from 'react';
import { 
  MapPin, Phone, CreditCard, Banknote, 
  QrCode, Landmark, ExternalLink, Navigation, Clock 
} from 'lucide-react';
import { MAPS_LINK, WHATSAPP_NUMBER, WHATSAPP_PHONE_DISPLAY, ADDRESS_TEXT, OFFICE_NAME, OPERATING_HOURS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const LocationSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="location" className="py-10 px-3.5 bg-slate-50 dark:bg-slate-950/70 border-t border-blue-100 dark:border-blue-950/80 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-1.5 max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-extrabold border border-blue-500/20">
            <MapPin size={13} className="text-blue-500" />
            <span>100m dari Pintu Parkir Pelabuhan Sanur</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            {t('location.title')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t('location.subtitle')}
          </p>
        </div>

        {/* Location & Directions Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Map Link Card */}
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-blue-500/15 via-sky-500/5 to-transparent border-2 border-dashed border-blue-500/50 rounded-3xl p-6 flex flex-col items-center justify-center text-center group hover:bg-blue-500/20 transition-all shadow-xs"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform mb-3">
              <Navigation size={28} />
            </div>
            <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1">
              <span>{t('location.gmaps_btn')}</span>
              <ExternalLink size={14} className="text-blue-600 dark:text-blue-400" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              2 menit jalan kaki dari loket tiket & dermaga fast boat Pelabuhan Sanur
            </p>
          </a>

          {/* Contact & Address */}
          <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-5 space-y-3.5 shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <h4 className="text-xs font-black uppercase text-blue-600 dark:text-blue-400 flex items-center gap-1">
                  <MapPin size={13} /> {OFFICE_NAME} (HUBUNGI KAMI)
                </h4>
                <span className="bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Clock size={11} /> Buka Setiap Hari
                </span>
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                {ADDRESS_TEXT}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                ⏰ {OPERATING_HOURS}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/80">
              <h4 className="text-xs font-black uppercase text-slate-400 dark:text-slate-500 flex items-center gap-1 mb-2">
                <Phone size={12} className="text-blue-500" /> WhatsApp Resmi:
              </h4>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-black px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Phone size={14} />
                  <span>{WHATSAPP_PHONE_DISPLAY} (Chat WhatsApp)</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Payment Methods Grid */}
        <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3 shadow-xs">
          <div className="text-center max-w-sm mx-auto">
            <h3 className="font-heading font-black text-sm text-slate-900 dark:text-white">
              {t('location.pay_title')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('location.pay_desc')}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-center flex flex-col items-center justify-center">
              <Banknote size={24} className="text-emerald-500 mb-1.5" />
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">Cash (COD)</span>
              <span className="text-[9px] text-slate-400">Rupiah & Valuta Asing</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-center flex flex-col items-center justify-center">
              <QrCode size={24} className="text-slate-900 dark:text-white mb-1.5" />
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">QRIS All Payment</span>
              <span className="text-[9px] text-slate-400">BCA, GoPay, OVO, Dana</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-center flex flex-col items-center justify-center">
              <CreditCard size={24} className="text-blue-500 mb-1.5" />
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">Kartu Debit / Kredit</span>
              <span className="text-[9px] text-slate-400">Visa, Mastercard</span>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-center flex flex-col items-center justify-center">
              <Landmark size={24} className="text-amber-500 mb-1.5" />
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">Transfer Bank</span>
              <span className="text-[9px] text-slate-400">BCA, Mandiri, BRI, BNI</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LocationSection;
