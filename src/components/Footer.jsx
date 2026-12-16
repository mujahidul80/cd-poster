import React from 'react';
import cdLogo from '../assets/cd-logo.png';

export default function Footer({ dark = true }) {
  return (
    <footer
      className={
        dark
          ? 'bg-slate-900/95 border-t border-slate-800 py-2 px-4 shrink-0'
          : 'bg-white border-t border-slate-200 py-2.5 px-4 mt-auto shrink-0'
      }
    >
      <div className="max-w-[1750px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[11px] sm:text-xs">
        <div className={`flex items-center gap-2 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          <img
            src={cdLogo}
            alt="CHUADANGA প্রথম রাজধানী"
            className="h-4 sm:h-5 w-auto object-contain"
          />
          <span>
            Created by{' '}
            <strong className={dark ? 'text-slate-200 font-semibold' : 'text-slate-700 font-semibold'}>
              চুয়াডাঙ্গা প্রথম রাজধানী
            </strong>
          </span>
        </div>
        <span className={`text-[11px] ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
          ১৬ই ডিসেম্বর • বিজয় দিবস পোস্টার স্টুডিও
        </span>
      </div>
    </footer>
  );
}
