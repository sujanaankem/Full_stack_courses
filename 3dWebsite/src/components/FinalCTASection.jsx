import React from 'react';
import { ArrowRight, CheckCircle, ShieldCheck } from '@phosphor-icons/react';

export default function FinalCTASection({ onOpenTrialModal }) {
  return (
    <section className="w-full py-24 sm:py-32 px-4 bg-[#181818] border-t border-[#272727]">
      <div className="max-w-4xl mx-auto bg-[#1F1F1F] border border-[#313131] rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl">
        <div className="max-w-[680px] mx-auto">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#272727] border border-[#313131] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span className="caption-3 text-[#FFFFFF]">Ready in four minutes</span>
          </div>

          {/* Heading */}
          <h2 className="heading-3 sm:heading-2 text-[#FFFFFF] tracking-tight mb-6">
            Bring calm and automation to your property management
          </h2>

          {/* Subheading */}
          <p className="body-1 text-[#9B9B9B] mb-8 font-normal">
            Join 1,420 property managers who eliminated late payment chasing and automated maintenance dispatch.
          </p>

          {/* Identical Primary CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              type="button"
              onClick={onOpenTrialModal}
              className="button-md bg-[#FFFFFF] text-[#000000] hover:bg-[#9B9B9B] active:scale-[0.98] py-2 px-3 rounded-xl transition-base flex items-center justify-center gap-2 shadow-sm cursor-pointer min-w-[220px]"
            >
              <span>Start 14 day free trial</span>
              <ArrowRight size={16} weight="bold" />
            </button>
          </div>

          {/* Risk Reversals checklist */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-[#9B9B9B] caption-1">
            <span className="flex items-center gap-1.5">
              <CheckCircle size={14} weight="fill" className="text-[#10B981]" />
              No credit card required
            </span>
            <span className="text-[#313131]">|</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle size={14} weight="fill" className="text-[#10B981]" />
              Cancel anytime
            </span>
            <span className="text-[#313131]">|</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle size={14} weight="fill" className="text-[#10B981]" />
              Data export guarantee
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

