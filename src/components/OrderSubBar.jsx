import React from 'react';
import { MapPin, Clock } from 'lucide-react';

export default function OrderSubBar({ orderMode, location, timeSlot, onChangeClick }) {
  return (
    <div className="bg-[#202124] text-white py-2.5 sm:py-3 px-3 sm:px-5 lg:px-8">
      <div className="w-full flex flex-wrap items-center justify-between sm:justify-center gap-x-4 gap-y-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#E4002B] shrink-0" />
          <span className="text-gray-200">
            <strong className="text-white font-semibold">{orderMode}</strong> at:{' '}
            <span className="text-gray-100">{location}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#E4002B] shrink-0" />
          <span className="text-gray-100">{timeSlot}</span>
        </div>

        <button
          onClick={onChangeClick}
          className="px-4 py-1 rounded-full border border-white/60 text-xs font-semibold text-white hover:bg-white hover:text-[#202124] transition-colors cursor-pointer"
        >
          Change
        </button>
      </div>
    </div>
  );
}

