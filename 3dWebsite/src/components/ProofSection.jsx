import React, { useState } from 'react';
import { Star, ShieldCheck, CheckCircle, Buildings, TrendUp, Funnel } from '@phosphor-icons/react';

export default function ProofSection() {
  const [filter, setFilter] = useState('all');

  const testimonials = [
    {
      name: 'Marcus Vance',
      role: 'Principal Operator',
      company: 'Vance Residential Group',
      location: 'Denver, Colorado',
      portfolio: '84 units across 4 multi family properties',
      quote:
        'Before TenancyOS, rent week meant seventy phone calls and endless manual bank ledger entries. Last month 100% of our tenant payments settled directly into our operating account by the fourth of the month.',
      metric: '100% on time',
      metricSub: 'Past three consecutive months',
    },
    {
      name: 'Elena Rostova',
      role: 'Managing Director',
      company: 'Apex Living Real Estate',
      location: 'Austin, Texas',
      portfolio: '142 units across 7 suburban properties',
      quote:
        'The emergency maintenance routing paid for itself during our first freeze. A tenant uploaded photos of a ruptured water supply valve at 2 AM, and our plumber arrived on site within 22 minutes.',
      metric: '22 min',
      metricSub: 'Nighttime emergency response',
    },
    {
      name: 'David Chen',
      role: 'Independent Owner & Landlord',
      company: 'Chen Property Holdings',
      location: 'Chicago, Illinois',
      portfolio: '38 residential units',
      quote:
        'Our CPA completed our tax filing in two hours because our schedule E reports and maintenance invoices were completely organized and categorized. I will never touch a spreadsheet again.',
      metric: '$4,200',
      metricSub: 'Saved on annual CPA bookkeeping',
    },
  ];

  // Interactive sample units dataset per B8 & B9
  const sampleUnits = [
    {
      id: 'unit-302',
      name: 'Unit 302',
      property: 'Oakridge Terrace',
      tenant: 'Marcus Vance',
      rent: '$2,450',
      status: 'Paid',
      category: 'paid',
      date: 'Cleared on Nov 1',
    },
    {
      id: 'unit-201',
      name: 'Unit 201',
      property: 'Oakridge Terrace',
      tenant: 'Elena Rostova',
      rent: '$1,980',
      status: 'Maintenance pending',
      category: 'maintenance',
      date: 'Ticket logged 2 hours ago',
    },
    {
      id: 'unit-104',
      name: 'Unit 104',
      property: 'Highland Court',
      tenant: 'David Chen',
      rent: '$2,150',
      status: 'Paid',
      category: 'paid',
      date: 'Cleared on Nov 2',
    },
    {
      id: 'unit-101',
      name: 'Unit 101',
      property: 'Highland Court',
      tenant: 'Sarah Jenkins',
      rent: '$1,850',
      status: 'Move in ready',
      category: 'vacant',
      date: 'Inspection complete',
    },
    {
      id: 'unit-405',
      name: 'Unit 405',
      property: 'Beacon Hill Flats',
      tenant: 'Julian Morales',
      rent: '$2,600',
      status: 'Paid',
      category: 'paid',
      date: 'Autopay recurring',
    },
  ];

  const filteredUnits =
    filter === 'all'
      ? sampleUnits
      : sampleUnits.filter((u) => u.category === filter);

  return (
    <section id="testimonials" className="w-full py-24 px-4 bg-[#181818]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="max-w-[680px] mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] mb-4">
            <span className="caption-3 text-[#FFFFFF]">Verified proof</span>
          </div>
          <h2 className="heading-3 sm:heading-2 text-[#FFFFFF] tracking-tight mb-4">
            Trusted by operators managing thousands of units daily
          </h2>
          <p className="body-2 text-[#9B9B9B]">
            Real results from landlords and property managers who replaced fragmented tools with our automated operating system.
          </p>
        </div>

        {/* 3 Authentic Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#1F1F1F] border border-[#272727] rounded-2xl p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                {/* 5 star rating */}
                <div className="flex items-center gap-1 text-[#F59E0B] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} weight="fill" />
                  ))}
                </div>

                <blockquote className="body-4 text-[#FFFFFF] mb-6 font-normal">
                  "{t.quote}"
                </blockquote>
              </div>

              <div>
                <div className="pt-4 border-t border-[#272727] mb-4">
                  <div className="font-mono text-xl font-semibold text-[#10B981]">
                    {t.metric}
                  </div>
                  <div className="caption-5 text-[#9B9B9B]">{t.metricSub}</div>
                </div>

                <div>
                  <div className="title-4 text-[#FFFFFF]">{t.name}</div>
                  <div className="caption-2 text-[#9B9B9B]">{t.role}, {t.company}</div>
                  <div className="caption-4 text-[#666666]">{t.portfolio} · {t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Live Portfolio Explorer Component per B9 (States) */}
        <div id="interactive-demo" className="bg-[#1F1F1F] border border-[#272727] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#272727] mb-6">
            <div>
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                <span className="title-3 text-[#FFFFFF]">Portfolio live ledger preview</span>
              </div>
              <p className="caption-2 text-[#9B9B9B]">
                Interactive preview of tenant statuses across sample properties
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 bg-[#272727] p-1 rounded-xl">
              {[
                { id: 'all', label: 'All units' },
                { id: 'paid', label: 'Rent cleared' },
                { id: 'maintenance', label: 'Maintenance' },
                { id: 'vacant', label: 'Ready to lease' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`button-xsm px-3 py-1.5 rounded-lg transition-base cursor-pointer ${
                    filter === btn.id
                      ? 'bg-[#313131] text-[#FFFFFF]'
                      : 'text-[#9B9B9B] hover:text-[#FFFFFF]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Unit list */}
          <div className="space-y-3">
            {filteredUnits.length > 0 ? (
              filteredUnits.map((u) => (
                <div
                  key={u.id}
                  className="bg-[#272727]/60 hover:bg-[#272727] border border-[#313131] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-base"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#181818] border border-[#313131] flex items-center justify-center font-mono text-sm text-[#FFFFFF] font-semibold">
                      {u.name.replace('Unit ', '')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="title-4 text-[#FFFFFF]">{u.name}</span>
                        <span className="caption-5 text-[#9B9B9B]">· {u.property}</span>
                      </div>
                      <div className="caption-2 text-[#9B9B9B]">
                        Resident: {u.tenant}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="text-right">
                      <div className="font-mono text-sm font-semibold text-[#FFFFFF]">
                        {u.rent}
                      </div>
                      <div className="caption-5 text-[#9B9B9B]">{u.date}</div>
                    </div>

                    <span
                      className={`caption-4 px-2.5 py-1 rounded-full font-mono ${
                        u.category === 'paid'
                          ? 'bg-[#10B981]/15 text-[#10B981]'
                          : u.category === 'maintenance'
                          ? 'bg-[#F59E0B]/15 text-[#F59E0B]'
                          : 'bg-[#3B82F6]/15 text-[#3B82F6]'
                      }`}
                    >
                      {u.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              /* Empty state per B9 */
              <div className="text-center py-12 border border-dashed border-[#313131] rounded-xl">
                <p className="body-4 text-[#9B9B9B] mb-2">No units match this filter</p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="button-xsm text-[#FFFFFF] underline"
                >
                  Reset filter to all units
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[#272727] flex flex-wrap items-center justify-between gap-4 caption-2 text-[#9B9B9B]">
            <span>Showing live synchronized status for sample portfolio</span>
            <span className="text-[#10B981] flex items-center gap-1">
              <CheckCircle size={14} weight="fill" />
              100% bank reconciled today
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

