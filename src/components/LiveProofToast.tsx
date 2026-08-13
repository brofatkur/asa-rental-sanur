import React, { useState, useEffect } from 'react';
import { BadgeCheck, X, Luggage } from 'lucide-react';
import { SOCIAL_PROOF_EVENTS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const LiveProofToast: React.FC = () => {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3500);

    const loopInterval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % SOCIAL_PROOF_EVENTS.length);
        setIsVisible(true);
      }, 600);
    }, 12000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(loopInterval);
    };
  }, [isDismissed]);

  const currentEvent = SOCIAL_PROOF_EVENTS[currentIndex];

  if (isDismissed) return null;

  return (
    <div className="fixed bottom-20 left-3 right-3 sm:left-auto sm:right-4 sm:w-80 z-40 pointer-events-none">
      <div
        className={`pointer-events-auto bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border border-blue-200/80 dark:border-blue-800/60 shadow-floating rounded-2xl p-3 transition-all duration-500 ease-out transform ${
          isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-6 opacity-0 scale-95'
        }`}
      >
        <div className="flex items-start gap-2.5">
          <div className="relative shrink-0">
            <img
              src={currentEvent.avatar}
              alt={currentEvent.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-500/40"
            />
            <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-0.5 rounded-full ring-2 ring-white dark:ring-slate-800">
              <BadgeCheck size={10} />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {currentEvent.name}{' '}
                <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400">
                  ({currentEvent.location})
                </span>
              </p>
              <button
                onClick={() => setIsDismissed(true)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 transition-colors"
                aria-label="Close notification"
              >
                <X size={12} />
              </button>
            </div>

            <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-1 mt-0.5">
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {currentEvent.bike}
              </span>{' '}
              • {currentEvent.duration}
            </p>

            <div className="flex items-center justify-between mt-1 text-[9px] text-slate-400 dark:text-slate-500">
              <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping shrink-0"></span>
                <span className="truncate">{currentEvent.serviceType}</span>
              </span>
              <span className="shrink-0">{currentEvent.timeAgo}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveProofToast;
