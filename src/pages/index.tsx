import React from 'react';
import Link from 'next/link';
import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLang } from '../context/LanguageContext';

import { useTheme } from '../context/ThemeContext';
// ...
const HomePage = () => {
  const { lang } = useLang();
  const { theme } = useTheme();

  const trustBadges = lang === 'ar'
    ? [
        { icon: 'truck', text: 'توصيل مجاني 100% لجميع مدن المغرب' },
        { icon: 'clock', text: 'توصيل سريع خلال 24 إلى 48 ساعة' },
        { icon: 'cash', text: 'الدفع نقداً عند الاستلام بكل أمان' }
      ]
    : lang === 'fr'
    ? [
        { icon: 'truck', text: 'Livraison 100% Gratuite partout au Maroc' },
        { icon: 'clock', text: 'Livraison Express en 24h à 48h' },
        { icon: 'cash', text: 'Paiement à la livraison — Zéro Risque' }
      ]
    : [
        { icon: 'truck', text: '100% Free Delivery Across All Morocco' },
        { icon: 'clock', text: 'Fast 24h–48h Doorstep Delivery' },
        { icon: 'cash', text: 'Pay Cash on Delivery — Zero Risk' }
      ];

  const BadgeIcon = ({ type }: { type: string }) => {
    const iconClass = "w-5 h-5 text-emerald-500";
    if (type === 'truck') return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>;
    if (type === 'clock') return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
    return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
  };

  return (
    <div className={theme === 'dark' ? 'bg-[#0a0a0a] min-h-screen text-white' : 'bg-white min-h-screen text-gray-900'}>
      <AnnouncementBar />
      <Header />

      <main className="container mx-auto p-4">
        {/* Hero Banner */}
        <section className="relative h-[70vh] rounded-2xl overflow-hidden cursor-pointer group">
          <Link href="/product/1" className="block w-full h-full">
            <img src="/images/glasses/glasses11.jpeg" alt="Hero Product" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </Link>
        </section>

        {/* Trust Badges */}
        <section className={`grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 p-4 rounded-xl border border-emerald-500/20 ${theme === 'dark' ? 'bg-emerald-950/20' : 'bg-emerald-50/70'}`}>
          {trustBadges.map((badge, index) => (
             <div key={index} className="flex items-center justify-center gap-3">
               <BadgeIcon type={badge.icon} />
               <span className={`text-xs md:text-sm font-medium ${theme === 'dark' ? 'text-zinc-200' : 'text-zinc-800'}`}>
                 {badge.text}
               </span>
             </div>
          ))}
        </section>

        {/* Quality Pillars */}
        <section className={`py-12 border-b ${theme === 'dark' ? 'border-[#2A2A2A]' : 'border-zinc-200'}`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
             {[
               { title: {ar: 'حماية UV400 كاملة', fr: 'Protection UV400 totale', en: 'Full UV400 Protection'}, desc: {ar: 'عدسات عالية الجودة', fr: 'Verres de haute qualité', en: 'High quality lenses'} },
               { title: {ar: 'خفيفة ومريحة', fr: 'Léger et confortable', en: 'Lightweight & Comfortable'}, desc: {ar: 'مثالية للاستخدام اليومي', fr: 'Idéal pour le quotidien', en: 'Perfect for daily wear'} },
               { title: {ar: 'فحص جودة يدوي', fr: 'Contrôle qualité manuel', en: 'Hand-inspected quality'}, desc: {ar: 'مراقب قبل الإرسال', fr: 'Vérifié avant envoi', en: 'Checked before shipping'} },
               { title: {ar: 'توصيل مجاني وسريع', fr: 'Livraison gratuite et rapide', en: 'Free & Fast delivery'}, desc: {ar: 'خلال 24 إلى 48 ساعة', fr: 'Sous 24h à 48h', en: 'Within 24h-48h'} },
             ].map((pillar, i) => (
                <div key={i} className="space-y-2">
                  <h4 className="font-bold text-lg">{pillar.title[lang as 'ar' | 'fr' | 'en']}</h4>
                  <p className="text-sm opacity-70">{pillar.desc[lang as 'ar' | 'fr' | 'en']}</p>
                </div>
             ))}
          </div>
        </section>

        {/* Eyewear Spotlight */}
        <section className={`py-10 border-t ${theme === 'dark' ? 'border-[#2A2A2A]' : 'border-[#CCCCCC]'}`}>
          <h2 className="text-2xl font-Cinzel mb-6">Lunettes transparentes minimalistes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Link href="/product/1" className={`${theme === 'dark' ? 'bg-[#141414] border-[#2A2A2A]' : 'bg-white border-[#CCCCCC]'} border hover:border-crimson block p-4`}>
              <div className="relative">
                <img src="/images/glasses/glasses9.avif" alt="Lunettes transparentes minimalistes" className="w-full h-40 object-cover mb-4" />
                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 font-bold rounded">-45%</span>
              </div>
              <h3 className="font-Tajawal mb-2">Lunettes transparentes minimalistes</h3>
              <div className="flex items-center gap-2">
                <p className="text-crimson font-bold">89 MAD</p>
                <p className={`text-xs font-normal line-through decoration-red-600/75 ${theme === 'dark' ? 'text-red-400/90' : 'text-red-600/85'}`}>163 MAD</p>
              </div>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
