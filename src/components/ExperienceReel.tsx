import React from 'react';
import { Camera, MapPin } from 'lucide-react';
import { EXPERIENCE_GALLERY } from '../constants';

const ExperienceReel: React.FC = () => {
  return (
    <section className="py-10 px-3.5 bg-slate-50 dark:bg-slate-950/60 border-t border-blue-100 dark:border-blue-950/80 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-5">
        
        <div className="text-center space-y-1 max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-extrabold border border-blue-500/20">
            <Camera size={13} className="text-blue-500" />
            <span>Momen Wisata Bersama ASA</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            Eksplorasi Sanur, Denpasar & Nusa Penida
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Jelajahi Pantai Sanur, Denpasar, Ubud, dan seberangi Nusa Penida dengan rasa tenang dan nyaman.
          </p>
        </div>

        {/* Gallery Carousel */}
        <div className="flex gap-3 overflow-x-auto pb-3 pt-1 no-scrollbar snap-x snap-mandatory">
          {EXPERIENCE_GALLERY.map((imgSrc, idx) => (
            <div
              key={idx}
              className="min-w-[200px] sm:min-w-[240px] aspect-[4/5] snap-center rounded-2xl overflow-hidden shadow-md relative group border border-slate-200 dark:border-slate-700/80"
            >
              <img
                src={imgSrc}
                alt={`ASA Sanur Experience ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-3">
                <span className="text-white text-xs font-bold flex items-center gap-1">
                  <MapPin size={12} className="text-sky-400" /> Bali Island Adventures
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExperienceReel;
