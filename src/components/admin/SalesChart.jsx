import React from 'react';
import { formatPrice } from '../../utils/formatters';

export function SalesChart({ data }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="w-full">
      <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-6 pb-2 border-b border-[#E6DEC8]">
        {data.map((item) => {
          const heightPct = Math.max(8, Math.round((item.value / maxVal) * 100));
          return (
            <div
              key={item.label}
              className="flex-1 flex flex-col items-center justify-end h-full group"
            >
              <div className="opacity-0 group-hover:opacity-100 transition-opacity mb-1.5 px-2 py-0.5 bg-[#111111] text-white text-[10px] whitespace-nowrap">
                {formatPrice(item.value)}
              </div>
              <div
                className="w-full max-w-[44px] bg-[#111111] group-hover:bg-[#B89B78] transition-all duration-300"
                style={{ height: `${heightPct}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-2 sm:gap-4 pt-3">
        {data.map((item) => (
          <div
            key={item.label}
            className="flex-1 text-center text-[10px] tracking-[0.12em] uppercase text-[#73706A]"
          >
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
