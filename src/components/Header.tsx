import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import LanguageSwitcher from './LanguageSwitcher';
import CartDrawer from './CartDrawer';

const products = [
  { id: 1, name: 'Lunettes transparentes minimalistes', price: 49, oldPrice: 163, image: '/images/glasses/glasses1.avif' },
];

const Header = () => {
  const { t, lang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const { cartItems, isCartOpen, toggleCart, closeCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsMenuOpen(false);
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) setSuggestions([]);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchTerm.length > 0) {
      const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchTerm]);

  const logoSrc = theme === 'dark' ? '/images/logo1browser/black1.jpeg' : '/images/logo1browser/white1.jpeg';
  const searchIconSrc = theme === 'dark' ? '/images/logo/search1.jpeg' : '/images/logo/search2.jpeg';
  const panierIconSrc = theme === 'dark' ? '/images/panierlogo/panierblack.jpeg' : '/images/panierlogo/panierwhite.jpeg';

  return (
    <>
    <header className={`sticky top-0 border-b z-50 ${theme === 'dark' ? 'bg-[#0a0a0a] text-white border-[#2A2A2A]' : 'bg-white text-gray-900 border-[#CCCCCC]'}`} style={{ minHeight: '96px' }}>
      <div className="container mx-auto h-24 flex items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <div className="relative" ref={menuRef}>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-4xl">☰</button>
            {isMenuOpen && (
              <div className={`absolute top-full left-0 mt-2 border rounded shadow-xl w-56 z-50 ${theme === 'dark' ? 'bg-[#0a0a0a] text-white border-[#2A2A2A]' : 'bg-white text-gray-900 border-[#CCCCCC]'}`}>
                <Link href="/product/1" className={`block px-4 py-3 border-b ${theme === 'dark' ? 'hover:bg-[#2A2A2A] border-[#2A2A2A]' : 'hover:bg-[#EEEEEE] border-[#CCCCCC]'}`}>{t.glasses}</Link>
                <Link href="/glasses" className={`block px-4 py-3 border-b ${theme === 'dark' ? 'hover:bg-[#2A2A2A] border-[#2A2A2A]' : 'hover:bg-[#EEEEEE] border-[#CCCCCC]'}`}>
                    {lang === 'ar' ? 'النظارات' : lang === 'fr' ? 'Lunettes' : 'Glasses'} 🕶️
                </Link>
                <button onClick={toggleTheme} className={`w-full text-left px-4 py-3 flex items-center gap-2 ${theme === 'dark' ? 'hover:bg-[#2A2A2A]' : 'hover:bg-[#EEEEEE]'}`}>
                  {theme === 'dark' ? '☀️' : '🌙'} <span>{theme === 'dark' ? t.lightMode : t.darkMode}</span>
                </button>
              </div>
            )}
          </div>
          <Link href="/" className="block h-24 w-52 overflow-hidden flex items-center justify-center">
            <img src={logoSrc} alt="Brothers Shop Logo" style={{ width: '100%', height: '100%', transform: 'scale(1.2)', transformOrigin: 'center', objectFit: 'contain' }} />
          </Link>
        </div>

        <div className="flex-1 max-w-md mx-6 relative" ref={searchRef}>
          <div className={`flex items-center border rounded px-4 ${theme === 'dark' ? 'bg-[#141414] border-[#2A2A2A]' : 'bg-white border-[#CCCCCC]'}`}>
            <input
              type="text"
              placeholder={t.search}
              className="w-full bg-transparent py-2 text-sm outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && suggestions.length > 0 && (window.location.href = `/product/${suggestions[0].id}`)}
            />
            <button className="flex items-center justify-center p-1" onClick={() => suggestions.length > 0 && (window.location.href = `/product/${suggestions[0].id}`)}>
              <img src={searchIconSrc} alt="Search" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
            </button>
          </div>
          {suggestions.length > 0 && (
            <div className={`absolute top-full left-0 w-full border rounded mt-1 shadow-xl z-50 ${theme === 'dark' ? 'bg-[#0a0a0a] border-[#2A2A2A]' : 'bg-white border-[#CCCCCC]'}`}>
              {suggestions.map(p => (
                <Link key={p.id} href={`/product/${p.id}`} className={`flex items-center gap-4 p-2 ${theme === 'dark' ? 'hover:bg-[#2A2A2A]' : 'hover:bg-[#EEEEEE]'}`}>
                  <img src={p.image} alt={p.name} className="w-12 h-12 object-cover" />
                  <div>
                    <p className="font-semibold">{p.name}</p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-crimson font-bold">{p.price} MAD</span>
                      <span className={`text-xs font-normal line-through decoration-red-600/75 ${theme === 'dark' ? 'text-red-400/90' : 'text-red-600/85'}`}>{p.oldPrice} MAD</span>
                      <span className="bg-crimson text-white px-1 rounded">-70%</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2" onClick={toggleCart}>
            <img src={panierIconSrc} alt="Cart" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
            {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-crimson text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">{cartItems.length}</span>
            )}
          </button>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
    <CartDrawer isOpen={isCartOpen} onClose={closeCart} />
    </>
  );
};

export default Header;
