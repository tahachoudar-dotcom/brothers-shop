import React, { useState, useRef, useEffect } from 'react';
import { useLang } from '../context/LanguageContext';

const languages = [
  { code: 'ar', name: 'العربية', flag: '/images/flag/flag2.webp' },
  { code: 'fr', name: 'Français', flag: '/images/flag/flag1.webp' },
  { code: 'en', name: 'English', flag: '/images/flag/flag3.webp' },
];

import { useTheme } from '../context/ThemeContext';
// ...
const LanguageSwitcher = () => {
  const { lang, changeLang } = useLang();
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find((l) => l.code === lang) || languages[2];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1 rounded border hover:border-crimson ${theme === 'dark' ? 'bg-[#141414] text-white border-[#2A2A2A]' : 'bg-white text-gray-900 border-[#CCCCCC]'}`}
      >
        <img
          src={currentLang.flag}
          alt={currentLang.name}
          className="w-6 h-4 object-cover rounded-sm"
        />
        <span className="text-sm">{currentLang.name}</span>
      </button>
      {isOpen && (
        <div className={`absolute top-full right-0 mt-2 border rounded shadow-xl z-50 w-40 ${theme === 'dark' ? 'bg-[#0a0a0a] text-white border-[#2A2A2A]' : 'bg-white text-gray-900 border-[#CCCCCC]'}`}>
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                changeLang(l.code);
                setIsOpen(false);
              }}
              className={`flex items-center gap-3 w-full px-4 py-2 ${theme === 'dark' ? 'hover:bg-[#2A2A2A]' : 'hover:bg-[#EEEEEE]'}`}
            >
              <img
                src={l.flag}
                alt={l.name}
                className="w-6 h-4 object-cover rounded-sm"
              />
              <span className="text-sm">{l.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
