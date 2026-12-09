import React, { useState } from 'react';
import { User, ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/menuData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'deals', label: 'Deals' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'visit', label: 'Visit Us' },
];

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  user,
  onOpenAuth,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="w-full px-3 sm:px-5 lg:px-8 h-14 sm:h-[72px] flex items-center justify-between gap-2">
        {/* Left: Brand + Nav Links */}
        <div className="flex items-center gap-3 sm:gap-8 lg:gap-10 min-w-0">
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer shrink-0"
          >
            <div className="flex gap-1 h-6 sm:h-7 items-center">
              <span className="w-1 sm:w-1.5 h-5 sm:h-6 bg-[#E4002B] block" />
              <span className="w-1 sm:w-1.5 h-5 sm:h-6 bg-[#E4002B] block" />
              <span className="w-1 sm:w-1.5 h-5 sm:h-6 bg-[#E4002B] block" />
            </div>
            <span className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-[#E4002B] italic">
              {BRAND_CONFIG.name}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-semibold">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer py-1 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === item.id
                    ? 'border-[#E4002B] text-[#202124]'
                    : 'border-transparent text-gray-600 hover:text-[#202124]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Compact quick links on mobile */}
          <nav className="flex md:hidden items-center gap-3 text-xs font-semibold">
            <button
              onClick={() => handleNav('home')}
              className={`cursor-pointer py-1 border-b-2 ${
                activeTab === 'home'
                  ? 'border-[#E4002B] text-[#202124]'
                  : 'border-transparent text-gray-600'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNav('menu')}
              className={`cursor-pointer py-1 border-b-2 ${
                activeTab === 'menu'
                  ? 'border-[#E4002B] text-[#202124]'
                  : 'border-transparent text-gray-600'
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => handleNav('deals')}
              className={`cursor-pointer py-1 border-b-2 ${
                activeTab === 'deals'
                  ? 'border-[#E4002B] text-[#202124]'
                  : 'border-transparent text-gray-600'
              }`}
            >
              Deals
            </button>
          </nav>
        </div>

        {/* Right: Sign In + Bucket Cart + Mobile More Menu */}
        <div className="flex items-center gap-2 sm:gap-5 shrink-0">
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-2 text-sm font-semibold text-[#202124] hover:text-[#E4002B] transition-colors cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center bg-gray-50">
              <User className="w-4 h-4" />
            </span>
            <span className="hidden sm:inline">
              {user ? user.name : 'Sign In'}
            </span>
          </button>

          <div className="h-6 w-px bg-gray-200 hidden sm:block" />

          <button
            onClick={onOpenCart}
            aria-label="Open Bucket Cart"
            className="relative flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <div className="relative flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 sm:w-7 sm:h-7 text-[#202124] stroke-[1.75]" />
              <span className="absolute -top-1.5 -right-2 min-w-[20px] h-5 px-1 rounded-full bg-[#E4002B] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                {cartCount}
              </span>
            </div>
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            className="md:hidden p-1.5 rounded-lg hover:bg-gray-100 text-[#202124] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-3 py-3 flex flex-wrap gap-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#E4002B] border-[#E4002B] text-white'
                  : 'bg-gray-50 border-gray-200 text-[#202124]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

