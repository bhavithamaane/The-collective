import React from 'react';
import { Link } from 'react-router-dom';

export function Logo({ to = '/', dark = false, compact = false }) {
  const textColor = dark ? 'text-white' : 'text-[#111111]';
  const mutedColor = dark ? 'text-neutral-400' : 'text-[#73706A]';

  return (
    <Link to={to} className="group inline-flex items-center gap-3 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          stroke={dark ? '#FFFFFF' : '#111111'}
          strokeWidth="1.5"
        />
        <path
          d="M11 12.5H25M18 12.5V25.5"
          stroke={dark ? '#E6DEC8' : '#111111'}
          strokeWidth="1.8"
          strokeLinecap="square"
        />
        <circle cx="24" cy="23.5" r="2" fill={dark ? '#E6DEC8' : '#B89B78'} />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-editorial text-xl sm:text-2xl tracking-[0.14em] uppercase font-medium ${textColor}`}
        >
          THE COLLECTIVE
        </span>
        {!compact && (
          <span
            className={`text-[9px] tracking-[0.38em] uppercase mt-1 font-medium ${mutedColor}`}
          >
            SHOP · MENSWEAR ATELIER
          </span>
        )}
      </div>
    </Link>
  );
}
