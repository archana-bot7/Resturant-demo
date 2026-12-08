import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { BRAND_CONFIG } from '../data/menuData';

export default function MenuCard({
  item,
  quantityInCart,
  onQuickAdd,
  onDecrement,
  onOpenDetail,
}) {
  return (
    <div className="group bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.1)] transition-all duration-200 overflow-hidden flex flex-col">
      {/* Image Container */}
      <div
        onClick={() => onOpenDetail(item)}
        className="relative h-36 sm:h-56 lg:h-64 w-full bg-[#F8F7F5] overflow-hidden cursor-pointer"
      >
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {item.isBestseller && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#202124]/85 text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full">
            Bestseller
          </span>
        )}

        {/* Red + Button or Quantity Pill at bottom-right */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3"
        >
          {quantityInCart === 0 ? (
            <button
              onClick={() => onQuickAdd(item)}
              aria-label={`Add ${item.name} to cart`}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#E4002B] hover:bg-[#c40024] text-white flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>
          ) : (
            <div className="flex items-center bg-[#E4002B] text-white rounded-lg shadow-md overflow-hidden h-8 sm:h-10">
              <button
                onClick={() => onDecrement(item.id)}
                aria-label="Decrease quantity"
                className="px-2 sm:px-2.5 h-full hover:bg-[#c40024] flex items-center justify-center cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              </button>
              <span className="px-1.5 sm:px-2 text-xs sm:text-sm font-bold min-w-[20px] sm:min-w-[24px] text-center">
                {quantityInCart}
              </span>
              <button
                onClick={() => onQuickAdd(item)}
                aria-label="Increase quantity"
                className="px-2 sm:px-2.5 h-full hover:bg-[#c40024] flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div
        onClick={() => onOpenDetail(item)}
        className="p-3 sm:p-5 flex-1 flex flex-col justify-between cursor-pointer"
      >
        <div>
          <h4 className="font-display text-sm sm:text-lg lg:text-xl font-extrabold uppercase tracking-tight text-[#202124] leading-tight sm:leading-snug">
            {item.name}
          </h4>
          <p className="text-xs sm:text-base font-bold text-[#202124] mt-0.5 sm:mt-1">
            {BRAND_CONFIG.currency}
            {item.price}
          </p>
          <p className="text-[11px] sm:text-sm text-gray-500 mt-1.5 sm:mt-2.5 leading-relaxed line-clamp-2 sm:line-clamp-3">
            {item.description}
          </p>
        </div>

        {/* Veg / Non-Veg Indicator */}
        <div className="mt-2.5 sm:mt-4 pt-1.5 sm:pt-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {item.isVeg ? (
              <>
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 border border-green-700 rounded-[3px] flex items-center justify-center">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-700" />
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-gray-700">Veg</span>
              </>
            ) : (
              <>
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 border border-[#9E1C20] rounded-[3px] flex items-center justify-center">
                  <span className="w-0 h-0 border-l-[3.5px] sm:border-l-[4px] border-l-transparent border-r-[3.5px] sm:border-r-[4px] border-r-transparent border-b-[6px] sm:border-b-[7px] border-b-[#9E1C20]" />
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-gray-700">
                  Non Veg
                </span>
              </>
            )}
          </div>

          <span className="hidden sm:inline text-[11px] font-semibold text-[#E4002B] opacity-0 group-hover:opacity-100 transition-opacity">
            Customize →
          </span>
        </div>
      </div>
    </div>
  );
}

