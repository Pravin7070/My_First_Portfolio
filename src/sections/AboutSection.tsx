import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';
import { Magnet } from '../components/Magnet';

export const AboutSection: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const bioText = "I am a Computer Science student and aspiring Agentic AI Engineer passionate about building intelligent systems and scalable web applications. I enjoy combining artificial intelligence with full-stack development to create innovative solutions that solve real-world problems and deliver meaningful user experiences.";

  return (
    <section 
      id="about" 
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] text-textSoft dark:text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* Absolute Corner Decorative Images wrapped in Magnet + FadeIn */}
      
      {/* Top Left: Moon */}
      <FadeIn 
        delay={0.1} 
        x={-80} 
        y={0} 
        duration={0.9} 
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10"
      >
        <Magnet padding={80} strength={4}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" 
            alt="3D Moon Icon" 
            className="w-[90px] sm:w-[130px] md:w-[170px] lg:w-[210px] h-auto object-contain animate-spin-slow select-none pointer-events-none filter drop-shadow-[0_10px_30px_rgba(255,255,255,0.05)]"
          />
        </Magnet>
      </FadeIn>

      {/* Bottom Left: 3D Object */}
      <FadeIn 
        delay={0.25} 
        x={-80} 
        y={0} 
        duration={0.9} 
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10"
      >
        <Magnet padding={80} strength={4}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" 
            alt="3D Starry Object" 
            className="w-[80px] sm:w-[110px] md:w-[140px] lg:w-[180px] h-auto object-contain animate-bounce select-none pointer-events-none filter drop-shadow-[0_10px_30px_rgba(255,255,255,0.05)]"
            style={{ animationDuration: '4s' }}
          />
        </Magnet>
      </FadeIn>

      {/* Top Right: Lego */}
      <FadeIn 
        delay={0.15} 
        x={80} 
        y={0} 
        duration={0.9} 
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10"
      >
        <Magnet padding={80} strength={4}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" 
            alt="3D Lego Icon" 
            className="w-[90px] sm:w-[130px] md:w-[170px] lg:w-[210px] h-auto object-contain animate-pulse select-none pointer-events-none filter drop-shadow-[0_10px_30px_rgba(255,255,255,0.05)]"
            style={{ animationDuration: '3s' }}
          />
        </Magnet>
      </FadeIn>

      {/* Bottom Right: 3D Group */}
      <FadeIn 
        delay={0.3} 
        x={80} 
        y={0} 
        duration={0.9} 
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10"
      >
        <Magnet padding={80} strength={4}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" 
            alt="3D Group Icon" 
            className="w-[100px] sm:w-[130px] md:w-[170px] lg:w-[220px] h-auto object-contain select-none pointer-events-none filter drop-shadow-[0_10px_30px_rgba(255,255,255,0.05)]"
          />
        </Magnet>
      </FadeIn>

      {/* Content Container */}
      <div className="flex flex-col items-center justify-center max-w-4xl text-center z-20">
        {/* Title */}
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-10 sm:mb-14 md:mb-16">
            About me
          </h2>
        </FadeIn>

        {/* Scroll Reveal Bio Paragraph */}
        <div className="max-w-[560px] mb-16 sm:mb-20 md:mb-24 px-4">
          <AnimatedText 
            text={bioText} 
            className="font-medium text-center leading-relaxed text-textSoft dark:text-[#D7E2EA] text-[0.95rem] sm:text-[1.1rem] md:text-xl lg:text-[1.35rem]"
          />
        </div>

        {/* Contact CTA Button */}
        <FadeIn delay={0.2} y={20}>
          <ContactButton 
            label="Hire Me" 
            onClick={scrollToContact} 
          />
        </FadeIn>
      </div>
    </section>
  );
};
