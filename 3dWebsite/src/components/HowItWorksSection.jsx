import React, { useState } from 'react';
import { UploadSimple, UserCheck, ShieldCheck, ArrowRight, Check } from '@phosphor-icons/react';

export default function HowItWorksSection({ onOpenTrialModal }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Import your units',
      description:
        'Connect your operating bank accounts and upload your existing tenant roster spreadsheet in under four minutes. Our system automatically maps addresses, rental rates, and lease end dates.',
      icon: <UploadSimple size={24} weight="bold" className="text-[#10B981]" />,
      badge: 'Step 1: Four minute onboarding',
      preview: {
        tag: 'CSV Roster Import',
        status: '42 Units Detected',
        items: [
          'Oakridge Apartments (24 units) mapped successfully',
          'Highland Court (18 units) mapped successfully',
          'Operating bank account verified via micro deposit',
        ],
      },
    },
    {
      number: '02',
      title: 'Invite residents',
      description:
        'Tenants receive an SMS invitation to a private web portal. They sign digital agreements, activate autopay through bank transfer, and submit photo repair requests with zero app download required.',
      icon: <UserCheck size={24} weight="bold" className="text-[#3B82F6]" />,
      badge: 'Step 2: Resident activation',
      preview: {
        tag: 'Tenant Portal Status',
        status: '96% Activation Rate',
        items: [
          'Automatic text message invites dispatched to residents',
          'Tenants configure bank autopay with reminder alerts',
          'Digital lease copies signed and archived securely',
        ],
      },
    },
    {
      number: '03',
      title: 'Collect on autopilot',
      description:
        'Rent deposits hit your account on schedule every month. Repair tickets route directly to your pre approved contractors, and general ledger reports update in real time.',
      icon: <ShieldCheck size={24} weight="bold" className="text-[#A855F7]" />,
      badge: 'Step 3: Automated operations',
      preview: {
        tag: 'Monthly Operating Balance',
        status: '$84,200 Collected On Time',
        items: [
          'Direct bank transfers cleared to operating account',
          'Automated late notices trigger if balance unpaid by fifth',
          'One click contractor invoice approval and audit logs',
        ],
      },
    },
  ];

  return (
    <section id="how-it-works" className="w-full py-24 px-4 bg-[#181818] border-t border-[#272727]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="max-w-[680px] mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] mb-4">
            <span className="caption-3 text-[#FFFFFF]">Fast onboarding</span>
          </div>
          <h2 className="heading-3 sm:heading-2 text-[#FFFFFF] tracking-tight mb-4">
            Live and running across your portfolio in three simple steps
          </h2>
          <p className="body-2 text-[#9B9B9B]">
            You do not need IT consultations or complicated software training. Start collecting rent digitally this week.
          </p>
        </div>

        {/* Step Selector Tabs & Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 3 Steps */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {steps.map((step, idx) => {
              const isCurrent = activeStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer rounded-2xl p-6 border transition-base ${
                    isCurrent
                      ? 'bg-[#1F1F1F] border-[#FFFFFF]/40 shadow-md'
                      : 'bg-[#181818] border-[#272727] hover:border-[#313131] hover:bg-[#1F1F1F]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="caption-3 font-mono text-[#9B9B9B] px-2 py-0.5 rounded bg-[#272727]">
                      {step.number}
                    </span>
                    <span
                      className={`caption-4 ${
                        isCurrent ? 'text-[#10B981]' : 'text-[#666666]'
                      }`}
                    >
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="title-2 text-[#FFFFFF] mb-2 font-semibold">
                    {step.title}
                  </h3>

                  <p className="body-5 text-[#9B9B9B]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column: Interactive UI Visual Simulation for Active Step */}
          <div className="lg:col-span-7 bg-[#1F1F1F] border border-[#272727] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl min-h-[420px]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#272727] mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#272727] flex items-center justify-center">
                    {steps[activeStep].icon}
                  </div>
                  <div>
                    <span className="title-4 text-[#FFFFFF] block">
                      {steps[activeStep].preview.tag}
                    </span>
                    <span className="caption-2 text-[#9B9B9B]">
                      System status overview
                    </span>
                  </div>
                </div>
                <div className="caption-3 px-2.5 py-1 rounded-full bg-[#10B981]/15 text-[#10B981] font-mono">
                  {steps[activeStep].preview.status}
                </div>
              </div>

              {/* Step Checklist Simulation */}
              <div className="space-y-3 mb-8">
                {steps[activeStep].preview.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#272727]/70 border border-[#313131]"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center text-[#000000] shrink-0">
                      <Check size={12} weight="bold" />
                    </div>
                    <span className="body-4 text-[#FFFFFF]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="pt-6 border-t border-[#272727] flex flex-wrap items-center justify-between gap-4">
              <span className="caption-2 text-[#9B9B9B]">
                Step {activeStep + 1} of 3 in guided setup
              </span>
              <button
                type="button"
                onClick={onOpenTrialModal}
                className="button-sm bg-[#FFFFFF] text-[#000000] hover:bg-[#9B9B9B] py-2 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <span>Try this with your properties</span>
                <ArrowRight size={14} weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

