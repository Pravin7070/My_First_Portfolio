import React, { useEffect, useRef } from 'react';
import eventAxios from '../assets/event_axios.jpg';
import eventClassroom from '../assets/event_classroom.jpg';
import eventDiscussion from '../assets/event_discussion.jpg';
import eventPresentation from '../assets/event_presentation.png';

const ROW1 = [eventAxios, eventClassroom, eventDiscussion, eventPresentation, eventAxios, eventClassroom];
const ROW2 = [eventDiscussion, eventPresentation, eventAxios, eventClassroom, eventDiscussion, eventPresentation];

const ROW1_TRIPLED = [...ROW1, ...ROW1, ...ROW1];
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
