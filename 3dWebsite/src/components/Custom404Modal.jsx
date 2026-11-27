import React from 'react';
import { X, ArrowLeft, House } from '@phosphor-icons/react';

export default function Custom404Modal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="not-found-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/85 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-md bg-[#1F1F1F] border border-[#313131] rounded-2xl p-6 sm:p-8 text-center shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#272727] text-[#9B9B9B] hover:text-[#FFFFFF] flex items-center justify-center cursor-pointer"
        >
          <X size={16} weight="bold" />
        </button>

        <div className="font-mono text-5xl font-semibold text-[#9B9B9B] mb-2">
          404
        </div>

        <h3 id="not-found-title" className="heading-5 text-[#FFFFFF] mb-3">
          Property page not found
        </h3>

        <p className="body-5 text-[#9B9B9B] mb-6">
          The requested unit, document link, or report URL has moved or does not exist on this server.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="button-sm bg-[#FFFFFF] text-[#000000] hover:bg-[#9B9B9B] py-2 px-3 rounded-lg mx-auto flex items-center gap-2 cursor-pointer"
        >
          <House size={16} weight="bold" />
          <span>Return to main page</span>
        </button>
      </div>
    </div>
  );
}

