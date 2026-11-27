import React from 'react';
import {
  CurrencyDollar,
  Wrench,
  ChatCircleDots,
  Receipt,
  XCircle,
  CheckCircle,
  ArrowRight,
} from '@phosphor-icons/react';

export default function BenefitsSection({ onOpenTrialModal }) {
  const benefits = [
    {
      icon: <CurrencyDollar size={24} weight="bold" className="text-[#10B981]" />,
      title: 'Automated rent deposits',
      lead: 'Direct bank transfers credit your operating balance within 24 hours while late fee notices trigger automatically.',
      metric: '99.4%',
      metricLabel: 'On time collection rate',
    },
    {
      icon: <Wrench size={24} weight="bold" className="text-[#3B82F6]" />,
      title: 'Instant maintenance dispatch',
      lead: 'Emergency work orders route to pre approved local contractors within 18 minutes without a single telephone call.',
      metric: '18 min',
      metricLabel: 'Average dispatch speed',
    },
    {
      icon: <ChatCircleDots size={24} weight="bold" className="text-[#A855F7]" />,
      title: 'Unified tenant communication',
      lead: 'Centralize lease inquiries, repair requests, and renewal notices in one auditable log with direct SMS delivery.',
      metric: '100%',
      metricLabel: 'Auditable message history',
    },
    {
      icon: <Receipt size={24} weight="bold" className="text-[#EC4899]" />,
      title: 'Automated accounting ledgers',
      lead: 'Reconcile bank feeds, produce schedule E tax summaries, and track security deposits down to the single penny.',
      metric: '12 hrs',
      metricLabel: 'Saved each month per portfolio',
    },
  ];

  return (
    <section id="benefits" className="w-full py-24 px-4 bg-[#181818]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="max-w-[680px] mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] mb-4">
            <span className="caption-3 text-[#FFFFFF]">Proven outcomes</span>
          </div>
          <h2 className="heading-3 sm:heading-2 text-[#FFFFFF] tracking-tight mb-4">
            Designed to save hours every week across your entire portfolio
          </h2>
          <p className="body-2 text-[#9B9B9B]">
            Stop juggling text messages, bank checks, and spreadsheets. Here is how your daily operations change with TenancyOS.
          </p>
        </div>

        {/* Problem to Solution Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* The Old Way */}
          <div className="bg-[#1F1F1F] border border-[#272727] rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-7 h-7 rounded-lg bg-[#272727] flex items-center justify-center text-[#EF4444]">
                  <XCircle size={18} weight="fill" />
                </div>
                <span className="title-3 text-[#FFFFFF]">Manual management</span>
              </div>
              <ul className="space-y-4 text-[#9B9B9B] body-4 list-none p-0 m-0">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#EF4444] mt-0.5">✕</span>
                  <span>Chasing late rent payments via awkward text messages every single month</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#EF4444] mt-0.5">✕</span>
                  <span>Answering midnight maintenance calls for simple water leaks and blown fuses</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#EF4444] mt-0.5">✕</span>
                  <span>Spending full weekends copying numbers into spreadsheets for tax accountants</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#EF4444] mt-0.5">✕</span>
                  <span>Scattered tenant notes lost across personal emails and paper files</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-[#272727]">
              <span className="caption-2 text-[#666666]">Result: 14 hours lost weekly to administrative stress</span>
            </div>
          </div>

          {/* The TenancyOS Way */}
          <div className="bg-[#1F1F1F] border border-[#313131] rounded-2xl p-6 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#272727] flex items-center justify-center text-[#10B981]">
                    <CheckCircle size={18} weight="fill" />
                  </div>
                  <span className="title-3 text-[#FFFFFF]">Automated with TenancyOS</span>
                </div>
                <span className="caption-4 px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#10B981]">
                  Automated
                </span>
              </div>
              <ul className="space-y-4 text-[#FFFFFF] body-4 list-none p-0 m-0">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#10B981] mt-0.5">✓</span>
                  <span>Rent collected on autopilot with automated reminders and instant deposits</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#10B981] mt-0.5">✓</span>
                  <span>Tenants submit photo repair requests routed instantly to your trusted contractors</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#10B981] mt-0.5">✓</span>
                  <span>One click export of schedule E tax summaries with categorized receipts</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#10B981] mt-0.5">✓</span>
                  <span>Every resident communication logged in one shared digital dashboard</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-[#272727]">
              <span className="caption-1 text-[#10B981]">Result: Peace of mind and predictable monthly operations</span>
            </div>
          </div>
        </div>

        {/* 4 Outcome Driven Benefit Cards with B3 nested radius formula */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-[#1F1F1F] border border-[#272727] hover:border-[#313131] rounded-2xl p-6 transition-base group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#272727] flex items-center justify-center group-hover:scale-105 transition-base">
                  {b.icon}
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl font-semibold text-[#FFFFFF]">
                    {b.metric}
                  </div>
                  <div className="caption-5 text-[#9B9B9B]">{b.metricLabel}</div>
                </div>
              </div>

              <h3 className="title-2 text-[#FFFFFF] mb-2 font-semibold">
                {b.title}
              </h3>

              <p className="body-4 text-[#9B9B9B] mb-6">
                {b.lead}
              </p>

              <button
                type="button"
                onClick={onOpenTrialModal}
                className="button-sm text-[#FFFFFF] hover:text-[#9B9B9B] flex items-center gap-1.5 p-0 bg-transparent cursor-pointer"
              >
                <span>Learn how it works</span>
                <ArrowRight size={14} weight="bold" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

