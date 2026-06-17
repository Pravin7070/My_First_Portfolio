import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';
import { ThemeToggle } from '../components/ThemeToggle';


export const HeroSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen min-h-[600px] flex flex-col justify-between overflow-hidden main-wrapper">
      {/* 1. Navbar */}
      <FadeIn as="nav" delay={0} y={-20} className="w-full flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8 z-30">
        <div className="text-xl md:text-2xl font-black uppercase tracking-wider text-textSoft dark:text-[#D7E2EA] cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Pravin B.
        </div>
        <div className="flex items-center gap-6 md:gap-10">
          <ul className="flex items-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm md:text-lg lg:text-[1.2rem] font-medium uppercase tracking-wider text-textSoft dark:text-[#D7E2EA]/90">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <li key={item}>
                <button
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="hover:opacity-75 transition-opacity duration-200 cursor-pointer"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </FadeIn>



      {/* 3. Hero Heading */}
      <div className="w-full flex flex-col justify-center px-6 md:px-10 mt-12 sm:mt-16 md:mt-24 z-20 pointer-events-none">
        <div className="overflow-hidden py-2">
          <FadeIn
            as="h1"
            delay={0.15}
            y={40}
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[14vw]"
          >
            Hi, I&apos;m Pravin
          </FadeIn>
        </div>
      </div>

      {/* 4. Bottom Bar */}
      <div className="w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20">
        {/* Left text */}
        <FadeIn
          delay={0.35}
          y={20}
          className="max-w-[160px] sm:max-w-[220px] md:max-w-[320px] lg:max-w-[420px]"
        >
          <p className="text-textSoft dark:text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[0.65rem] sm:text-[0.8rem] md:text-sm lg:text-base">
            Building intelligent AI agents and scalable web applications that transform ideas into impactful solutions.
          </p>
        </FadeIn>

        {/* Right Contact button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton
            label="Hire Me"
            onClick={() => scrollToSection('contact')}
          />
        </FadeIn>
      </div>
    </section>
  );
};
