import React from 'react';
import { RotateCcw, Move, Download } from 'lucide-react';
import cdLogo from '../assets/cd-logo.png';

export default function Header({ activeStudio, onSwitchStudio, onReset, onResetPos, onDownload }) {
  const isPro = activeStudio === 'pro';

  return (
    <header
      className={
        isPro
          ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-3 sm:px-4 min-h-[52px] md:h-[56px] py-1.5 md:py-0 sticky top-0 z-40 shrink-0 flex items-center'
          : 'bg-white border-b border-slate-200 px-3 sm:px-4 py-2.5 sticky top-0 z-40 shadow-sm shrink-0 flex items-center'
      }
    >
      <div className="w-full max-w-[1750px] mx-auto flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="bg-white border border-slate-200 rounded-xl px-2 py-1 shadow-sm flex items-center justify-center shrink-0">
            <img src={cdLogo} alt="CHUADANGA প্রথম রাজধানী" className="h-6 sm:h-7 w-auto object-contain" />
          </div>
          <div className="min-w-0">
            <h1
              className={`text-xs sm:text-base font-bold tracking-tight flex items-center gap-2 truncate ${
                isPro ? 'text-white' : 'text-slate-900'
              }`}
            >
              <span className="truncate">
                {isPro ? 'বিজয় দিবস পোস্টার স্টুডিও Pro' : 'বিজয় দিবস ও শীতের পোস্টার স্টুডিও'}
              </span>
              {isPro && (
                <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                  ১০০টি ডিজাইন
                </span>
              )}
            </h1>
            <p className={`text-[10px] hidden xl:block ${isPro ? 'text-slate-400' : 'text-slate-500'}`}>
              {isPro
                ? 'লাইভ প্রিভিউ · ১০০টি ডিজাইন · ড্র্যাগ করে সাজান · HD এক্সপোর্ট'
                : '১৬ই ডিসেম্বর • খেজুরের রস, পাটালি গুড় ও গ্রামীণ শীতের ভোর'}
            </p>
          </div>
        </div>

        {/* Studio Switcher Menu */}
        <nav
          aria-label="পোস্টার স্টুডিও মেনু"
          className={`order-3 sm:order-2 w-full sm:w-auto flex items-center justify-center gap-1 p-1 rounded-xl border shrink-0 ${
            isPro ? 'bg-slate-800/90 border-slate-700' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            type="button"
            onClick={() => onSwitchStudio('pro')}
            className={`flex-1 sm:flex-none text-center px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs transition cursor-pointer ${
              isPro
                ? 'font-bold bg-emerald-600 text-white shadow-sm'
                : 'font-semibold text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            বিজয় স্টুডিও Pro
          </button>
          <button
            type="button"
            onClick={() => onSwitchStudio('winter')}
            className={`flex-1 sm:flex-none text-center px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs transition cursor-pointer ${
              !isPro
                ? 'font-bold bg-white text-emerald-800 shadow-sm border border-emerald-200/70'
                : 'font-semibold text-slate-300 hover:text-white hover:bg-slate-700/70'
            }`}
          >
            শীত ও রস-গুড় পোস্টার
          </button>
        </nav>

        {/* Top Header Global Actions */}
        <div className="order-2 sm:order-3 flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition active:scale-95 cursor-pointer ${
              isPro
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
            }`}
            title="সব রিসেট করুন"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">রিসেট</span>
          </button>

          {isPro && (
            <button
              type="button"
              onClick={onResetPos}
              className="px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-xs font-semibold border border-amber-500/40 flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              title="সব লেয়ারের অবস্থান আগের জায়গায় ফেরান"
            >
              <Move className="w-3.5 h-3.5" />
              <span className="hidden md:inline">পজিশন রিসেট</span>
            </button>
          )}

          <button
            id="exportBtn"
            type="button"
            onClick={onDownload}
            className="px-3.5 py-1.5 sm:px-4 rounded-xl bg-gradient-to-r from-[#006A4E] via-emerald-600 to-[#059669] hover:from-emerald-600 hover:to-emerald-500 text-white text-xs font-bold shadow-md border border-emerald-400/30 flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>ডাউনলোড</span>
          </button>
        </div>
      </div>
    </header>
  );
}
