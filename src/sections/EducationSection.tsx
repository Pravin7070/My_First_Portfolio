import React from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

export const EducationSection: React.FC = () => {
  // SVG circular properties for CGPA gauge
  const cgpa = 8.2;
  const maxCgpa = 10.0;
  const percentage = (cgpa / maxCgpa) * 100;
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <section 
      id="education" 
      className="relative min-h-[80vh] bg-[#0C0C0C] text-textSoft dark:text-[#D7E2EA] py-20 px-5 sm:px-8 md:px-10 z-20 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="max-w-4xl w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-16">
            Education
          </h2>
        </FadeIn>

        {/* Education Display Card */}
        <FadeIn delay={0.2} y={30} className="w-full">
          <div className="bg-[#121212] border-2 border-[#232323] hover:border-[#D7E2EA]/30 rounded-[35px] p-6 sm:p-10 md:p-12 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(182,0,168,0.08)] flex flex-col md:flex-row justify-between items-start md:items-center gap-8 group light:bg-white light:border-gray-200 light:shadow-sm">
            
            {/* Left Column: Degree & Institution */}
            <div className="flex-grow flex items-start gap-4 sm:gap-6">
              <div className="p-4 bg-neutral-900 group-hover:bg-neutral-800 rounded-3xl border border-neutral-800 transition-colors duration-300 flex-shrink-0 text-purple-400 light:bg-gray-50 light:border-gray-200">
                <GraduationCap className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-semibold tracking-widest uppercase rounded-full bg-purple-500/10 text-purple-400 mb-4">
                  Undergraduate
                </span>
                <h3 className="font-bold uppercase text-white dark:text-[#D7E2EA] text-[1.4rem] sm:text-[1.8rem] md:text-[2.2rem] leading-none mb-2 group-hover:text-white dark:group-hover:text-white transition-colors duration-300 light:text-neutral-800">
                  Sri Eshwar College of Engineering
                </h3>
                <p className="font-medium text-textSoft dark:text-[#D7E2EA]/90 text-sm sm:text-base md:text-lg mb-4 light:text-neutral-600">
                  B.Tech &bull; Artificial Intelligence and Data Science
                </p>
                
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-400 dark:text-[#D7E2EA]/70 light:text-neutral-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-neutral-500" />
                    <span>2024 &ndash; 2028</span>
                  </div>
                  <div className="hidden sm:block text-neutral-600">|</div>
                  <div className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-neutral-500" />
                    <span>Active Student</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: CGPA circular progress gauge */}
            <div className="flex flex-row md:flex-col items-center gap-4 border-t border-neutral-800/80 md:border-t-0 md:border-l border-neutral-800/80 pt-6 md:pt-0 md:pl-10 w-full md:w-auto flex-shrink-0 justify-center light:border-gray-200">
              <div className="relative w-[130px] h-[130px]">
                {/* SVG circular track */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="65"
                    cy="65"
                    r={radius}
                    className="stroke-neutral-800 light:stroke-gray-100 fill-none"
                    strokeWidth="10"
                  />
                  <circle
                    cx="65"
                    cy="65"
                    r={radius}
                    className="stroke-purple-500 fill-none transition-all duration-1000 ease-out"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>
                {/* Text overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                  <span className="text-2xl font-black text-white dark:text-[#D7E2EA] light:text-black">
                    {cgpa}
                  </span>
                  <span className="text-[0.65rem] text-neutral-500 uppercase tracking-widest mt-1">
                    of {maxCgpa} CGPA
                  </span>
                </div>
              </div>
              <div className="text-left md:text-center">
                <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-1">
                  Academic Standing
                </h4>
                <p className="text-xs text-neutral-400 dark:text-[#D7E2EA]/80 font-light light:text-neutral-600">
                  Calculated up to 3rd Semester
                </p>
              </div>
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  );
};
