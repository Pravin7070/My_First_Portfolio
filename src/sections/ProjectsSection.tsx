import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import portfolioImg from '../assets/portfolio_mockup.png';
import tutorImg from '../assets/tutor_mockup.png';
import trafficImg from '../assets/traffic_mockup.png';

interface ProjectData {
  number: string;
  name: string;
  category: string;
  liveUrl: string;
  githubUrl: string;
  description: string;
  col1_img1: string;
  col1_img2: string;
  col2_img: string;
}

const PROJECTS: ProjectData[] = [
  {
    number: "01",
    name: "Self-Updating Portfolio",
    category: "Personal Project",
    liveUrl: "https://your-portfolio-url.com",
    githubUrl: "https://github.com/Pravin7070/self-updating-portfolio",
    description: "A dynamic portfolio platform that automatically updates project information, skills, GitHub activity, and achievements without manual intervention. Built with modern web technologies and API integrations, the system ensures that the portfolio always reflects the latest professional accomplishments and development progress.",
    col1_img1: portfolioImg,
    col1_img2: portfolioImg,
    col2_img: portfolioImg,
  },
  {
    number: "02",
    name: "Peer Tutor Matchmaker",
    category: "Academic / Full Stack Project",
    liveUrl: "https://your-peer-tutor-app.com",
    githubUrl: "https://github.com/Pravin7070/peer-tutor-matchmaker",
    description: "A full-stack tutoring platform that connects students with qualified tutors based on subjects, availability, and learning preferences. The system provides tutor discovery, session scheduling, booking management, and secure user authentication through a scalable backend architecture.",
    col1_img1: tutorImg,
    col1_img2: tutorImg,
    col2_img: tutorImg,
  },
  {
    number: "03",
    name: "Smart Traffic Management",
    category: "Research / AI Project",
    liveUrl: "#",
    githubUrl: "https://github.com/Pravin7070/smart-traffic-management",
    description: "An AI-powered traffic management solution designed to optimize urban transportation systems. The platform leverages computer vision, real-time vehicle detection, adaptive traffic signal control, emergency vehicle prioritization, and predictive analytics to reduce congestion, improve traffic flow, and enhance road safety.",
    col1_img1: trafficImg,
    col1_img2: trafficImg,
    col2_img: trafficImg,
  }
];

interface ProjectCardProps {
  index: number;
  project: ProjectData;
  total: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ index, project, total }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Track scroll of this card's container to scale it down slightly as we scroll past it
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start']
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.85]);

  return (
    <div 
      ref={cardRef} 
      className="h-[85vh] min-h-[500px] sm:min-h-[600px] flex items-center justify-center sticky"
      style={{ top: `${96 + index * 28}px` }}
    >
      <motion.div
        style={{ scale, opacity }}
        className="w-full max-w-5xl rounded-[30px] sm:rounded-[40px] md:rounded-[50px] border-2 border-textSoft dark:border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between h-full shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
      >
        {/* Top Row: Info and Live link */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-textSoft/10 dark:border-[#D7E2EA]/10 pb-4 sm:pb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="font-black text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] text-textSoft dark:text-[#D7E2EA] leading-none select-none">
              {project.number}
            </div>
            <div>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-purple-400">
                {project.category}
              </span>
              <h3 className="font-bold uppercase text-textSoft dark:text-[#D7E2EA] text-[1.1rem] sm:text-[1.5rem] md:text-[1.8rem] leading-tight mt-0.5">
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {project.liveUrl !== '#' && (
              <LiveProjectButton 
                label="Live Project" 
                onClick={() => window.open(project.liveUrl, '_blank')}
                className="flex-grow sm:flex-grow-0"
              />
            )}
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-neutral-900 border-2 border-textSoft/30 dark:border-[#D7E2EA]/30 text-textSoft dark:text-[#D7E2EA] hover:bg-[#D7E2EA]/15 rounded-full transition-all duration-200"
              title="View Source on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Middle Row: Description */}
        <div className="py-3 sm:py-4 md:py-5 flex-grow overflow-y-auto no-scrollbar">
          <p className="font-light text-textSoft/75 dark:text-[#D7E2EA]/75 leading-relaxed text-xs sm:text-sm md:text-base">
            {project.description}
          </p>
        </div>

        {/* Bottom Row: 2-Column Image Grid */}
        <div className="grid grid-cols-10 gap-3 md:gap-4 h-[42%] sm:h-[48%] md:h-[52%]">
          {/* Left Column (40% width) - 2 Stacked Images */}
          <div className="col-span-4 flex flex-col gap-3 md:gap-4 h-full">
            <div 
              className="w-full rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden border border-textSoft/10 dark:border-[#D7E2EA]/10"
              style={{ height: 'clamp(100px, 13vw, 180px)' }}
            >
              <img 
                src={project.col1_img1} 
                alt={`${project.name} UI detail`} 
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div 
              className="w-full flex-grow rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden border border-textSoft/10 dark:border-[#D7E2EA]/10"
            >
              <img 
                src={project.col1_img2} 
                alt={`${project.name} UI panel`} 
                className="w-full h-full object-cover object-bottom hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Column (60% width) - 1 Tall Image */}
          <div className="col-span-6 h-full">
            <div className="w-full h-full rounded-[25px] sm:rounded-[35px] md:rounded-[50px] overflow-hidden border border-textSoft/10 dark:border-[#D7E2EA]/10">
              <img 
                src={project.col2_img} 
                alt={`${project.name} Full Layout`} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section 
      id="projects" 
      className="relative bg-[#0C0C0C] text-textSoft dark:text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 pb-40 z-20 -mt-10 sm:-mt-12 md:-mt-14"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-12 sm:mb-16">
            Project
          </h2>
        </FadeIn>

        {/* Stacking Cards Container */}
        <div className="w-full flex flex-col gap-2 relative mt-4">
          {PROJECTS.map((project, index) => (
            <ProjectCard 
              key={project.number} 
              index={index} 
              project={project} 
              total={PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
