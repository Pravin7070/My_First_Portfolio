import React, { useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Github, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import agroclaimLoginImg from '../assets/agroclaim_login.png';
import agroclaimDashboardImg from '../assets/agroclaim_dashboard.png';
import agroclaimClaimImg from '../assets/agroclaim_claim.png';
import agroclaimMoneyImg from '../assets/agroclaim_money.png';
import peertutorLoginImg from '../assets/peertutor_login.png';
import peertutorBookingImg from '../assets/peertutor_booking.png';
import peertutorListImg from '../assets/peertutor_list.png';
import trafficSimulationImg from '../assets/traffic_simulation.png';
import trafficInsightsImg from '../assets/traffic_insights.png';
import trafficEventImg from '../assets/traffic_event.png';
import trafficDashboardImg from '../assets/traffic_dashboard.png';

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
  gallery?: string[];
}

const PROJECTS: ProjectData[] = [
  {
    number: "01",
    name: "Agroclaim",
    category: "AI / Web App Project",
    liveUrl: "https://agro-claim.vercel.app/",
    githubUrl: "https://github.com/Pravin7070/AgroClaim.git",
    description: "AgroClaim is an AI-powered crop damage claim system where farmers upload details and images, and officers review them with AI-based analysis and fraud detection to ensure fast, transparent, and accurate compensation.",
    col1_img1: agroclaimClaimImg,
    col1_img2: agroclaimMoneyImg,
    col2_img: agroclaimDashboardImg,
    gallery: [
      agroclaimDashboardImg,
      agroclaimLoginImg,
      agroclaimClaimImg,
      agroclaimMoneyImg
    ]
  },
  {
    number: "02",
    name: "Peer Tutor Matchmaker",
    category: "Academic / Full Stack Project",
    liveUrl: "#",
    githubUrl: "https://github.com/Pravin7070/PeerTutorMatchmaker.git",
    description: "A full-stack tutoring platform that connects students with qualified tutors based on subjects, availability, and learning preferences. The system provides tutor discovery, session scheduling, booking management, and secure user authentication through a scalable backend architecture.",
    col1_img1: peertutorLoginImg,
    col1_img2: peertutorBookingImg,
    col2_img: peertutorListImg,
    gallery: [
      peertutorListImg,
      peertutorLoginImg,
      peertutorBookingImg
    ]
  },
  {
    number: "03",
    name: "Smart Traffic Management",
    category: "Research / AI Project",
    liveUrl: "https://smart-traffic-management-system-green.vercel.app/",
    githubUrl: "https://github.com/Pravin7070/smart_traffic_management_system.git",
    description: "An AI-powered traffic management solution designed to optimize urban transportation systems. The platform leverages computer vision, real-time vehicle detection, adaptive traffic signal control, emergency vehicle prioritization, and predictive analytics to reduce congestion, improve traffic flow, and enhance road safety.",
    col1_img1: trafficDashboardImg,
    col1_img2: trafficInsightsImg,
    col2_img: trafficSimulationImg,
    gallery: [
      trafficSimulationImg,
      trafficDashboardImg,
      trafficInsightsImg,
      trafficEventImg
    ]
  }
];

