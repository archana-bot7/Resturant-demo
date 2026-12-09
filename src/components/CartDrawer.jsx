import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Tag, ShoppingBag, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG, DEALS } from '../data/menuData';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
  onProceedToCheckout,
  orderMode,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0
  );

  // Calculate discount
  let discount = 0;
  if (appliedPromo && subtotal >= appliedPromo.minOrder) {
    if (appliedPromo.discountType === 'flat') {
      discount = appliedPromo.discountValue;
    } else {
      discount = Math.min(
        Math.round((subtotal * appliedPromo.discountValue) / 100),
        appliedPromo.maxDiscount || 9999
      );
    }
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const gst = Math.round(afterDiscount * 0.05);
  const deliveryFee =
    cart.length > 0 && orderMode === 'Delivery' ? 35 : 0;
  const grandTotal = afterDiscount + gst + deliveryFee;

  const handleApplyCode = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    const found = DEALS.find((d) => d.code === code);
    if (!found) {
      setPromoError('Invalid promo code. Try KRUNCH50 or BUCKET20');
      return;
    }
    if (subtotal < found.minOrder) {
      setPromoError(
        `Add ${BRAND_CONFIG.currency}${found.minOrder - subtotal} more to use ${found.code}`
      );
      return;
    }
    setPromoError('');
    onApplyPromo(found);
    setPromoInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]">
      <div className="w-full max-w-[440px] bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-[#202124] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E4002B]" />
            <h2 className="font-display text-xl font-extrabold uppercase tracking-wide">
              YOUR BUCKET ({cart.reduce((s, i) => s + i.qty, 0)})
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close bucket"
            className="p-1 text-gray-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F8F7F5]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                <ShoppingBag className="w-9 h-9 text-gray-300" />
              </div>
              <h3 className="font-display text-2xl font-extrabold uppercase text-[#202124]">
                YOUR BUCKET IS EMPTY
              </h3>
              <p className="text-sm text-gray-500 mt-1 max-w-[260px]">
                Let’s fill it up with crispy chicken, burgers, and hot wings!
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-7 py-2.5 rounded-full bg-[#E4002B] text-white text-sm font-bold hover:bg-[#c40024] cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100 flex gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-18 h-18 rounded-lg object-cover shrink-0 bg-gray-100"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-base font-extrabold uppercase text-[#202124] leading-tight">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.cartKey)}
                        className="text-gray-400 hover:text-[#E4002B] p-0.5 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {item.spiceLevel && (
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        {item.spiceLevel}
                        {item.addons?.length > 0 &&
                          ` • +${item.addons.map((a) => a.name).join(', ')}`}
                      </p>
                    )}
                    {item.note && (
                      <p className="text-[11px] italic text-gray-400 mt-0.5 truncate">
                        “{item.note}”
                      </p>
                    )}

                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#202124]">
                        {BRAND_CONFIG.currency}
                        {item.unitPrice * item.qty}
                      </span>

                      <div className="flex items-center border border-gray-200 rounded-full h-7 px-1 bg-[#F8F7F5]">
                        <button
                          onClick={() => onUpdateQty(item.cartKey, item.qty - 1)}
                          className="w-6 h-6 flex items-center justify-center text-gray-700 hover:text-[#E4002B] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.cartKey, item.qty + 1)}
                          className="w-6 h-6 flex items-center justify-center text-gray-700 hover:text-[#E4002B] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Box */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#202124] mb-2">
                  <Tag className="w-3.5 h-3.5 text-[#E4002B]" />
                  Apply Deal / Coupon
                </div>

                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                    <div>
                      <span className="text-xs font-bold text-green-800">
                        {appliedPromo.code} APPLIED
                      </span>
                      <p className="text-[11px] text-green-700">
                        You saved {BRAND_CONFIG.currency}
                        {discount}!
                      </p>
                    </div>
                    <button
                      onClick={onRemovePromo}
                      className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCode} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Enter KRUNCH50 or BUCKET20"
                      className="flex-1 px-3 py-2 rounded-lg border border-gray-300 text-xs uppercase focus:outline-none focus:border-[#202124]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#202124] text-white text-xs font-bold hover:bg-black cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {promoError && (
                  <p className="text-[11px] text-[#E4002B] mt-1.5 font-medium">
                    {promoError}
                  </p>
                )}
              </div>

              {/* Bill Summary */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Item Subtotal</span>
                  <span>
                    {BRAND_CONFIG.currency}
                    {subtotal}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-700 font-semibold">
                    <span>Promo Discount ({appliedPromo.code})</span>
                    <span>
                      -{BRAND_CONFIG.currency}
                      {discount}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>GST & Restaurant Charges (5%)</span>
                  <span>
                    {BRAND_CONFIG.currency}
                    {gst}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>
                      {BRAND_CONFIG.currency}
                      {deliveryFee}
                    </span>
                  </div>
                )}
                <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between text-sm font-extrabold text-[#202124]">
                  <span>Grand Total</span>
                  <span>
                    {BRAND_CONFIG.currency}
                    {grandTotal}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-gray-200 bg-white">
            <button
              onClick={() =>
                onProceedToCheckout({
                  subtotal,
                  discount,
                  gst,
                  deliveryFee,
                  grandTotal,
                })
              }
              className="w-full py-3.5 px-6 rounded-full bg-[#E4002B] hover:bg-[#c40024] text-white font-bold text-sm flex items-center justify-between shadow-md transition-colors cursor-pointer"
            >
              <span>
                Checkout • {BRAND_CONFIG.currency}
                {grandTotal}
              </span>
              <span className="flex items-center gap-1">
                Pay Now <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

