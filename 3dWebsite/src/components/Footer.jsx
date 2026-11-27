import React from 'react';
import { Buildings, ArrowUpRight } from '@phosphor-icons/react';

export default function Footer({ onOpen404, onOpenTrialModal }) {
  return (
    <footer className="w-full bg-[#181818] border-t border-[#272727] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-[#272727]">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#272727] border border-[#313131] flex items-center justify-center text-[#FFFFFF]">
                <Buildings size={18} weight="fill" />
              </div>
              <span className="title-3 font-semibold text-[#FFFFFF]">TenancyOS</span>
            </div>
            <p className="body-5 text-[#9B9B9B] max-w-sm mb-6">
              Automated property management platform built for modern residential landlords and property managers managing 10 to 500 units.
            </p>
            <div className="flex items-center gap-2 text-[#9B9B9B] caption-3">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span>All systems operating normally</span>
            </div>
          </div>

          {/* Product links */}
          <div>
            <h4 className="title-4 text-[#FFFFFF] mb-4">Product</h4>
            <ul className="space-y-2.5 list-none p-0 m-0 caption-1 text-[#9B9B9B]">
              <li>
                <a href="#overview" className="hover:text-[#FFFFFF] transition-base">
                  Rent collection
                </a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-[#FFFFFF] transition-base">
                  Maintenance dispatch
                </a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-[#FFFFFF] transition-base">
                  Tenant messaging
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#FFFFFF] transition-base">
                  Schedule E reports
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTrialModal}
                  className="hover:text-[#FFFFFF] transition-base text-left p-0 bg-transparent cursor-pointer"
                >
                  Start free trial
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="title-4 text-[#FFFFFF] mb-4">Resources</h4>
            <ul className="space-y-2.5 list-none p-0 m-0 caption-1 text-[#9B9B9B]">
              <li>
                <a href="#faq" className="hover:text-[#FFFFFF] transition-base">
                  Landlord knowledge base
                </a>
              </li>
              <li>
                <a href="#interactive-demo" className="hover:text-[#FFFFFF] transition-base">
                  Live portfolio demo
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpen404}
                  className="hover:text-[#FFFFFF] transition-base text-left p-0 bg-transparent cursor-pointer flex items-center gap-1"
                >
                  <span>404 error page</span>
                  <ArrowUpRight size={12} weight="bold" />
                </button>
              </li>
              <li>
                <a href="mailto:support@tenancyos.com" className="hover:text-[#FFFFFF] transition-base">
                  Customer support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="title-4 text-[#FFFFFF] mb-4">Legal</h4>
            <ul className="space-y-2.5 list-none p-0 m-0 caption-1 text-[#9B9B9B]">
              <li>
                <a href="#terms" className="hover:text-[#FFFFFF] transition-base">
                  Terms of service
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-[#FFFFFF] transition-base">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-[#FFFFFF] transition-base">
                  Security disclosures
                </a>
              </li>
              <li>
                <a href="#cookies" className="hover:text-[#FFFFFF] transition-base">
                  Cookie settings
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 caption-2 text-[#666666]">
          <p>© 2026 TenancyOS Technologies Inc. All rights reserved.</p>
          <p>Built with precision for residential property managers.</p>
        </div>
      </div>
    </footer>
  );
}

