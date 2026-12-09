import React, { useState } from 'react';
import { X, Plus, Minus, Check } from 'lucide-react';
import { ADDON_OPTIONS, BRAND_CONFIG } from '../data/menuData';

export default function ItemDetailModal({ item, isOpen, onClose, onAddCustomItem }) {
  const [spiceLevel, setSpiceLevel] = useState('Classic Crispy');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');

  if (!isOpen || !item) return null;

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + addonsTotal;
  const totalPrice = unitPrice * qty;

  const handleAdd = () => {
    onAddCustomItem({
      ...item,
      unitPrice,
      spiceLevel,
      addons: selectedAddons,
      note: note.trim(),
      qty,
    });
    setSelectedAddons([]);
    setQty(1);
    setNote('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4">
      <div className="w-full max-w-[540px] max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Image Banner */}
        <div className="relative h-56 bg-[#F8F7F5] shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#202124] flex items-center justify-center shadow cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {item.isVeg ? (
                <span className="w-4 h-4 border border-green-700 rounded-[3px] flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-green-700" />
                </span>
              ) : (
                <span className="w-4 h-4 border border-[#9E1C20] rounded-[3px] flex items-center justify-center">
                  <span className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-[#9E1C20]" />
                </span>
              )}
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                {item.category}
              </span>
            </div>
            <h3 className="font-display text-2xl font-extrabold uppercase text-[#202124]">
              {item.name}
            </h3>
            <p className="text-base font-bold text-[#E4002B] mt-0.5">
              {BRAND_CONFIG.currency}
              {item.price}
            </p>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Spice Preference */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#202124] mb-2">
              Preparation Style
            </h4>
            <div className="flex flex-wrap gap-2">
              {['Classic Crispy', 'Medium Peri-Peri', 'Extra Fiery'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSpiceLevel(lvl)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    spiceLevel === lvl
                      ? 'bg-[#202124] text-white border-[#202124]'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-500'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Add-ons */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#202124] mb-2">
              Make It A Feast (Optional Add-Ons)
            </h4>
            <div className="space-y-2">
              {ADDON_OPTIONS.map((addon) => {
                const checked = selectedAddons.some((a) => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddon(addon)}
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#E4002B] bg-[#E4002B]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          checked
                            ? 'bg-[#E4002B] border-[#E4002B] text-white'
                            : 'border-gray-300'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span className="font-medium text-[#202124]">
                        {addon.name}
                      </span>
                    </span>
                    <span className="text-xs font-bold text-gray-700">
                      +{BRAND_CONFIG.currency}
                      {addon.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kitchen Note */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#202124] block mb-1.5">
              Cooking Instructions (Optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Extra crispy, no lettuce, ketchup sachets..."
              className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#202124]"
            />
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 border-t border-gray-200 bg-[#F8F7F5] flex items-center justify-between gap-4">
          <div className="flex items-center border border-gray-300 rounded-full bg-white h-10 px-1">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-[#E4002B] cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-7 text-center text-sm font-bold">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-[#E4002B] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className="flex-1 py-2.5 px-6 rounded-full bg-[#E4002B] hover:bg-[#c40024] text-white font-bold text-sm transition-colors cursor-pointer shadow-sm"
          >
            Add to Bucket • {BRAND_CONFIG.currency}
            {totalPrice}
          </button>
        </div>
      </div>
    </div>
  );
}

