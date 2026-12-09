import React from 'react';
import { Tag, ArrowRight, Sparkles } from 'lucide-react';
import { DEALS, BRAND_CONFIG } from '../data/menuData';

export default function DealsView({ onApplyDealAndShop, appliedPromo }) {
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-10">
      <div className="flex items-center gap-2 mb-2">
        <div className="flex gap-1 h-5 items-center">
          <span className="w-1 h-4 bg-[#E4002B] block" />
          <span className="w-1 h-4 bg-[#E4002B] block" />
          <span className="w-1 h-4 bg-[#E4002B] block" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#E4002B]">
          Exclusive Offers
        </span>
      </div>

      <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#202124] mb-8">
        DEALS & OFFERS FOR YOU
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEALS.map((deal) => {
          const isApplied = appliedPromo?.code === deal.code;
          return (
            <div
              key={deal.code}
              className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="bg-[#202124] text-white p-5 relative">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-[#E4002B] px-2.5 py-0.5 rounded-full mb-3">
                  <Sparkles className="w-3 h-3" /> {deal.badge}
                </span>
                <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight">
                  {deal.title}
                </h3>
                <p className="text-xs text-gray-300 mt-1">{deal.subtitle}</p>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between bg-[#F8F7F5]">
                <div className="flex items-center justify-between border border-dashed border-gray-300 bg-white rounded-lg px-3.5 py-2.5 mb-4">
                  <span className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                    <Tag className="w-3.5 h-3.5 text-[#E4002B]" />
                    CODE:
                  </span>
                  <span className="font-mono font-bold text-sm text-[#202124] tracking-wider">
                    {deal.code}
                  </span>
                </div>

                <button
                  onClick={() => onApplyDealAndShop(deal)}
                  className={`w-full py-2.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                    isApplied
                      ? 'bg-green-700 text-white'
                      : 'bg-[#E4002B] hover:bg-[#c40024] text-white'
                  }`}
                >
                  {isApplied ? 'Applied! Browse Menu' : 'Apply & Order Now'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl bg-[#202124] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-display text-2xl font-extrabold uppercase">
            CLIENT DEMO TIP
          </h4>
          <p className="text-sm text-gray-300 mt-1">
            Add items worth {BRAND_CONFIG.currency}399+ to your bucket and apply{' '}
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-white font-mono">
              KRUNCH50
            </code>{' '}
            or{' '}
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-white font-mono">
              BUCKET20
            </code>{' '}
            at checkout!
          </p>
        </div>
      </div>
    </div>
  );
}

