import React, { useState, useEffect } from 'react';
import { 
  Calculator as CalcIcon, Check, Sparkles, Zap, 
  Clock, Calendar, MessageCircle, BadgeCheck, Luggage 
} from 'lucide-react';
import { FLEET_DATA, ADDON_ITEMS, WHATSAPP_NUMBER, PROMO_CODE, DISCOUNT_RATE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

interface CalculatorProps {
  selectedBikeId?: string;
  onBikeChange?: (bikeId: string) => void;
}

const triggerConfetti = () => {
  try {
    const count = 50;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      const colors = ['#2563eb', '#0284c7', '#06b6d4', '#3b82f6', '#facc15'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.position = 'fixed';
      particle.style.zIndex = '9999';
      particle.style.width = `${Math.floor(Math.random() * 8) + 6}px`;
      particle.style.height = `${Math.floor(Math.random() * 8) + 6}px`;
      particle.style.backgroundColor = color;
      particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      particle.style.left = `${Math.random() * 80 + 10}vw`;
      particle.style.top = '70vh';
      particle.style.pointerEvents = 'none';
      particle.style.transition = 'all 1.2s cubic-bezier(0.25, 1, 0.5, 1)';
      document.body.appendChild(particle);

      requestAnimationFrame(() => {
        const destX = (Math.random() - 0.5) * 200;
        const destY = -(Math.random() * 250 + 100);
        particle.style.transform = `translate(${destX}px, ${destY}px) rotate(${Math.random() * 720}deg)`;
        particle.style.opacity = '0';
      });

      setTimeout(() => {
        particle.remove();
      }, 1300);
    }
  } catch (e) {
    // Fallback
  }
};

const formatRupiah = (num: number) => {
  return "Rp " + Math.round(num).toLocaleString('id-ID');
};

const Calculator: React.FC<CalculatorProps> = ({ selectedBikeId, onBikeChange }) => {
  const { t, language } = useLanguage();
  const isEn = language === 'en';

  const [category, setCategory] = useState<'All' | 'Standard' | 'Premium'>('All');
  const [activeBikeId, setActiveBikeId] = useState<string>(selectedBikeId || '1');
  const [rentalType, setRentalType] = useState<'24h' | 'sameday'>('24h');
  const [days, setDays] = useState(3);

  const now = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  const defaultPickup = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T08:00`;
  
  const returnDateCalc = new Date(now.getTime() + (rentalType === '24h' ? days * 24 : 8) * 60 * 60 * 1000);
  const defaultReturn = `${returnDateCalc.getFullYear()}-${pad(returnDateCalc.getMonth() + 1)}-${pad(returnDateCalc.getDate())}T${pad(returnDateCalc.getHours())}:${pad(returnDateCalc.getMinutes())}`;

  const [pickupDate, setPickupDate] = useState(defaultPickup);
  const [returnDate, setReturnDate] = useState(defaultReturn);

  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({
    koper_penida: false,
    simcard: false,
    shower_transit: false
  });

  useEffect(() => {
    if (selectedBikeId) {
      setActiveBikeId(selectedBikeId);
      const bike = FLEET_DATA.find(b => b.id === selectedBikeId);
      if (bike) {
        setCategory(bike.category);
      }
    }
  }, [selectedBikeId]);

  const filteredBikes = category === 'All' 
    ? FLEET_DATA 
    : FLEET_DATA.filter(b => b.category === category);

  const currentBike = FLEET_DATA.find(b => b.id === activeBikeId) || FLEET_DATA[0];

  const dailyNormalRate = rentalType === '24h' ? currentBike.priceOriginal : currentBike.priceSameDay;
  const subtotalNormal = rentalType === '24h' ? dailyNormalRate * days : dailyNormalRate;
  
  const discountAmount = Math.round(subtotalNormal * DISCOUNT_RATE);
  const bikeTotalDiscounted = subtotalNormal - discountAmount;

  const addonsTotal = ADDON_ITEMS.reduce((acc, item) => {
    if (selectedAddons[item.id]) {
      const multiplier = (item.id === 'koper_penida' && rentalType === '24h') ? days : 1;
      return acc + (item.priceDiscounted * multiplier);
    }
    return acc;
  }, 0);

  const finalTotalCOD = bikeTotalDiscounted + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleBikeSelect = (id: string) => {
    setActiveBikeId(id);
    if (onBikeChange) onBikeChange(id);
  };

  const generateWhatsAppMessage = () => {
    const datePickupFormatted = pickupDate.replace('T', ' ');
    const dateReturnFormatted = returnDate.replace('T', ' ');
    const typeLabel = rentalType === '24h' ? `${days} Days (24 Hours Full)` : `Same Day Package (Max 8 Hours)`;
    
    const chosenAddonList = ADDON_ITEMS
      .filter(item => selectedAddons[item.id])
      .map(item => `- ${isEn ? item.titleEn : item.titleId} (${formatRupiah(item.priceDiscounted)})`)
      .join('\n');

    const msg = `Halo ASA Rental Motor Denpasar & Sanur Hub! 🛵\n\nSaya ingin memesan sewa motor / titip koper dengan *PROMO FLASH SALE 10% (Kode: ${PROMO_CODE})*:\n\n` +
      `📋 *Rincian Booking Sanur:*\n` +
      `• Unit: *${currentBike.name} (${currentBike.cc})*\n` +
      `• Paket: *${typeLabel}*\n` +
      `• Waktu Ambil: *${datePickupFormatted}*\n` +
      `• Waktu Kembali: *${dateReturnFormatted}*\n` +
      (chosenAddonList ? `• Layanan Tambahan Sanur:\n${chosenAddonList}\n` : '') +
      `\n💰 *Perhitungan Harga Promo:*\n` +
      `• Harga Normal: ${formatRupiah(subtotalNormal)}\n` +
      `• Diskon Flash 10%: -${formatRupiah(discountAmount)}\n` +
      (addonsTotal > 0 ? `• Total Add-on: +${formatRupiah(addonsTotal)}\n` : '') +
      `👉 *TOTAL BAYAR DI TEMPAT (COD): ${formatRupiah(finalTotalCOD)}*\n\n` +
      `Mohon konfirmasi ketersediaan unit / loker di Kantor Sanur (Jl. Matahari Terbit). Terima kasih! 🙏`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  const handleBookingSubmit = (e: React.MouseEvent) => {
    triggerConfetti();
    setTimeout(() => {
      window.open(generateWhatsAppMessage(), '_blank');
    }, 250);
  };

  return (
    <section id="calculator" className="py-8 px-3.5 bg-slate-50 dark:bg-slate-950/60 transition-colors duration-300">
      <div className="max-w-md mx-auto space-y-4">
        
        {/* Section Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/15 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-extrabold border border-blue-500/30">
            <CalcIcon size={13} className="text-blue-600 dark:text-blue-400" />
            <span>Kalkulator Transparan Sanur</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            {t('calc.title')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
            {t('calc.subtitle')}
          </p>
        </div>

        {/* Main Interactive Calculator Card */}
        <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-950/80 rounded-3xl p-4 sm:p-5 shadow-app dark:shadow-app-dark space-y-5">
          
          {/* Step 1: Category Filter & Scooter Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">1</span>
                {t('calc.step1')}
              </label>
              {currentBike.stockLeft <= 2 && (
                <span className="text-[10px] font-black text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-950/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                  Sisa {currentBike.stockLeft} Unit di Sanur!
                </span>
              )}
            </div>

            {/* Category Segmented Tabs */}
            <div className="grid grid-cols-3 gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl">
              {(['All', 'Standard', 'Premium'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`py-1.5 text-xs font-bold rounded-xl transition-all ${
                    category === cat
                      ? 'bg-blue-600 text-white shadow-sm font-extrabold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat === 'All' ? t('calc.tab_all') : cat === 'Standard' ? 'Standard Matic' : 'Maxi / Premium'}
                </button>
              ))}
            </div>

            {/* Bike Horizontal Cards Reel */}
            <div className="flex gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar snap-x snap-mandatory">
              {filteredBikes.map((bike) => {
                const isSelected = bike.id === currentBike.id;
                const discountedPrice = Math.round(bike.priceOriginal * 0.9);

                return (
                  <div
                    key={bike.id}
                    onClick={() => handleBikeSelect(bike.id)}
                    className={`min-w-[125px] snap-center rounded-2xl p-2.5 text-center cursor-pointer transition-all relative flex flex-col items-center justify-between border-2 ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 shadow-md ring-2 ring-blue-500/20'
                        : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute -top-2 -right-1 bg-blue-600 text-white rounded-full p-0.5 shadow">
                        <Check size={12} />
                      </div>
                    )}
                    
                    <div className="w-14 h-14 my-1 flex items-center justify-center">
                      <img
                        src={bike.image}
                        alt={bike.name}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>

                    <div className="w-full">
                      <p className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                        {bike.name}
                      </p>
                      <p className="text-[9px] text-slate-400 font-medium">{bike.cc}</p>
                      <div className="mt-1 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400">
                          {formatRupiah(discountedPrice)}
                        </span>
                        <span className="text-[8px] text-slate-400 block">/24 jam</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Rental Mode & Duration */}
          <div className="space-y-2.5 pt-1 border-t border-slate-100 dark:border-slate-800">
            <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">2</span>
              {t('calc.step2')}
            </label>

            {/* Same Day vs 24h Selector */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setRentalType('24h')}
                className={`p-3 rounded-2xl border-2 text-left transition-all relative ${
                  rentalType === '24h'
                    ? 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/20 text-slate-900 dark:text-white shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black">{t('calc.type_24h')}</span>
                  {rentalType === '24h' && <BadgeCheck size={14} className="text-blue-500" />}
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                  {t('calc.type_24h_sub')}
                </span>
                <span className="inline-block mt-1.5 bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                  Paling Populer ⭐
                </span>
              </button>

              <button
                onClick={() => setRentalType('sameday')}
                className={`p-3 rounded-2xl border-2 text-left transition-all relative ${
                  rentalType === 'sameday'
                    ? 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/20 text-slate-900 dark:text-white shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black">{t('calc.type_sameday')}</span>
                  {rentalType === 'sameday' && <BadgeCheck size={14} className="text-blue-500" />}
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                  {t('calc.type_sameday_sub')}
                </span>
                <span className="inline-block mt-1.5 bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                  Day Trip Sanur ⚡
                </span>
              </button>
            </div>

            {/* Days Stepper for 24h Mode */}
            {rentalType === '24h' && (
              <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {t('calc.days_label')}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    1 Hari = 24 Jam Full terhitung dari jam serah terima
                  </p>
                </div>
                
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1 rounded-xl shadow-xs">
                  <button
                    onClick={() => setDays(Math.max(1, days - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 active:scale-95 transition-all flex items-center justify-center text-sm"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-heading font-black text-sm text-slate-900 dark:text-white">
                    {days}
                  </span>
                  <button
                    onClick={() => setDays(days + 1)}
                    className="w-8 h-8 rounded-lg bg-blue-600 font-bold text-white hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center text-sm"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Date & Time Selectors */}
          <div className="space-y-2.5 pt-1 border-t border-slate-100 dark:border-slate-800">
            <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">3</span>
              {t('calc.step3')}
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <Calendar size={12} className="text-blue-500" />
                  {t('calc.pickup_time')}
                </label>
                <input
                  type="datetime-local"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <Clock size={12} className="text-blue-500" />
                  {t('calc.return_time')}
                </label>
                <input
                  type="datetime-local"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Step 4: Optional Add-on Upsells (Highlighting Nusa Penida Luggage Storage) */}
          <div className="space-y-2.5 pt-1 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">4</span>
                {t('calc.step4')}
              </label>
              <span className="text-[10px] text-blue-700 dark:text-blue-300 font-bold bg-blue-100 dark:bg-blue-950/60 px-2 py-0.5 rounded">
                Hemat s/d 25%
              </span>
            </div>

            <div className="space-y-2">
              {ADDON_ITEMS.map((item) => {
                const isChecked = !!selectedAddons[item.id];
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleAddon(item.id)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isChecked
                        ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`w-5 h-5 rounded-lg border flex items-center justify-center mt-0.5 shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                      }`}>
                        {isChecked && <Check size={12} />}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-slate-900 dark:text-white">
                            {isEn ? item.titleEn : item.titleId}
                          </p>
                          {item.isPopular && (
                            <span className="bg-amber-400 text-slate-900 text-[8px] font-black px-1.5 py-0.2 rounded-full">
                              RECOMMENDED
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">
                          {isEn ? item.noteEn : item.noteId}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] text-slate-400 line-through block">
                        {formatRupiah(item.priceOriginal)}
                      </span>
                      <span className="text-xs font-black text-blue-600 dark:text-blue-400">
                        {formatRupiah(item.priceDiscounted)}
                        <span className="text-[9px] font-normal text-slate-400">{item.unit}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 5: High-Converting Transparent Invoice Breakdown */}
          <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-xl space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-sky-400" />
                <span className="font-heading font-black text-sm tracking-wide text-sky-300">
                  {t('calc.summary_title')}
                </span>
              </div>
              <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                <Zap size={10} fill="currentColor" /> DISKON 10% AKTIF
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>{t('calc.unit_label')}</span>
                <span className="font-bold text-white">{currentBike.name}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>{t('calc.duration_label')}</span>
                <span className="font-bold text-white">
                  {rentalType === '24h' ? `${days} Hari (24 Jam Full)` : 'Same Day (Max 8 Jam)'}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>{t('calc.subtotal_normal')}</span>
                <span className="line-through">{formatRupiah(subtotalNormal)}</span>
              </div>
              
              <div className="flex justify-between text-sky-400 font-bold bg-blue-950/40 border border-blue-800/60 p-2 rounded-xl">
                <span>{t('calc.discount_applied')}</span>
                <span>-{formatRupiah(discountAmount)}</span>
              </div>

              {addonsTotal > 0 && (
                <div className="flex justify-between text-yellow-300">
                  <span>{t('calc.addons_total')}</span>
                  <span>+{formatRupiah(addonsTotal)}</span>
                </div>
              )}
            </div>

            {/* Total Pay on Arrival */}
            <div className="pt-2 border-t border-slate-800 flex items-baseline justify-between">
              <div>
                <span className="text-[11px] font-semibold text-slate-400 block">
                  {t('calc.final_total')}
                </span>
                <span className="text-[10px] text-sky-400 font-medium">
                  {t('calc.save_amount')} <span className="font-bold underline">{formatRupiah(discountAmount)}</span>
                </span>
              </div>
              <div className="text-right">
                <span className="font-heading font-black text-2xl text-sky-400 tracking-tight">
                  {formatRupiah(finalTotalCOD)}
                </span>
              </div>
            </div>

            {/* WhatsApp Direct Action Button */}
            <button
              onClick={handleBookingSubmit}
              className="w-full btn-shimmer bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-heading font-black text-base py-3.5 px-4 rounded-xl shadow-glow-blue transform active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <MessageCircle size={20} fill="currentColor" />
              <span>{t('calc.btn_book_wa')}</span>
            </button>

            <p className="text-[10px] text-slate-400 text-center leading-tight">
              {t('calc.cta_guarantee')}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Calculator;
