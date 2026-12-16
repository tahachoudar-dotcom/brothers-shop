import React from 'react';
import { useLang } from '../context/LanguageContext';

const AnnouncementBar = () => {
  const { lang } = useLang();

  const texts = lang === 'ar'
    ? "توصيل مجاني 100% | توصيل سريع خلال 24-48 ساعة | الدفع نقداً عند الاستلام بكل أمان"
    : lang === 'fr'
    ? "Livraison 100% Gratuite | Livraison Express 24h–48h | Paiement à la livraison — Zéro Risque"
    : "100% Free Delivery | Fast 24h–48h Doorstep Delivery | Pay Cash on Delivery — Zero Risk";

  return (
    <div className="bg-emerald-600 text-white text-xs py-2 text-center font-medium">
      {texts}
    </div>
  );
};

export default AnnouncementBar;
