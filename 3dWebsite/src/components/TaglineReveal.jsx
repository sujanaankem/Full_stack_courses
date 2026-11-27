import React, { useEffect, useRef, useState } from 'react';

export default function TaglineReveal() {
  const containerRef = useRef(null);
  const [activeWordIndex, setActiveWordIndex] = useState(-1);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Mandatory copy: minimum 2 lines, outcome driven, NO HYPHENS per B1
  const line1Words = ['Every', 'tenant', 'issue', 'resolved', 'before', 'it', 'becomes', 'an', 'emergency.'];
  const line2Words = ['Every', 'dollar', 'accounted', 'for', 'before', 'the', 'month', 'begins.'];
  const allWords = [...line1Words, ...line2Words];

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(isReduced);
    if (isReduced) {
      setActiveWordIndex(allWords.length);
      return;
    }

    const element = containerRef.current;
    if (!element) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!element) return;
          const rect = element.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          // Trigger range: starts when top is at 75% of viewport, finishes when top is at 30%
          const start = windowHeight * 0.75;
          const end = windowHeight * 0.3;
          const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);

          const indexToActivate = Math.floor(progress * allWords.length);
          setActiveWordIndex(indexToActivate);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [allWords.length]);

  return (
    <section
      ref={containerRef}
      className="w-full py-24 sm:py-32 bg-[#181818] border-y border-[#272727] flex items-center justify-center px-4"
    >
      <div className="max-w-[680px] mx-auto text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          <span className="caption-3 text-[#9B9B9B] uppercase tracking-wider">
            Operational philosophy
          </span>
        </div>

        {/* B11 Mandatory Animated Tagline Reveal */}
        <div className="heading-3 sm:heading-2 leading-tight">
          <p className="mb-4">
            {line1Words.map((word, idx) => {
              const isRevealed = reducedMotion || idx <= activeWordIndex;
              return (
                <span
                  key={idx}
                  className="inline-block mr-[0.3em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    color: isRevealed ? '#FFFFFF' : '#9B9B9B',
                    opacity: isRevealed ? 1 : 0.28,
                    transform: isRevealed ? 'translateY(0)' : 'translateY(4px)',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </p>

          <p>
            {line2Words.map((word, idx) => {
              const globalIdx = line1Words.length + idx;
              const isRevealed = reducedMotion || globalIdx <= activeWordIndex;
              return (
                <span
                  key={globalIdx}
                  className="inline-block mr-[0.3em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    color: isRevealed ? '#FFFFFF' : '#9B9B9B',
                    opacity: isRevealed ? 1 : 0.28,
                    transform: isRevealed ? 'translateY(0)' : 'translateY(4px)',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>

        <p className="body-3 text-[#9B9B9B] mt-8 max-w-[520px] mx-auto">
          TenancyOS unifies lease agreements, maintenance requests, and financial reporting into an automated operating system built specifically for residential landlords.
        </p>
      </div>
    </section>
  );
}

