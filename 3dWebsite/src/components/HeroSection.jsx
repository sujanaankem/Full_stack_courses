import React from 'react';
import { ArrowRight, CheckCircle, ShieldCheck, Sparkle } from '@phosphor-icons/react';
import PropertyCanvas3D from './PropertyCanvas3D';

export default function HeroSection({ onOpenTrialModal }) {
  return (
    <section
      id="overview"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 max-w-7xl mx-auto flex flex-col items-center text-center"
    >
      {/* Risk reversal pill / release badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] mb-6 animate-in fade-in duration-500">
        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
        <span className="caption-3 text-[#FFFFFF]">TenancyOS 2026 Release</span>
        <span className="caption-4 text-[#9B9B9B]">·</span>
        <span className="caption-4 text-[#9B9B9B]">Automated portfolio management</span>
      </div>

      {/* B5: Hero heading max-width 680px, left-to-right gradient #FFFFFF -> #9B9B9B, meaningful line breaks */}
      <h1 className="heading-2 sm:heading-1 max-w-[680px] hero-gradient-text tracking-tight mb-6">
        Collect rent on schedule
        <br />
        and manage maintenance
        <br />
        without phone calls
      </h1>

      {/* B5: Hero subheading max-width 680px, clarifying specificity */}
      <p className="body-1 sm:title-1 max-w-[680px] text-[#9B9B9B] mb-8 font-normal">
        TenancyOS automates rent collection, vendor dispatch, and tenant messaging for residential portfolios from 10 to 500 units.
      </p>

      {/* Primary CTA button with B2 padding (8px top/bottom, 12px left/right) and microcopy */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
        <button
          type="button"
          onClick={onOpenTrialModal}
          className="button-md bg-[#FFFFFF] text-[#000000] hover:bg-[#9B9B9B] active:scale-[0.98] py-2 px-3 rounded-xl transition-base flex items-center justify-center gap-2 shadow-sm cursor-pointer min-w-[200px]"
        >
          <span>Start 14 day free trial</span>
          <ArrowRight size={16} weight="bold" />
        </button>

        <a
          href="#interactive-demo"
          className="button-md bg-[#1F1F1F] text-[#FFFFFF] hover:bg-[#272727] border border-[#272727] active:scale-[0.98] py-2 px-3 rounded-xl transition-base flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Explore live demo</span>
        </a>
      </div>

      {/* Risk reversal checklist line */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-[#9B9B9B] caption-1 mb-12">
        <span className="flex items-center gap-1.5">
          <CheckCircle size={14} weight="fill" className="text-[#10B981]" />
          No credit card required
        </span>
        <span className="text-[#313131]">|</span>
        <span className="flex items-center gap-1.5">
          <CheckCircle size={14} weight="fill" className="text-[#10B981]" />
          Four minute setup
        </span>
        <span className="text-[#313131]">|</span>
        <span className="flex items-center gap-1.5">
          <CheckCircle size={14} weight="fill" className="text-[#10B981]" />
          Cancel anytime
        </span>
      </div>

      {/* Hero Visual Slot (Step 5): Interactive 3D Property Model */}
      <div className="w-full max-w-5xl mb-16">
        <PropertyCanvas3D />
      </div>

      {/* Step 4 Proof Signal: Logo strip & verified metrics */}
      <div className="w-full max-w-4xl pt-8 border-t border-[#272727]">
        <p className="caption-2 text-[#9B9B9B] mb-6 uppercase tracking-wider">
          Trusted by 1,420 residential operators handling 48,000 units
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-items-center opacity-70">
          <div className="flex items-center gap-2 text-[#9B9B9B]">
            <span className="font-semibold text-base tracking-tight text-[#FFFFFF]">Apex Living</span>
            <span className="caption-5 text-[#9B9B9B]">Properties</span>
          </div>
          <div className="flex items-center gap-2 text-[#9B9B9B]">
            <span className="font-semibold text-base tracking-tight text-[#FFFFFF]">Beacon Point</span>
            <span className="caption-5 text-[#9B9B9B]">Capital</span>
          </div>
          <div className="flex items-center gap-2 text-[#9B9B9B]">
            <span className="font-semibold text-base tracking-tight text-[#FFFFFF]">Ironwood</span>
            <span className="caption-5 text-[#9B9B9B]">Real Estate</span>
          </div>
          <div className="flex items-center gap-2 text-[#9B9B9B]">
            <span className="font-semibold text-base tracking-tight text-[#FFFFFF]">Stonegate</span>
            <span className="caption-5 text-[#9B9B9B]">Management</span>
          </div>
        </div>
      </div>
    </section>
  );
}

