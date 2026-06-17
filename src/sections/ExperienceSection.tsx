import React from 'react';
import { Briefcase } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Agentic AI Intern",
    company: "AI Systems Lab",
    duration: "2025 - Present",
    description: "Worked on AI-powered applications and frontend development. Collaborated with team members to build user interfaces, integrate AI features, and contribute to project development."
  },
  {
    role: "MERN Stack Intern",
    company: "Better Tomorrow",
    duration: "2024 - 2025",
    description: "Worked with MongoDB, Express.js, React.js, and Node.js to build full-stack web applications, develop APIs, and integrate databases."
  }
];

export const ExperienceSection: React.FC = () => {
  return (
    <section 
      id="experience" 
      className="relative min-h-screen bg-[#0C0C0C] text-textSoft dark:text-[#D7E2EA] py-20 px-5 sm:px-8 md:px-10 z-20 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="max-w-5xl w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-16 sm:mb-20">
            Experience
          </h2>
        </FadeIn>

        {/* Timeline Container */}
        <div className="relative mt-8 md:mt-12 flex flex-col items-center">
          {/* Vertical Central Line */}
          <div className="absolute left-[30px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#B600A8]/50 via-[#7621B0]/50 to-transparent" />

          <div className="w-full flex flex-col gap-12 md:gap-16">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index}
                  className="relative flex flex-col md:flex-row items-stretch w-full"
                >
                  {/* Timeline Bullet Node */}
                  <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-4 w-[22px] h-[22px] rounded-full bg-[#0C0C0C] border-4 border-purple-500 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]" />

                  {/* Left Column (Desktop) */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-0 md:pr-12 flex justify-end ${isEven ? 'md:order-1' : 'md:order-2 md:justify-start md:pl-12'}`}>
                    {isEven && (
                      <FadeIn 
                        delay={0.1} 
                        x={-40} 
                        y={0} 
                        className="w-full max-w-md text-left md:text-right"
                      >
                        <div className="bg-[#121212] border border-[#232323] hover:border-[#D7E2EA]/30 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:shadow-[0_15px_30px_rgba(182,0,168,0.05)] relative group light:bg-white light:border-gray-200 light:shadow-sm">
                          <div className="flex items-center md:justify-end gap-3 mb-2 text-purple-400">
                            <Briefcase className="w-4 h-4" />
                            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase">{exp.duration}</span>
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold uppercase text-white dark:text-[#D7E2EA] group-hover:text-purple-300 transition-colors duration-300 light:text-neutral-800">
                            {exp.role}
                          </h3>
                          <h4 className="text-sm font-medium text-neutral-400 uppercase tracking-wide mb-4 light:text-neutral-500">
                            {exp.company}
                          </h4>
                          <p className="text-xs sm:text-sm font-light leading-relaxed text-neutral-400 dark:text-[#D7E2EA]/85 light:text-neutral-600">
                            {exp.description}
                          </p>
                        </div>
                      </FadeIn>
                    )}
                  </div>

                  {/* Right Column (Desktop) */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-12 flex justify-start ${isEven ? 'md:order-2' : 'md:order-1 md:justify-end md:pr-12 md:pl-0'}`}>
                    {!isEven && (
                      <FadeIn 
                        delay={0.15} 
                        x={40} 
                        y={0} 
                        className="w-full max-w-md text-left"
                      >
                        <div className="bg-[#121212] border border-[#232323] hover:border-[#D7E2EA]/30 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:shadow-[0_15px_30px_rgba(118,33,176,0.05)] relative group light:bg-white light:border-gray-200 light:shadow-sm">
                          <div className="flex items-center gap-3 mb-2 text-blue-400">
                            <Briefcase className="w-4 h-4" />
                            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase">{exp.duration}</span>
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold uppercase text-white dark:text-[#D7E2EA] group-hover:text-blue-300 transition-colors duration-300 light:text-neutral-800">
                            {exp.role}
                          </h3>
                          <h4 className="text-sm font-medium text-neutral-400 uppercase tracking-wide mb-4 light:text-neutral-500">
                            {exp.company}
                          </h4>
                          <p className="text-xs sm:text-sm font-light leading-relaxed text-neutral-400 dark:text-[#D7E2EA]/85 light:text-neutral-600">
                            {exp.description}
                          </p>
                        </div>
                      </FadeIn>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