interface ProjectCardProps {
  index: number;
  project: ProjectData;
  total: number;
  progress: any;
  onImageClick: (project: ProjectData, imgIndex: number) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ index, project, total, progress, onImageClick }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const range = [index * 0.25, 1];
  const scale = useTransform(progress, range, [1, targetScale]);
  const opacity = useTransform(progress, range, [1, 0.85]);

  const gallery = project.gallery || [project.col1_img1, project.col1_img2, project.col2_img];
  
  const handleImageClick = (imgSrc: string) => {
    const idx = gallery.indexOf(imgSrc);
    onImageClick(project, idx !== -1 ? idx : 0);
  };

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
              {project.liveUrl !== '#' ? (
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group/title block mt-0.5"
                >
                  <h3 className="font-bold uppercase text-textSoft dark:text-[#D7E2EA] group-hover/title:text-purple-400 transition-colors duration-200 text-[1.1rem] sm:text-[1.5rem] md:text-[1.8rem] leading-tight">
                    {project.name}
                  </h3>
                </a>
              ) : (
                <h3 className="font-bold uppercase text-textSoft dark:text-[#D7E2EA] text-[1.1rem] sm:text-[1.5rem] md:text-[1.8rem] leading-tight mt-0.5">
                  {project.name}
                </h3>
              )}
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
              className="w-full rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden border border-textSoft/10 dark:border-[#D7E2EA]/10 cursor-zoom-in"
              style={{ height: 'clamp(100px, 13vw, 180px)' }}
              onClick={() => handleImageClick(project.col1_img1)}
            >
              <img 
                src={project.col1_img1} 
                alt={`${project.name} UI detail`} 
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div 
              className="w-full flex-grow rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden border border-textSoft/10 dark:border-[#D7E2EA]/10 cursor-zoom-in"
              onClick={() => handleImageClick(project.col1_img2)}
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
            <div 
              className="w-full h-full rounded-[25px] sm:rounded-[35px] md:rounded-[50px] overflow-hidden border border-textSoft/10 dark:border-[#D7E2EA]/10 cursor-zoom-in"
              onClick={() => handleImageClick(project.col2_img)}
            >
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
  const [activeProject, setActiveProject] = React.useState<ProjectData | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = React.useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const handleImageClick = (project: ProjectData, imgIndex: number) => {
    setActiveProject(project);
    setCurrentImageIndex(imgIndex);
  };

  const handleClose = () => {
    setActiveProject(null);
  };

  const activeGallery = activeProject 
    ? (activeProject.gallery || [activeProject.col1_img1, activeProject.col1_img2, activeProject.col2_img])
    : [];

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + activeGallery.length) % activeGallery.length);
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % activeGallery.length);
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeProject) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, activeGallery.length]);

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
        <div ref={containerRef} className="w-full flex flex-col gap-2 relative mt-4">
          {PROJECTS.map((project, index) => (
            <ProjectCard 
              key={project.number} 
              index={index} 
              project={project} 
              total={PROJECTS.length}
              progress={scrollYProgress}
              onImageClick={handleImageClick}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6 md:p-8 cursor-zoom-out"
          >
            {/* Header info */}
            <div className="absolute top-4 left-6 right-6 flex justify-between items-center text-white z-10 pointer-events-none">
              <div>
                <h4 className="font-bold text-sm sm:text-base uppercase tracking-wider">{activeProject.name}</h4>
                <p className="text-xs text-white/60 uppercase">{activeProject.category}</p>
              </div>
              <div className="text-xs sm:text-sm font-semibold bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                {currentImageIndex + 1} / {activeGallery.length}
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-20 pointer-events-auto"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Main Image Container */}
            <div className="relative flex items-center justify-center w-full max-w-5xl h-[70vh] sm:h-[75vh] md:h-[80vh] pointer-events-auto">
              {/* Left arrow */}
              {activeGallery.length > 1 && (
                <button
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-10"
                  title="Previous"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Image */}
              <motion.img
                key={currentImageIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                src={activeGallery[currentImageIndex]}
                alt={`${activeProject.name} gallery image`}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
              />

              {/* Right arrow */}
              {activeGallery.length > 1 && (
                <button
                  onClick={handleNext}
                  className="absolute right-2 sm:right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-10"
                  title="Next"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Thumbnails indicator at the bottom */}
            {activeGallery.length > 1 && (
              <div 
                className="flex items-center gap-2 sm:gap-3 mt-4 sm:mt-6 bg-white/5 p-2 rounded-2xl backdrop-blur-sm pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {activeGallery.map((imgSrc, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-12 h-8 sm:w-16 sm:h-10 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      index === currentImageIndex 
                        ? 'border-purple-500 scale-105 shadow-[0_0_10px_rgba(168,85,247,0.5)]' 
                        : 'border-white/10 hover:border-white/40 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgSrc} className="w-full h-full object-cover" alt="Thumbnail" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
