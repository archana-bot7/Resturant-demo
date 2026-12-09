import React, { useState, useMemo } from 'react';
import { Search, X, ChevronUp, ShoppingBag } from 'lucide-react';
import Navbar from './components/Navbar';
import OrderSubBar from './components/OrderSubBar';
import OrderModeModal from './components/OrderModeModal';
import MenuCard from './components/MenuCard';
import ItemDetailModal from './components/ItemDetailModal';
import CartDrawer from './components/CartDrawer';
import DealsView from './components/DealsView';
import AuthModal from './components/AuthModal';
import CheckoutModal from './components/CheckoutModal';
import {
  HomeLanding,
  StoryPage,
  GalleryPage,
  ReviewsPage,
  VisitPage,
} from './components/LandingPage';
import { BRAND_CONFIG, CATEGORIES, MENU_ITEMS } from './data/menuData';

export default function App() {
  // Order mode & location state (starts directly on menu with left sidebar visible)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderMode, setOrderMode] = useState('Dine In');
  const [location, setLocation] = useState(BRAND_CONFIG.locations[0]);
  const [timeSlot, setTimeSlot] = useState(BRAND_CONFIG.timeSlots[1]);

  // Navigation & filtering
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'menu' | 'deals' | 'story' | 'gallery' | 'reviews' | 'visit'
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  // Cart & modals
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [checkoutTotals, setCheckoutTotals] = useState(null);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2200);
  };

  // Total items in cart
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart]
  );

  // Quick add from MenuCard +
  const handleQuickAdd = (item) => {
    const cartKey = `${item.id}__default`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          ...item,
          cartKey,
          unitPrice: item.price,
          spiceLevel: 'Classic Crispy',
          addons: [],
          note: '',
          qty: 1,
        },
      ];
    });
    showToast(`Added ${item.name} to bucket`);
  };

  // Decrement quick-added item from MenuCard
  const handleDecrementItem = (itemId) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === itemId);
      if (idx === -1) return prev;
      const target = prev[idx];
      if (target.qty <= 1) {
        return prev.filter((_, i) => i !== idx);
      }
      return prev.map((item, i) =>
        i === idx ? { ...item, qty: item.qty - 1 } : item
      );
    });
  };

  // Add customized item from ItemDetailModal
  const handleAddCustomItem = (customItem) => {
    const addonIds = (customItem.addons || [])
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartKey = `${customItem.id}__${customItem.spiceLevel}__${addonIds}__${customItem.note}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, qty: i.qty + customItem.qty } : i
        );
      }
      return [...prev, { ...customItem, cartKey }];
    });
    showToast(`Added ${customItem.name} to bucket`);
  };

  const handleUpdateQty = (cartKey, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.cartKey === cartKey ? { ...i, qty: newQty } : i))
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  const getItemQtyInCart = (itemId) =>
    cart
      .filter((i) => i.id === itemId)
      .reduce((sum, i) => sum + i.qty, 0);

  // Filtered menu items
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (vegOnly && !item.isVeg) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, vegOnly]);

  // Group items by category
  const groupedSections = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      items: filteredItems.filter((item) => item.category === cat),
    })).filter((sec) => sec.items.length > 0);
  }, [filteredItems]);

  const scrollToCategory = (cat) => {
    setActiveCategory(cat);
    const el = document.getElementById(`cat-${cat.replace(/\s+/g, '-')}`);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleApplyDealAndShop = (deal) => {
    setAppliedPromo(deal);
    setActiveTab('menu');
    showToast(`Coupon ${deal.code} selected!`);
  };

  const handleOrderComplete = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  const navigateTo = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Dark Sub-bar (shown on menu & deals ordering views) */}
      {(activeTab === 'menu' || activeTab === 'deals') && (
        <OrderSubBar
          orderMode={orderMode}
          location={location}
          timeSlot={timeSlot}
          onChangeClick={() => setIsOrderModalOpen(true)}
        />
      )}

      {/* Main View */}
      {activeTab === 'home' ? (
        <main className="flex-1">
          <HomeLanding onNavigate={navigateTo} />
        </main>
      ) : activeTab === 'story' ? (
        <main className="flex-1">
          <StoryPage onNavigate={navigateTo} />
        </main>
      ) : activeTab === 'gallery' ? (
        <main className="flex-1">
          <GalleryPage onNavigate={navigateTo} />
        </main>
      ) : activeTab === 'reviews' ? (
        <main className="flex-1">
          <ReviewsPage onNavigate={navigateTo} />
        </main>
      ) : activeTab === 'visit' ? (
        <main className="flex-1">
          <VisitPage />
        </main>
      ) : activeTab === 'deals' ? (
        <main className="flex-1 bg-white">
          <DealsView
            appliedPromo={appliedPromo}
            onApplyDealAndShop={handleApplyDealAndShop}
          />
        </main>
      ) : (
        <main className="flex-1 w-full px-3 sm:px-5 lg:px-8 py-4 sm:py-6 flex flex-col lg:flex-row gap-5 lg:gap-8">
          {/* Left Sticky Sidebar */}
          <aside className="lg:w-[210px] shrink-0">
            <div className="lg:sticky lg:top-24">
              {/* 3 red stripes accent */}
              <div className="flex gap-1.5 h-5 sm:h-6 mb-1.5 sm:mb-2">
                <span className="w-2 sm:w-2.5 h-5 sm:h-6 bg-[#E4002B] block" />
                <span className="w-2 sm:w-2.5 h-5 sm:h-6 bg-[#E4002B] block" />
                <span className="w-2 sm:w-2.5 h-5 sm:h-6 bg-[#E4002B] block" />
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#202124] mb-3 lg:mb-5">
                {BRAND_CONFIG.name} MENU
              </h1>

              {/* Mobile horizontal pills / Desktop vertical list */}
              <ul className="no-scrollbar flex lg:flex-col gap-2 lg:gap-3.5 overflow-x-auto pb-1 lg:pb-0 -mx-3 px-3 sm:mx-0 sm:px-0">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <li key={cat} className="shrink-0">
                      <button
                        onClick={() => scrollToCategory(cat)}
                        className={`text-left text-sm transition-colors cursor-pointer px-3 py-1.5 lg:px-0 lg:py-0 rounded-full lg:rounded-none border lg:border-0 ${
                          isActive
                            ? 'font-bold text-[#202124] bg-[#F8F7F5] lg:bg-transparent border-[#202124]'
                            : 'font-normal text-gray-600 hover:text-[#202124] border-gray-200'
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Right Main Menu Content */}
          <section className="flex-1 min-w-0">
            {/* Search & Filter Bar */}
            <div className="pb-4 sm:pb-6 border-b border-[#202124] flex items-center justify-between gap-2.5 sm:gap-4">
              <div className="relative flex-1 sm:flex-none sm:w-[280px] min-w-0">
                <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search our menu"
                  className="w-full pl-10 pr-8 py-2 rounded-full border border-gray-300 text-sm text-[#202124] placeholder-gray-500 focus:outline-none focus:border-[#202124]"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Veg Only Toggle */}
              <button
                onClick={() => setVegOnly((v) => !v)}
                className={`shrink-0 px-3 sm:px-4 py-2 sm:py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 sm:gap-2 cursor-pointer transition-colors ${
                  vegOnly
                    ? 'border-green-700 bg-green-50 text-green-800'
                    : 'border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
              >
                <span className="w-3.5 h-3.5 border border-green-700 rounded-[2px] flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-700" />
                </span>
                Veg Only
              </button>
            </div>

            {/* Category Sections */}
            {groupedSections.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-display text-2xl font-bold uppercase text-gray-400">
                  No items match “{searchQuery}”
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setVegOnly(false);
                  }}
                  className="mt-4 px-5 py-2 rounded-full bg-[#202124] text-white text-xs font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-8 sm:space-y-12 pt-6 sm:pt-8 pb-24 sm:pb-20">
                {groupedSections.map((section) => (
                  <div
                    key={section.category}
                    id={`cat-${section.category.replace(/\s+/g, '-')}`}
                  >
                    <h2 className="font-display text-xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#202124] mb-3.5 sm:mb-5">
                      {section.category}
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
                      {section.items.map((item) => (
                        <MenuCard
                          key={item.id}
                          item={item}
                          quantityInCart={getItemQtyInCart(item.id)}
                          onQuickAdd={handleQuickAdd}
                          onDecrement={handleDecrementItem}
                          onOpenDetail={(it) => setSelectedItem(it)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      )}

      {/* Footer */}
      <footer className="bg-[#202124] text-gray-300 py-6 sm:py-8 px-3 sm:px-5 lg:px-8 mt-auto">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-extrabold text-white italic">
              {BRAND_CONFIG.name}
            </span>
            <span className="text-gray-400">
              • Frontend Online Ordering Demo
            </span>
          </div>
          <p className="text-gray-400">
            All prices include simulated demo taxes. Built for client preview.
          </p>
        </div>
      </footer>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center text-[#202124] hover:bg-gray-50 cursor-pointer"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      {/* Mobile Floating Bucket Bar */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-20 sm:hidden z-30">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3 px-5 rounded-full bg-[#E4002B] text-white font-bold text-sm shadow-xl flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
            </span>
            <span>
              View Bucket • {BRAND_CONFIG.currency}
              {cartSubtotal}
            </span>
          </button>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#202124] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-xl">
          {toastMsg}
        </div>
      )}

      {/* Modals & Drawers */}
      <OrderModeModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        orderMode={orderMode}
        location={location}
        timeSlot={timeSlot}
        onSave={({ orderMode: m, location: l, timeSlot: t }) => {
          setOrderMode(m);
          setLocation(l);
          setTimeSlot(t);
        }}
      />

      <ItemDetailModal
        item={selectedItem}
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        onAddCustomItem={handleAddCustomItem}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
        onRemovePromo={() => setAppliedPromo(null)}
        orderMode={orderMode}
        onProceedToCheckout={(totals) => {
          setIsCartOpen(false);
          setCheckoutTotals(totals);
        }}
      />

      <CheckoutModal
        isOpen={Boolean(checkoutTotals)}
        onClose={() => setCheckoutTotals(null)}
        totals={checkoutTotals}
        orderMode={orderMode}
        location={location}
        timeSlot={timeSlot}
        user={user}
        onOrderComplete={handleOrderComplete}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={setUser}
      />
    </div>
  );
}

