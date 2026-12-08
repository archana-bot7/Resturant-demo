import React, { useState } from 'react';
import { X, MapPin, Clock, Check } from 'lucide-react';
import { BRAND_CONFIG } from '../data/menuData';

export default function OrderModeModal({
  isOpen,
  onClose,
  orderMode,
  location,
  timeSlot,
  onSave,
}) {
  const [selectedMode, setSelectedMode] = useState(orderMode);
  const [selectedLocation, setSelectedLocation] = useState(location);
  const [selectedTime, setSelectedTime] = useState(timeSlot);
  const [step, setStep] = useState('mode'); // 'mode' | 'details'

  if (!isOpen) return null;

  const modes = ['Delivery', 'Pick up', 'Dine In'];

  const handleModeClick = (mode) => {
    setSelectedMode(mode);
    setStep('details');
  };

  const handleConfirm = () => {
    onSave({
      orderMode: selectedMode,
      location: selectedLocation,
      timeSlot: selectedTime,
    });
    setStep('mode');
    onClose();
  };

  const handleClose = () => {
    setStep('mode');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4">
      <div className="w-full max-w-[780px] rounded-xl overflow-hidden shadow-2xl bg-[#F8F7F5] animate-in fade-in zoom-in-95 duration-150">
        {/* Top White Header matching screenshot */}
        <div className="bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="w-6" />
          <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#202124]">
            START YOUR ORDER
          </h2>
          <button
            onClick={handleClose}
            aria-label="Close modal"
            className="text-gray-600 hover:text-[#202124] p-1 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'mode' ? (
          <div className="px-6 sm:px-14 py-10 sm:py-14 flex flex-col items-center text-center">
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#202124] max-w-md leading-tight mb-8">
              HOW WOULD YOU LIKE TO RECEIVE YOUR ORDER?
            </h3>

            <div className="w-full max-w-[420px] flex flex-col gap-4">
              {modes.map((mode) => {
                const isSelected = selectedMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => handleModeClick(mode)}
                    className={`w-full py-3.5 px-6 rounded-full border text-sm font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#202124] bg-[#202124] text-white shadow-sm'
                        : 'border-[#202124]/60 bg-transparent text-[#202124] hover:border-[#202124] hover:bg-white'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="px-6 sm:px-12 py-8 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E4002B]">
                  Order Mode: {selectedMode}
                </span>
                <h3 className="font-display text-2xl font-extrabold uppercase text-[#202124]">
                  SELECT OUTLET & TIME SLOT
                </h3>
              </div>
              <button
                onClick={() => setStep('mode')}
                className="text-xs font-semibold underline text-gray-600 hover:text-[#202124] cursor-pointer"
              >
                Change Mode
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Outlet selector */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600 mb-2.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E4002B]" />
                  Choose Restaurant Outlet
                </label>
                <div className="flex flex-col gap-2">
                  {BRAND_CONFIG.locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setSelectedLocation(loc)}
                      className={`text-left px-4 py-2.5 rounded-lg border text-sm flex items-center justify-between cursor-pointer transition-colors ${
                        selectedLocation === loc
                          ? 'border-[#E4002B] bg-white font-semibold text-[#202124]'
                          : 'border-gray-200 bg-white/70 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      <span>{loc}</span>
                      {selectedLocation === loc && (
                        <Check className="w-4 h-4 text-[#E4002B]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time slot selector */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600 mb-2.5">
                  <Clock className="w-3.5 h-3.5 text-[#E4002B]" />
                  Choose Time Slot
                </label>
                <div className="flex flex-col gap-2">
                  {BRAND_CONFIG.timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedTime(slot)}
                      className={`text-left px-4 py-2.5 rounded-lg border text-sm flex items-center justify-between cursor-pointer transition-colors ${
                        selectedTime === slot
                          ? 'border-[#E4002B] bg-white font-semibold text-[#202124]'
                          : 'border-gray-200 bg-white/70 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      <span>{slot}</span>
                      {selectedTime === slot && (
                        <Check className="w-4 h-4 text-[#E4002B]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={handleClose}
                className="px-6 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="px-8 py-2.5 rounded-full bg-[#E4002B] text-white text-sm font-bold hover:bg-[#c40024] transition-colors cursor-pointer shadow-sm"
              >
                Confirm & Browse Menu
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

