import React from 'react';
import { useCart } from '../context/CartContext';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const CartDrawer = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const { t, lang } = useLang();
  const { theme } = useTheme();

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);const originalSubtotal = cartItems.reduce((acc, item: any) => {
  const unitOriginal = item.compareAtPrice || item.originalPrice || Math.round(item.price / 0.55);
  return acc + (unitOriginal * item.quantity);
}, 0);

  return (
    <div className="fixed inset-0 z-[999]">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full sm:w-[400px] p-6 shadow-xl overflow-y-auto ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-white text-gray-900'}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">{t.cart || 'Cart'} ({cartItems.length})</h2>
          <button onClick={onClose} className="text-2xl">×</button>
        </div>

        {/* Items List */}
        <div className="space-y-6">
           {cartItems.map((item: any, index: number) => (
             <div key={index} className="flex gap-4 items-center">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <p className="font-semibold text-lg">{item.name}</p>
                  <p className="text-sm opacity-70">{item.color}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button onClick={() => updateQuantity(index, item.quantity - 1)} className="w-8 h-8 border rounded-lg flex items-center justify-center">-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(index, item.quantity + 1)} className="w-8 h-8 border rounded-lg flex items-center justify-center">+</button>
                  </div><span className="text-xs line-through text-red-500">
  {(item.compareAtPrice || item.originalPrice || Math.round(item.price / 0.55)) * item.quantity} MAD
</span>
                </div>
                <div className="text-right">
                    <p className="font-bold">{item.price * item.quantity} MAD</p>
                    <button
                      onClick={() => removeFromCart(index)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md border mt-1 transition-colors ${
                        theme === 'dark'
                          ? 'border-zinc-700/70 text-zinc-400 hover:text-red-400 hover:border-red-900/50'
                          : 'border-zinc-300 text-zinc-500 hover:text-red-500 hover:border-red-300'
                      }`}
                    >
                      {t.remove || (lang === 'ar' ? 'إزالة' : lang === 'fr' ? 'Supprimer' : 'Remove')}
                    </button>
                </div>
             </div>
           ))}
           {cartItems.length === 0 && (
               <div className="text-center py-10">
                   <p className="mb-4">{lang === 'ar' ? 'سلتك فارغة' : lang === 'fr' ? 'Votre panier est vide' : 'Your cart is empty'}</p>
                   <button onClick={onClose} className="bg-crimson text-white px-6 py-2 rounded-lg">{lang === 'ar' ? 'تسوق الآن' : lang === 'fr' ? 'Continuer mes achats' : 'Continue Shopping'}</button>
               </div>
           )}
        </div>

        <div className="flex items-center justify-between text-xl font-bold">
  <p>{lang === 'ar' ? 'المجموع' : lang === 'fr' ? 'Total' : 'Total'}</p>
  <div className="flex items-center gap-2">
    <span className="text-sm font-medium line-through text-red-500">
      {originalSubtotal} MAD
    </span>
    <p>{subtotal} MAD</p>
  </div>
</div>
                <p className="text-sm text-center">{lang === 'ar' ? 'توصيل سريع خلال 24 ساعة في المغرب' : lang === 'fr' ? 'Livraison express 24h au Maroc' : 'Fast 24h delivery in Morocco'}</p>
                <div className="flex justify-between text-xl font-bold">
                    <p>{lang === 'ar' ? 'المجموع' : lang === 'fr' ? 'Total' : 'Total'}</p>
                    <p>{subtotal} MAD</p>
                </div>
                <button
                className="w-full bg-[#9B111E] text-white py-4 mt-2 font-bold text-lg rounded-lg hover:bg-red-800 transition"
                onClick={() => window.location.href = '/checkout'}
                >
                {lang === 'ar' ? 'إتمام الطلب' : lang === 'fr' ? 'Passer la commande' : 'Checkout'}
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
