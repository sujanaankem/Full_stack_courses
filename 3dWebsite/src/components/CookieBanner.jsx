import React, { useState } from 'react';
import { Cookie, Check } from '@phosphor-icons/react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 z-40 max-w-md bg-[#1F1F1F] border border-[#313131] rounded-2xl p-4 shadow-2xl animate-in slide-in-from-bottom duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#272727] text-[#FFFFFF] flex items-center justify-center shrink-0 mt-0.5">
          <Cookie size={18} weight="bold" />
        </div>
        <div className="flex-1">
          <h4 className="title-4 text-[#FFFFFF] mb-1">Privacy and cookies</h4>
          <p className="caption-2 text-[#9B9B9B] mb-3">
            We use essential cookies to maintain secure sessions and analyze platform uptime. No third party advertising cookies are placed.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="button-xsm bg-[#FFFFFF] text-[#000000] hover:bg-[#9B9B9B] py-1.5 px-3 rounded-lg cursor-pointer"
            >
              Accept essential
            </button>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="button-xsm text-[#9B9B9B] hover:text-[#FFFFFF] py-1.5 px-3 rounded-lg cursor-pointer"
            >
              Decline optional
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

