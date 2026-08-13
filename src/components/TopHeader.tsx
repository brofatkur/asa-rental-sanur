import React, { useState, useEffect } from 'react';
import { Globe, Sun, Moon, MapPin, Clock } from 'lucide-react';
import { AsaLogo } from './AsaLogo';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

const TopHeader: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('asa_theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('asa_theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('asa_theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-blue-100 dark:border-blue-950/80 transition-colors duration-300 shadow-xs">
      <div className="max-w-4xl mx-auto px-3.5 py-2.5 flex items-center justify-between gap-2">
        
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-1.5 group transition-transform active:scale-95">
          <AsaLogo className="h-9 sm:h-10 w-auto" isDark={isDark} />
        </a>

        {/* Right Tools */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* Sanur Port Proximity Badge */}
          <span className="hidden sm:inline-flex items-center gap-1 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
            <MapPin size={11} className="text-blue-600 dark:text-blue-400" />
            100m Pelabuhan Sanur
          </span>

          {/* Language Selector */}
          <div className="relative flex items-center bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-1 transition-all">
            <Globe size={13} className="text-slate-500 dark:text-slate-400 mr-1 shrink-0" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-200 outline-none border-none cursor-pointer pr-1"
              aria-label="Select Language"
            >
              <option value="en" className="text-slate-900 bg-white dark:bg-slate-900">🇬🇧 EN</option>
              <option value="id" className="text-slate-900 bg-white dark:bg-slate-900">🇮🇩 ID</option>
              <option value="cn" className="text-slate-900 bg-white dark:bg-slate-900">🇨🇳 中文</option>
              <option value="ar" className="text-slate-900 bg-white dark:bg-slate-900">🇸🇦 AR</option>
            </select>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all active:scale-90"
            aria-label="Toggle Dark Mode"
            title="Toggle Dark Mode"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

        </div>
      </div>
    </header>
  );
};

export default TopHeader;
