import React from 'react';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

// الثوابت
const INSTAGRAM_URL = "https://www.instagram.com/brothers_shop777.ma/";
const TIKTOK_URL = "https://www.tiktok.com/@brothers_shop777.ma";
const WHATSAPP_URL = "https://wa.me/212720570454";
const PHONE_URL = "tel:+212720570454";
const PHONE_DISPLAY = "+212 720-570454";

const Footer = () => {
  const { lang } = useLang();
  const { theme } = useTheme();

  const labels = {
    call: lang === 'ar' ? 'اتصال مباشر' : lang === 'fr' ? 'Appel direct' : 'Call Us',
    whatsapp: lang === 'ar' ? 'واتساب' : lang === 'fr' ? 'WhatsApp' : 'WhatsApp',
    tiktok: lang === 'ar' ? 'تيك توك' : lang === 'fr' ? 'TikTok' : 'TikTok',
    follow: lang === 'ar' ? 'تابعونا' : lang === 'fr' ? 'Suivez-nous' : 'Follow Us',
    contact: lang === 'ar' ? 'تواصل معنا' : lang === 'fr' ? 'Contactez-nous' : 'Contact Us'
  };

  const iconClasses = "w-6 h-6";

  return (
    <footer className={`py-12 border-t ${theme === 'dark' ? 'bg-[#0a0a0a] border-[#2A2A2A] text-zinc-300' : 'bg-gray-50 border-[#CCCCCC] text-zinc-600'}`}>
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Contact Us */}
        <div className="space-y-4">
          <h3 className={`font-bold text-lg mb-4 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{labels.contact}</h3>
          <a href={PHONE_URL} className="flex items-center gap-3 hover:text-emerald-500 transition" dir="ltr">
            <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a href={WHATSAPP_URL} className="flex items-center gap-3 hover:text-emerald-500 transition" dir="ltr">
            <svg className={iconClasses} fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.148-.67-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.005 0C5.37 0 .002 5.368.002 12.006c0 2.092.548 4.135 1.59 5.928L0 24l6.397-1.673a11.815 11.815 0 005.608 1.428h.005c6.635 0 12.003-5.368 12.003-12.006 0-3.212-1.25-6.234-3.522-8.506z"/></svg>
            <span>{labels.whatsapp}</span>
          </a>
        </div>

        {/* Socials */}
        <div className="space-y-4">
          <h3 className={`font-bold text-lg mb-4 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{labels.follow}</h3>
          <a href={INSTAGRAM_URL} className="flex items-center gap-3 hover:text-pink-600 transition" target="_blank" rel="noopener noreferrer">
             <svg className={iconClasses} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.168.053 1.802.25 2.224.415.56.218.96.478 1.38.899.421.42.68.82.899 1.38.165.422.362 1.056.415 2.224.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.053 1.168-.25 1.802-.415 2.224-.218.56-.478.96-.899 1.38-.42.421-.82.68-1.38.899-.422.165-1.056.362-2.224.415-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.168-.053-1.802-.25-2.224-.415-.56-.218-.96-.478-1.38-.899-.421-.42-.68-.82-.899-1.38-.165-.422-.362-1.056-.415-2.224-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.053-1.168.25-1.802.415-2.224.218-.56.478-.96.899-1.38.42-.421.82-.68 1.38-.899.422-.165 1.056-.362 2.224-.415 1.266-.058 1.646-.07 4.85-.07zm0 1.577c-3.142 0-3.513.012-4.757.069-1.144.053-1.764.243-2.18.406-.548.213-.93.467-1.343.88-.413.413-.667.795-.88 1.343-.163.416-.353 1.036-.406 2.18-.057 1.244-.069 1.615-.069 4.757s.012 3.513.069 4.757c.053 1.144.243 1.764.406 2.18.213.548.467.93.88 1.343.413.413.795.667 1.343.88.416.163 1.036.353 2.18.406 1.244.057 1.615.069 4.757.069s3.513-.012 4.757-.069c1.144-.053 1.764-.243 2.18-.406.548-.213.93-.467 1.343-.88.413-.413.667-.795.88-1.343.163-.416.353-1.036.406-2.18.057-1.244.069-1.615.069-4.757s-.012-3.513-.069-4.757c-.053-1.144-.243-1.764-.406-2.18-.213-.548-.467-.93-.88-1.343-.413-.413-.795-.667-1.343-.88-.416-.163-1.036-.353-2.18-.406-1.244-.057-1.615-.069-4.757-.069zm0 3.738c-3.11 0-5.632 2.522-5.632 5.632s2.522 5.632 5.632 5.632 5.632-2.522 5.632-5.632-2.522-5.632-5.632-5.632zm0 9.687c-2.238 0-4.055-1.817-4.055-4.055s1.817-4.055 4.055-4.055 4.055 1.817 4.055 4.055-1.817 4.055-4.055 4.055zm6.54-11.547c0 .727-.59 1.317-1.317 1.317s-1.317-.59-1.317-1.317.59-1.317 1.317-1.317 1.317.59 1.317 1.317z"/></svg>
             <span>@brothers_shop777.ma</span>
          </a>
          <a href={TIKTOK_URL} className="flex items-center gap-3 hover:text-black dark:hover:text-white transition" target="_blank" rel="noopener noreferrer">
            <svg className={iconClasses} fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.77 0 2.89 2.89 0 0 1 2.89-2.89h.68V9.33h-.68a6.34 6.34 0 1 0 6.34 6.34V8.41a8.38 8.38 0 0 0 3.89 1.05Z"/></svg>
             <span>@brothers_shop777.ma</span>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
