import React, { useEffect, useRef } from 'react';

const IMAGES = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif"
];

// Row 1: first 11 images
const ROW1 = IMAGES.slice(0, 11);
const ROW1_TRIPLED = [...ROW1, ...ROW1, ...ROW1];

// Row 2: remaining 10 images
const ROW2 = IMAGES.slice(11);
const ROW2_TRIPLED = [...ROW2, ...ROW2, ...ROW2];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !row1Ref.current || !row2Ref.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;

      // Scroll offset calculation
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      row1Ref.current.style.transform = `translate3d(${offset - 200}px, 0, 0)`;
      row2Ref.current.style.transform = `translate3d(${-(offset - 200)}px, 0, 0)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run initially to calculate correct state
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 md:gap-5"
    >
      {/* Row 1: Moves Right */}
      <div className="w-full overflow-hidden flex whitespace-nowrap">
        <div 
          ref={row1Ref}
          className="flex gap-3 will-change-transform duration-75 ease-out"
          style={{ transform: 'translate3d(0px, 0, 0)' }}
        >
          {ROW1_TRIPLED.map((url, index) => (
            <div 
              key={`row1-${index}`} 
              className="flex-shrink-0 w-[260px] h-[170px] sm:w-[340px] sm:h-[220px] md:w-[420px] md:h-[270px] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800"
            >
              <img
                src={url}
                alt={`Creative render ${index + 1}`}
                className="w-full h-full object-cover select-none"
                loading="lazy"
                draggable="false"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Moves Left */}
      <div className="w-full overflow-hidden flex whitespace-nowrap">
        <div 
          ref={row2Ref}
          className="flex gap-3 will-change-transform duration-75 ease-out"
          style={{ transform: 'translate3d(0px, 0, 0)' }}
        >
          {ROW2_TRIPLED.map((url, index) => (
            <div 
              key={`row2-${index}`} 
              className="flex-shrink-0 w-[260px] h-[170px] sm:w-[340px] sm:h-[220px] md:w-[420px] md:h-[270px] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800"
            >
              <img
                src={url}
                alt={`Creative render ${index + 1}`}
                className="w-full h-full object-cover select-none"
                loading="lazy"
                draggable="false"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
