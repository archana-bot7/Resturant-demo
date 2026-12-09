import React, { useState, useEffect } from 'react';
import {
  X,
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle2,
  Loader2,
  ChefHat,
  PackageCheck,
  Bike,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/menuData';

export default function CheckoutModal({
  isOpen,
  onClose,
  totals,
  orderMode,
  location,
  timeSlot,
  user,
  onOrderComplete,
}) {
  const [step, setStep] = useState('details'); // 'details' | 'processing' | 'success'
  const [customerName, setCustomerName] = useState(user?.name || 'Rahul Sharma');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [address, setAddress] = useState(
    'Flat 402, Palm Residency, Civil Lines'
  );
  const [tableOrNote, setTableOrNote] = useState('Table 07');
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'cod'
  const [upiId, setUpiId] = useState('rahul@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8910');
  const [orderId, setOrderId] = useState('');
  const [trackerStage, setTrackerStage] = useState(1);

  useEffect(() => {
    if (user) {
      setCustomerName(user.name);
      setPhone(user.phone);
    }
  }, [user]);

  // Simulate live order status progression after success
  useEffect(() => {
    if (step !== 'success') return;
    setTrackerStage(1);
    const t1 = setTimeout(() => setTrackerStage(2), 2500);
    const t2 = setTimeout(() => setTrackerStage(3), 5500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [step]);

  if (!isOpen) return null;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setStep('processing');
    const generatedId = `KRC-${Math.floor(100000 + Math.random() * 900000)}`;
    setTimeout(() => {
      setOrderId(generatedId);
      setStep('success');
      onOrderComplete();
    }, 1400);
  };

  const handleCloseAll = () => {
    setStep('details');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4">
      <div className="w-full max-w-[620px] max-h-[92vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#202124] text-white flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-extrabold uppercase tracking-wide">
              {step === 'success'
                ? 'ORDER CONFIRMED!'
                : 'CHECKOUT & PAYMENT'}
            </h2>
            <p className="text-[11px] text-gray-300">
              {orderMode} • {location} • {timeSlot}
            </p>
          </div>
          <button
            onClick={handleCloseAll}
            className="text-gray-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'details' && (
          <form
            onSubmit={handlePlaceOrder}
            className="p-6 overflow-y-auto flex-1 space-y-5 bg-[#F8F7F5]"
          >
            {/* Customer Info */}
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#202124]">
                1. Contact & {orderMode} Details
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#202124]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#202124]"
                  />
                </div>
              </div>

              {orderMode === 'Delivery' ? (
                <div>
                  <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#202124]"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                    {orderMode === 'Dine In'
                      ? 'Table Number (Optional)'
                      : 'Pickup Vehicle / Note (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={tableOrNote}
                    onChange={(e) => setTableOrNote(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#202124]"
                  />
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#202124]">
                2. Select Payment Method (Demo)
              </h3>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'upi', label: 'UPI / GPay', icon: Smartphone },
                  { id: 'card', label: 'Card', icon: CreditCard },
                  { id: 'cod', label: 'Cash / Counter', icon: Banknote },
                ].map((m) => {
                  const Icon = m.icon;
                  const active = paymentMethod === m.id;
                  return (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
                        active
                          ? 'border-[#E4002B] bg-[#E4002B]/5 text-[#E4002B]'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'upi' && (
                <div className="pt-2">
                  <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                    Enter UPI ID
                  </label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okaxis"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#202124]"
                  />
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="pt-2 space-y-2.5">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-600 block mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm font-mono focus:outline-none focus:border-[#202124]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      defaultValue="09/28"
                      placeholder="MM/YY"
                      className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-mono focus:outline-none focus:border-[#202124]"
                    />
                    <input
                      type="password"
                      defaultValue="123"
                      placeholder="CVV"
                      className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-mono focus:outline-none focus:border-[#202124]"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <p className="text-xs text-gray-500 pt-1">
                  Pay directly by cash or UPI when your {orderMode.toLowerCase()} order arrives.
                </p>
              )}
            </div>

            {/* Pay CTA */}
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-[#E4002B] hover:bg-[#c40024] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              {paymentMethod === 'cod'
                ? `Place Order • ${BRAND_CONFIG.currency}${totals?.grandTotal}`
                : `Pay ${BRAND_CONFIG.currency}${totals?.grandTotal} & Place Order`}
            </button>
          </form>
        )}

        {step === 'processing' && (
          <div className="p-14 flex flex-col items-center justify-center text-center">
            <Loader2 className="w-12 h-12 text-[#E4002B] animate-spin mb-4" />
            <h3 className="font-display text-2xl font-extrabold uppercase text-[#202124]">
              PROCESSING PAYMENT...
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Confirming your order with {location}
            </p>
          </div>
        )}

        {step === 'success' && (
          <div className="p-6 sm:p-8 overflow-y-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-green-700">
                Payment Successful
              </span>
              <h3 className="font-display text-3xl font-extrabold uppercase text-[#202124] mt-1">
                THANK YOU, {customerName.split(' ')[0]}!
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Order ID:{' '}
                <strong className="font-mono text-[#202124]">{orderId}</strong>{' '}
                • Paid {BRAND_CONFIG.currency}
                {totals?.grandTotal}
              </p>
            </div>

            {/* Live Order Status Tracker */}
            <div className="bg-[#F8F7F5] rounded-xl p-5 text-left space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Live Order Status (Demo Simulation)
              </h4>

              {[
                {
                  stage: 1,
                  label: 'Order Received by Restaurant',
                  sub: `${location}`,
                  icon: CheckCircle2,
                },
                {
                  stage: 2,
                  label: 'Freshly Frying in Kitchen',
                  sub: 'Your crispy meal is being prepared',
                  icon: ChefHat,
                },
                {
                  stage: 3,
                  label:
                    orderMode === 'Delivery'
                      ? 'Packed & Out for Delivery'
                      : 'Packed & Ready at Counter',
                  sub: `Estimated slot: ${timeSlot}`,
                  icon: orderMode === 'Delivery' ? Bike : PackageCheck,
                },
              ].map((s) => {
                const Icon = s.icon;
                const active = trackerStage >= s.stage;
                return (
                  <div key={s.stage} className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#E4002B] text-white'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          active ? 'text-[#202124]' : 'text-gray-400'
                        }`}
                      >
                        {s.label}
                      </p>
                      <p className="text-xs text-gray-500">{s.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleCloseAll}
              className="w-full py-3 rounded-full bg-[#202124] hover:bg-black text-white font-bold text-sm cursor-pointer transition-colors"
            >
              Back to Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

