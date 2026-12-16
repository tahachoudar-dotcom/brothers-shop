import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import Footer from '../components/Footer';

const CheckoutPage = () => {
  const { cartItems, setCartItems } = useCart(); // Assuming setCartItems exists or add it to CartContext
  const { t, lang } = useLang();
  const { theme } = useTheme();

  const [formData, setFormData] = useState({ fullName: '', phone: '', city: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const oldTotal = cartItems.reduce((acc, item) => acc + (163 * item.quantity), 0);

  const strings = {
    title: lang === 'ar' ? 'إتمام الطلب' : lang === 'fr' ? 'Passer la commande' : 'Checkout',
    name: lang === 'ar' ? 'الاسم الكامل' : lang === 'fr' ? 'Nom complet' : 'Full Name',
    phone: lang === 'ar' ? 'رقم الهاتف' : lang === 'fr' ? 'Numéro de téléphone' : 'Phone Number',
    city: lang === 'ar' ? 'المدينة' : lang === 'fr' ? 'Ville' : 'City',
    cityPlaceholder: lang === 'ar' ? 'اكتب مدينتك أو منطقتك' : lang === 'fr' ? 'Entrez votre ville' : 'Enter your city',
    address: lang === 'ar' ? 'العنوان بالتفصيل' : lang === 'fr' ? 'Adresse détaillée' : 'Detailed Address',
    payment: lang === 'ar' ? 'الدفع نقداً عند الاستلام' : lang === 'fr' ? 'Paiement à la livraison' : 'Cash on Delivery',
    paymentDesc: lang === 'ar' ? 'ادفع نقداً فقط عند استلام طلبك.' : lang === 'fr' ? 'Réglez en espèces uniquement à la réception.' : 'Pay in cash only when your order arrives.',
    summary: lang === 'ar' ? 'ملخص الطلب' : lang === 'fr' ? 'Résumé de la commande' : 'Order Summary',
    confirm: loading ? (lang === 'ar' ? 'جاري التأكيد...' : lang === 'fr' ? 'Confirmation...' : 'Confirming...') : (lang === 'ar' ? 'تأكيد الطلب' : lang === 'fr' ? 'Confirmer la commande' : 'Confirm Order'),
    successTitle: lang === 'ar' ? 'تم استلام طلبك بنجاح!' : lang === 'fr' ? 'Votre commande a été reçue avec succès !' : 'Your order has been received successfully!',
    successDesc: lang === 'ar' ? 'شكراً لثقتكم. التوصيل مجاني خلال 24 إلى 48 ساعة. الدفع نقداً عند الاستلام.' : lang === 'fr' ? 'Merci de votre confiance. Livraison gratuite sous 24h à 48h. Paiement à la livraison.' : 'Thank you for your trust. Free delivery within 24h-48h. Cash on Delivery.',
    backToStore: lang === 'ar' ? 'العودة للمتجر' : lang === 'fr' ? 'Retour à la boutique' : 'Back to Store',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const orderData = {
      ...formData,
      product: cartItems.map(i => i.name).join(', '),
      color: cartItems.map(i => i.color).join(', '),
      quantity: cartItems.reduce((acc, i) => acc + i.quantity, 0),
      total: subtotal
    };

    try {
      await fetch('https://script.google.com/macros/s/AKfycbyvHXNgLERfiFFsoSs_63nWVsDjSMzTG5Y6I8PAWkgPybBe3HHwdenEVgaifiLzGsy2/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      localStorage.removeItem('brothers_shop_cart');
      setCartItems([]);
      setSuccess(true);
    } catch (error) {
      console.error(error);
      alert('Error placing order');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-white text-gray-900'}`}>
        <div className={`p-8 rounded-xl border max-w-lg text-center ${theme === 'dark' ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}`}>
            <h2 className="text-2xl font-bold mb-4 text-emerald-500">{strings.successTitle}</h2>
            <p className="mb-8">{strings.successDesc}</p>
            <button onClick={() => window.location.href = '/'} className="w-full bg-[#9B111E] text-white py-4 rounded-lg font-bold">{strings.backToStore}</button>
        </div>
    </div>
  );

  return (
    <div className={`min-h-screen p-4 md:p-8 ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-white text-gray-900'}`}>
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold mb-8">{strings.title}</h1>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <input type="text" placeholder={strings.name} required onChange={e => setFormData({...formData, fullName: e.target.value})} className={`w-full p-4 rounded-lg border bg-transparent ${theme === 'dark' ? 'border-zinc-700' : 'border-zinc-300'}`} />
            <input type="tel" placeholder={strings.phone} required onChange={e => setFormData({...formData, phone: e.target.value})} className={`w-full p-4 rounded-lg border bg-transparent ${theme === 'dark' ? 'border-zinc-700' : 'border-zinc-300'}`} />
            <input type="text" placeholder={strings.cityPlaceholder} required onChange={e => setFormData({...formData, city: e.target.value})} className={`w-full p-4 rounded-lg border bg-transparent ${theme === 'dark' ? 'border-zinc-700' : 'border-zinc-300'}`} />
            <textarea placeholder={strings.address} required onChange={e => setFormData({...formData, address: e.target.value})} className={`w-full p-4 rounded-lg border bg-transparent h-24 ${theme === 'dark' ? 'border-zinc-700' : 'border-zinc-300'}`} />

            {/* Payment Method */}
            <div className={`p-4 rounded-xl border-2 ${theme === 'dark' ? 'border-emerald-500/40 bg-emerald-950/20' : 'border-emerald-500/40 bg-emerald-50/70'}`}>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="radio" name="payment" defaultChecked className="mt-1 accent-emerald-600" />
                <div>
                  <p className="font-bold">{strings.payment}</p>
                  <p className="text-sm opacity-80">{strings.paymentDesc}</p>
                </div>
              </label>
            </div>
          </form>

          {/* Summary */}
          <div className={`p-6 rounded-xl border ${theme === 'dark' ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'}`}>
            <h2 className="text-xl font-bold mb-6">{strings.summary}</h2>
            <div className="space-y-4 mb-6">
                {cartItems.map((item, i) => (
                    <div key={i} className="flex gap-4">
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                        <div>
                            <p className="font-semibold">{item.name}</p>
                            <div className="flex items-center gap-2">
                                <p className="font-bold">{item.price * item.quantity} MAD</p>
                                <p className={`text-xs font-normal line-through decoration-red-600/75 ${theme === 'dark' ? 'text-red-400/90' : 'text-red-600/85'}`}>{163 * item.quantity} MAD</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between font-bold text-lg">
                    <span>{lang === 'ar' ? 'المجموع' : lang === 'fr' ? 'Total' : 'Total'}</span>
                    <div className="flex items-center gap-2">
                        <span>{subtotal} MAD</span>
                        <span className={`text-xs font-normal line-through decoration-red-600/75 ${theme === 'dark' ? 'text-red-400/90' : 'text-red-600/85'}`}>{oldTotal} MAD</span>
                    </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#9B111E] text-white py-4 rounded-lg font-bold text-lg mt-4 hover:bg-red-800 transition disabled:opacity-50"
                  onClick={handleSubmit}
                >
                    {strings.confirm}
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
