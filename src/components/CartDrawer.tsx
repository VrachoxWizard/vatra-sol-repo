import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../types';
import { translations } from '../i18n/translations';

export const CartDrawer: React.FC = () => {
  const {
    language,
    t,
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useApp();
  const [orderCompleted, setOrderCompleted] = useState(false);

  const tr = translations[language].cart;

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  useEffect(() => {
    if (!isCartOpen) {
      setOrderCompleted(false);
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    clearCart();
    setOrderCompleted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={tr.title}
      onClick={closeCart}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#191919] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e51923]/15 text-[#ff242e]">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-white">{tr.title}</h2>
              <p className="text-xs text-[#9b9b9b]">
                {cartCount}{' '}
                {language === 'hr'
                  ? cartCount === 1
                    ? 'jelo'
                    : 'jela'
                  : cartCount === 1
                  ? 'item'
                  : 'items'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label={translations[language].common.close}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#bdbdbd] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderCompleted ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mb-2 font-serif text-2xl font-bold text-white">
                {tr.orderConfirmedTitle}
              </h3>
              <p className="mb-6 max-w-xs text-sm leading-relaxed text-[#a3a3a3]">
                {tr.orderConfirmedBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderCompleted(false);
                  closeCart();
                }}
                className="btn-crimson rounded-full px-7 py-3 text-sm font-semibold text-white"
              >
                {tr.orderAnother}
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#7a7a7a]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mb-2 font-serif text-xl font-semibold text-white">
                {tr.emptyTitle}
              </h3>
              <p className="mb-6 max-w-xs text-sm text-[#9b9b9b]">
                {tr.emptySubtitle}
              </p>
              <Link
                to={ROUTES.MENU}
                onClick={closeCart}
                className="btn-crimson rounded-full px-6 py-2.5 text-sm font-semibold text-white"
              >
                {tr.browseMenu}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const unitPrice =
                  item.portion === 'large' && item.dish.largePrice
                    ? item.dish.largePrice
                    : item.dish.price;

                return (
                  <div
                    key={`${item.dish.id}-${item.portion}`}
                    className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#222222] p-3.5"
                  >
                    <img
                      src={item.dish.image}
                      alt={t(item.dish.name)}
                      className="h-16 w-16 shrink-0 rounded-full border border-white/10 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="truncate font-serif text-base font-semibold text-white">
                          {t(item.dish.name)}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.dish.id, item.portion)}
                          aria-label={tr.remove}
                          className="text-[#7e7e7e] transition-colors hover:text-[#ff242e]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#9b9b9b]">
                        {item.portion === 'large' ? tr.portionLarge : tr.portionStandard}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-sm font-bold text-[#ff242e]">
                          €{(unitPrice * item.quantity).toFixed(2)}
                        </span>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#171717] px-2 py-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.dish.id, item.quantity - 1, item.portion)
                            }
                            aria-label={language === 'hr' ? 'Smanji količinu' : 'Decrease quantity'}
                            className="flex h-5 w-5 items-center justify-center rounded-full text-[#bdbdbd] hover:bg-white/10 hover:text-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-4 text-center text-xs font-semibold text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.dish.id, item.quantity + 1, item.portion)
                            }
                            aria-label={language === 'hr' ? 'Povećaj količinu' : 'Increase quantity'}
                            className="flex h-5 w-5 items-center justify-center rounded-full text-[#bdbdbd] hover:bg-white/10 hover:text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && !orderCompleted && (
          <div className="border-t border-white/10 bg-[#151515] px-6 py-5">
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="text-[#a3a3a3]">{tr.subtotal}</span>
              <span className="text-lg font-bold text-white">
                €{cartSubtotal.toFixed(2)}
              </span>
            </div>
            <p className="mb-4 text-xs text-[#7c7c7c]">{tr.serviceNote}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearCart}
                className="rounded-full border border-white/15 bg-transparent px-4 py-3 text-xs font-semibold text-[#bdbdbd] transition-colors hover:border-white/30 hover:text-white"
              >
                {tr.clear}
              </button>
              <button
                type="button"
                onClick={handleCheckout}
                className="btn-crimson flex-1 rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                {tr.checkout}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
