import React, { useState } from 'react';
import { CaretDown, Question } from '@phosphor-icons/react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'How quickly can I migrate my existing properties?',
      answer:
        'Most operators finish onboarding in under 15 minutes. Upload your rent roll spreadsheet, and our import wizard structures your units, active leases, and contact details automatically.',
    },
    {
      question: 'Do my tenants have to download a mobile app?',
      answer:
        'No. Tenants receive an SMS link to a lightweight web portal that works on any smartphone browser with zero app installation required.',
    },
    {
      question: 'How does TenancyOS collect and deposit rent?',
      answer:
        'Payments flow through encrypted bank transfer or debit card. Standard deposits settle into your designated bank account within two business days.',
    },
    {
      question: 'What happens when a tenant submits an urgent repair request?',
      answer:
        'The system classifies urgency using tenant photos and issue categories. High priority plumbing or heating tickets notify your preferred contractor immediately via text message.',
    },
    {
      question: 'Is a credit card required to start the trial?',
      answer:
        'No credit card is required. You get full access to all features across your entire portfolio for 14 days without financial commitment.',
    },
    {
      question: 'Can I manage multiple bank accounts and legal entities?',
      answer:
        'Yes. You can assign individual bank accounts and tax identification numbers to specific properties or legal LLC entities within one master profile.',
    },
    {
      question: 'What accounting software integrates with TenancyOS?',
      answer:
        'TenancyOS exports clean general ledger entries directly compatible with QuickBooks, Xero, and standard CPA tax spreadsheets.',
    },
    {
      question: 'Can I cancel my subscription at any time?',
      answer:
        'Yes. You can cancel at any point directly from account settings. You retain full access to export all lease records, tenant payment histories, and work orders.',
    },
  ];

  return (
    <section id="faq" className="w-full py-24 px-4 bg-[#181818] border-t border-[#272727]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="max-w-[680px] mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] mb-4">
            <span className="caption-3 text-[#FFFFFF]">Direct answers</span>
          </div>
          <h2 className="heading-3 sm:heading-2 text-[#FFFFFF] tracking-tight mb-4">
            Frequently asked questions
          </h2>
          <p className="body-2 text-[#9B9B9B]">
            Everything you need to know about switching your portfolio to TenancyOS without disruption.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#1F1F1F] border border-[#272727] rounded-xl overflow-hidden transition-base"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                >
                  <span className="title-3 text-[#FFFFFF] font-medium">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#272727] flex items-center justify-center text-[#9B9B9B] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#FFFFFF]' : ''
                    }`}
                  >
                    <CaretDown size={14} weight="bold" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-[#272727]/60 animate-in fade-in duration-300">
                    <p className="body-3 text-[#9B9B9B] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 p-6 rounded-2xl bg-[#1F1F1F] border border-[#272727] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="title-3 text-[#FFFFFF] mb-1">
              Have a specific portfolio requirement?
            </h3>
            <p className="caption-1 text-[#9B9B9B]">
              Speak directly with an onboarding specialist about custom tenant migrations.
            </p>
          </div>
          <a
            href="mailto:support@tenancyos.com"
            className="button-sm bg-[#272727] hover:bg-[#313131] text-[#FFFFFF] py-2 px-3 rounded-lg border border-[#313131] transition-base whitespace-nowrap self-start sm:self-auto"
          >
            Contact support team
          </a>
        </div>
      </div>
    </section>
  );
}

