import React, { useState } from 'react';
import { X, User } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLogin }) {
  const [name, setName] = useState('Rahul Sharma');
  const [phone, setPhone] = useState('+91 98765 43210');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onLogin({ name: name.trim(), phone: phone.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4">
      <div className="w-full max-w-[420px] bg-white rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-display text-xl font-extrabold uppercase text-[#202124]">
            SIGN IN / GUEST DEMO
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-[#202124] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#E4002B]/10 text-[#E4002B] flex items-center justify-center mx-auto">
            <User className="w-6 h-6" />
          </div>
          <p className="text-xs text-center text-gray-500">
            Frontend demo login — enter any name & phone to personalize the
            checkout experience.
          </p>

          <div>
            <label className="text-xs font-bold uppercase text-gray-600 block mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#202124]"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-gray-600 block mb-1">
              Mobile Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#202124]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#E4002B] hover:bg-[#c40024] text-white font-bold text-sm cursor-pointer transition-colors"
          >
            Continue to Order
          </button>
        </form>
      </div>
    </div>
  );
}

