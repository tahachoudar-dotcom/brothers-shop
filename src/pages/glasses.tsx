import React from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const GlassesPage = () => {
  const { lang } = useLang();
  const { theme } = useTheme();

  const products = [
    { id: 1, name: 'Lunettes transparentes minimalistes', price: 89, oldPrice: 163, image: '/images/glasses/glasses9.avif', discount: '-45%' },
  ];

  const title = lang === 'ar' ? 'النظارات' : lang === 'fr' ? 'Lunettes' : 'Glasses';

  return (
    <div className={theme === 'dark' ? 'bg-[#0a0a0a] min-h-screen text-white' : 'bg-white min-h-screen text-gray-900'}>
      <Header />
      <main className="container mx-auto p-4 py-12">
        <h1 className="text-4xl font-bold mb-8">{title}</h1>
        <p className="mb-8 opacity-70">{products.length} {lang === 'ar' ? 'موديلات متوفرة' : lang === 'fr' ? 'modèles disponibles' : 'models available'}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map(p => (
            <Link key={p.id} href={`/product/${p.id}`} className={`${theme === 'dark' ? 'bg-[#141414] border-[#2A2A2A]' : 'bg-white border-[#CCCCCC]'} border hover:border-crimson block p-4 rounded-lg`}>
              <div className="relative">
                <img src={p.image} alt={p.name} className="w-full h-40 object-cover mb-4 rounded-lg" />
                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 font-bold rounded">{p.discount}</span>
              </div>
              <h3 className="font-Tajawal mb-2">{p.name}</h3>
              <div className="flex items-center gap-2">
                <p className="text-crimson font-bold">{p.price} MAD</p>
                <p className={`text-xs font-normal line-through decoration-red-600/75 ${theme === 'dark' ? 'text-red-400/90' : 'text-red-600/85'}`}>{p.oldPrice} MAD</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GlassesPage;
