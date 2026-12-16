import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useLang } from '../../context/LanguageContext';

const colorOptions = [
  {
    name: 'Argent',
    thumb: '/images/glasses/glasses1.avif',
    images: ['/images/glasses/glasses9.avif', '/images/glasses/glasses1.avif', '/images/glasses/glasses3.avif', '/images/glasses/glasses4.avif']
  },
  {
    name: 'Gold',
    thumb: '/images/glasses/glasses2.avif',
    images: ['/images/glasses/glasses2.avif', '/images/glasses/glasses5.avif', '/images/glasses/glasses6.avif', '/images/glasses/glasses7.avif', '/images/glasses/glasses8.avif']
  },
];

import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';

const ProductDetailPage = () => {
  const { t, lang } = useLang();
  const { theme } = useTheme();
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);
  const [activeImage, setActiveImage] = useState(selectedColor.images[0]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleColorChange = (color: typeof colorOptions[0]) => {
    setSelectedColor(color);
    setActiveImage(color.images[0]);
  };

  const colorDisplayName = selectedColor.name === 'Argent' ? t.argent : t.gold;

  const [quantity, setQuantity] = useState(1);
  const price = 89;
  const oldPrice = 163;
  const discountPercent = Math.round(((oldPrice - price) / oldPrice) * 100);
  const totalPrice = price * quantity;

  const panierIconSrc = theme === 'dark' ? '/images/panierlogo/panierblack.jpeg' : '/images/panierlogo/panierwhite.jpeg';

  const handleAddToCart = () => {
    addToCart({ name: 'Lunettes transparentes minimalistes', price: 89, image: activeImage }, selectedColor.name, quantity);
  };
  const badges = lang === 'ar'
    ? [
        { icon: 'truck', text: 'توصيل سريع خلال 24 ساعة — لجميع مدن المغرب' },
        { icon: 'cash', text: 'الدفع نقداً عند الاستلام — بكل أمان' },
        { icon: 'shield', text: 'جودة مراقبة بعناية وحماية UV400' }
      ]
    : lang === 'fr'
    ? [
        { icon: 'truck', text: 'Livraison Express 24h — Partout au Maroc' },
        { icon: 'cash', text: 'Paiement à la livraison — 100% Sécurisé' },
        { icon: 'shield', text: 'Qualité contrôlée & Protection UV400' }
      ]
    : [
        { icon: 'truck', text: '24h Express Delivery — All Morocco' },
        { icon: 'cash', text: 'Pay Cash on Delivery — Zero Risk' },
        { icon: 'shield', text: 'Hand-Inspected Quality & UV400 Protection' }
      ];

  const BadgeIcon = ({ type }: { type: string }) => {
    const iconClass = "w-5 h-5 text-emerald-400";
    if (type === 'truck') return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>;
    if (type === 'cash') return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
    return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
  };

  return (
    <div className={theme === 'dark' ? 'bg-[#0a0a0a] min-h-screen text-white' : 'bg-white min-h-screen text-gray-900'}>
      <Header />
      <div className="container mx-auto grid md:grid-cols-2 gap-8 py-6 p-4">

        {/* Images Gallery */}
        <div className="space-y-2">
          <div
            className={`w-full h-[400px] relative overflow-hidden border cursor-zoom-in flex items-center justify-center ${theme === 'dark' ? 'border-[#2A2A2A] bg-charcoal' : 'border-[#CCCCCC] bg-white'}`}
            onClick={() => setLightboxIndex(selectedColor.images.indexOf(activeImage))}
          >
            <img
              src={activeImage}
              alt="Product"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div className="flex gap-2">
            {selectedColor.images.map((img, index) => (
              <button key={index} onClick={() => setActiveImage(img)} className={`border ${activeImage === img ? 'border-crimson' : theme === 'dark' ? 'border-[#2A2A2A]' : 'border-[#CCCCCC]'} p-1`}>
                <img src={img} alt={`Thumbnail ${index + 1}`} className="w-16 h-16 object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          {/* Header Section */}
          <h1 className="text-2xl md:text-3xl font-bold leading-snug tracking-tight w-full">Lunettes transparentes minimalistes</h1>

          {/* Price Section */}
          <div className="flex items-center gap-3 flex-nowrap">
            <p className="text-3xl font-extrabold text-red-500">{totalPrice} MAD</p>
            <p className={`text-sm font-normal line-through decoration-red-600/75 ${theme === 'dark' ? 'text-red-400/90' : 'text-red-600/85'}`}>{oldPrice} MAD</p>
            <span className="bg-red-500 text-white px-2 py-0.5 font-bold text-sm rounded">-{discountPercent}%</span>
          </div>

          {/* Trust Badges */}
          <div className={`p-3 rounded-lg border border-emerald-500/20 space-y-2 ${theme === 'dark' ? 'bg-emerald-950/25' : 'bg-emerald-50/70'}`}>
            {badges.map((b, i) => (
              <div key={i} className="flex items-center gap-2">
                <BadgeIcon type={b.icon} />
                <span className={`text-xs sm:text-sm font-medium ${theme === 'dark' ? 'text-zinc-200' : 'text-zinc-800'}`}>{b.text}</span>
              </div>
            ))}
          </div>

          {/* Color Selection */}
          <div className="pt-2">
            <span className="block mb-3 font-semibold text-lg">{t.color}: <span className="font-bold">{colorDisplayName}</span></span>
            <div className="flex gap-4">
              {colorOptions.map((color) => (
                <button
                  key={color.name}
                  onClick={() => handleColorChange(color)}
                  className={`border-2 p-2 flex flex-col items-center gap-2 rounded ${selectedColor.name === color.name ? 'border-crimson' : theme === 'dark' ? 'border-[#2A2A2A]' : 'border-[#CCCCCC]'}`}
                >
                  <img src={color.thumb} alt={color.name} className="w-20 h-20 object-cover rounded" />
                  <span className="font-semibold text-base">{color.name === 'Argent' ? t.argent : t.gold}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="pt-2">
            <span className="block mb-2 font-semibold text-lg">{lang === 'ar' ? 'الكمية' : 'Quantity'}</span>
            <div className="flex items-center gap-4">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className={`w-12 h-12 flex items-center justify-center text-2xl font-bold border rounded-lg ${theme === 'dark' ? 'border-[#2A2A2A] bg-charcoal' : 'border-[#CCCCCC] bg-white'}`}>-</button>
              <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className={`w-12 h-12 flex items-center justify-center text-2xl font-bold border rounded-lg ${theme === 'dark' ? 'border-[#2A2A2A] bg-charcoal' : 'border-[#CCCCCC] bg-white'}`}>+</button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-2">
            <button onClick={handleAddToCart} className={`py-4 text-lg font-bold rounded-lg border flex items-center justify-center gap-2 ${theme === 'dark' ? 'bg-charcoal text-white border-white' : 'bg-white text-black border-black'}`}>
              <img src={panierIconSrc} alt="Cart" className="w-6 h-6 object-contain" />
              {t.addToCart}
            </button>
            <button className="bg-crimson text-white py-4 text-lg font-bold rounded-lg" onClick={() => window.location.href = `/checkout?qty=${quantity}`}>
              {lang === 'ar' ? 'اطلب الآن' : lang === 'fr' ? 'Commander maintenant' : 'Buy Now'}
            </button>
          </div>

          {/* Specifications */}
          <div className={`border-t pt-4 ${theme === 'dark' ? 'border-[#2A2A2A]' : 'border-[#CCCCCC]'}`}>
            <h2 className="text-xl font-bold mb-2">{t.specifications}</h2>
            <div className={`space-y-1 grid grid-cols-2 gap-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              <p><strong>{lang === 'ar' ? 'الوزن' : 'Weight'}:</strong> 27.3g</p>
              <p><strong>{lang === 'ar' ? 'الارتفاع' : 'Height'}:</strong> 4.7cm</p>
              <p><strong>{lang === 'ar' ? 'عرض العدسة' : 'Lens Width'}:</strong> 5.2cm</p>
              <p><strong>{lang === 'ar' ? 'الجسر' : 'Bridge'}:</strong> 2.0cm</p>
              <p><strong>{lang === 'ar' ? 'عرض الإطار' : 'Frame Width'}:</strong> 14.2cm</p>
              <p><strong>{lang === 'ar' ? 'طول الذراع' : 'Temple Length'}:</strong> 14.2cm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightboxIndex(null)}>
          <button className="absolute top-4 right-4 text-white text-4xl" onClick={() => setLightboxIndex(null)}>×</button>
          <img src={selectedColor.images[lightboxIndex]} className="max-h-[80vh] max-w-[80vw] object-contain" alt="Zoomed Product" />
        </div>
      )}
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
