import React, { useState, useEffect } from 'react';
import { Buildings, List, X, ArrowRight, ShieldCheck } from '@phosphor-icons/react';

export default function Navbar({ onOpenTrialModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Benefits', href: '#benefits' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      const sections = ['faq', 'testimonials', 'how-it-works', 'benefits', 'overview'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      {/* B10: Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FFFFFF] focus:text-[#000000] focus:rounded-md focus:shadow-lg button-sm"
      >
        Skip to content
      </a>

      {/* B7: Floating compact bar off the top edge */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 flex justify-center pointer-events-none">
        <nav
          aria-label="Main Navigation"
          className="pointer-events-auto w-full max-w-5xl bg-[#1F1F1F]/90 backdrop-blur-md border border-[#272727] rounded-full px-4 py-2 flex items-center justify-between shadow-lg"
        >
          {/* Brand Logo */}
          <a
            href="#overview"
            className="flex items-center gap-2.5 text-[#FFFFFF] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white rounded-full pr-2"
          >
            <div className="w-8 h-8 rounded-full bg-[#272727] border border-[#313131] flex items-center justify-center text-[#FFFFFF]">
              <Buildings size={18} weight="fill" />
            </div>
            <span className="title-3 font-semibold tracking-tight text-[#FFFFFF]">
              TenancyOS
            </span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`title-4 px-3 py-1.5 rounded-full transition-color-base ${
                      isActive
                        ? 'text-[#FFFFFF] bg-[#272727]'
                        : 'text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#272727]/50'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Action CTAs */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenTrialModal}
              className="button-sm bg-[#FFFFFF] text-[#000000] hover:bg-[#9B9B9B] active:scale-[0.98] py-2 px-3 rounded-full transition-base flex items-center gap-1.5 cursor-pointer"
            >
              <span>Start 14 day trial</span>
              <ArrowRight size={14} weight="bold" />
            </button>

            {/* Mobile menu toggle button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden w-8 h-8 rounded-full bg-[#272727] border border-[#313131] flex items-center justify-center text-[#FFFFFF] hover:bg-[#313131] active:scale-[0.98] transition-base cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X size={18} weight="bold" />
              ) : (
                <List size={18} weight="bold" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* B7: Mobile menu full height panel */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 md:hidden bg-[#181818]/95 backdrop-blur-xl flex flex-col justify-between p-6 animate-in fade-in duration-300"
        >
          <div className="flex items-center justify-between pb-6 border-b border-[#272727]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#272727] border border-[#313131] flex items-center justify-center text-[#FFFFFF]">
                <Buildings size={18} weight="fill" />
              </div>
              <span className="title-3 font-semibold text-[#FFFFFF]">TenancyOS</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full bg-[#272727] border border-[#313131] flex items-center justify-center text-[#FFFFFF] cursor-pointer"
            >
              <X size={20} weight="bold" />
            </button>
          </div>

          {/* Stepped Link Entrance per B7 */}
          <ul className="flex flex-col gap-4 py-8 list-none m-0 p-0">
            {navLinks.map((link, idx) => (
              <li
                key={link.href}
                style={{
                  animation: `slideUpFadeIn 400ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 60}ms forwards`,
                }}
              >
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="heading-5 block text-[#9B9B9B] hover:text-[#FFFFFF] py-2 transition-color-base"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-6 border-t border-[#272727] flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              className="button-md w-full bg-[#FFFFFF] text-[#000000] py-2 px-3 rounded-xl flex items-center justify-center gap-2"
            >
              <span>Start 14 day free trial</span>
              <ArrowRight size={16} weight="bold" />
            </button>
            <p className="caption-2 text-center text-[#9B9B9B]">
              No credit card required · Instant setup in four minutes
            </p>
          </div>
        </div>
      )}
    </>
  );
}

