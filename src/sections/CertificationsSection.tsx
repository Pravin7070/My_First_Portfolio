import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ShieldCheck, Database, PenTool, X } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import certDbms from '../assets/cert_dbms.png';
import certAxios from '../assets/cert_axios.png';
import certMern from '../assets/cert_mern.png';
import certDesignThinking from '../assets/cert_design_thinking.png';
import certDsa from '../assets/cert_dsa.png';

interface CertificationItem {
  title: string;
  issuer: string;
  icon: React.ReactNode;
  description: string;
  image: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Design Thinking - A Primer",
    issuer: "IIT Madras / NPTEL",
    icon: <PenTool className="w-6 h-6 text-pink-400" />,
    description: "Successfully completed with an Elite ranking (score of 64%) in Design Thinking - A Primer, covering user-centric ideation, prototyping, and evaluation.",
    image: certDesignThinking
  },
  {
    title: "Database Management System",
    issuer: "IIT Kharagpur / NPTEL",
    icon: <Database className="w-6 h-6 text-emerald-400" />,
    description: "Completed DBMS coursework covering SQL, relational schemas, database design principles, transaction control, and concurrency management.",
    image: certDbms
  },
  {
    title: "Mastering Data Structures & Algorithms",
    issuer: "Udemy / Abdul Bari",
    icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
    description: "Completed 76-hour comprehensive course on data structures and algorithms in C and C++, covering recursion, trees, graphs, sorting, and complexity analysis.",
    image: certDsa
  },
  {
    title: "MERN Stack Internship",
    issuer: "Better Tomorrow",
    icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
    description: "Completed hands-on internship in MERN stack development and implemented a full-stack Capstone Project.",
    image: certMern
  },
  {
    title: "AXIOS '25 Technical Fest",
    issuer: "PSG College of Technology",
    icon: <Award className="w-6 h-6 text-purple-400" />,
    description: "Participated in the AXIOS '25 Technical Fest, an Inter-Collegiate Fest organized by the Computational Sciences Association.",
    image: certAxios
  }
];

export const CertificationsSection: React.FC = () => {
  const [activeCertImg, setActiveCertImg] = React.useState<string | null>(null);
  const [activeCertTitle, setActiveCertTitle] = React.useState<string>("");
  const [activeCertIssuer, setActiveCertIssuer] = React.useState<string>("");

  const handleImageClick = (img: string, title: string, issuer: string) => {
    setActiveCertImg(img);
    setActiveCertTitle(title);
    setActiveCertIssuer(issuer);
  };

  const handleClose = () => {
    setActiveCertImg(null);
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 90,
        damping: 14,
      }
    }
  };

  return (
    <section 
      id="certifications" 
      className="relative min-h-[70vh] bg-[#0C0C0C] text-textSoft dark:text-[#D7E2EA] py-20 px-5 sm:px-8 md:px-10 z-20 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="max-w-5xl w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight text-[8vw] sm:text-[7.5vw] md:text-[7vw] lg:text-[8rem] mb-16">
            Certifications
          </h2>
        </FadeIn>

        {/* Staggered Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full justify-center"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.title}
              variants={cardVariants}
              whileHover={{ 
                y: -6,
                borderColor: 'rgba(182, 0, 168, 0.4)',
                boxShadow: '0 20px 40px rgba(182,0,168,0.04)',
              }}
              onClick={() => handleImageClick(cert.image, cert.title, cert.issuer)}
              className="bg-[#121212]/80 backdrop-blur-md border border-[#232323] rounded-[30px] p-5 sm:p-6 flex flex-col justify-between h-full relative group transition-all duration-300 cursor-zoom-in light:bg-white light:border-gray-200 light:shadow-sm"
            >
              <div>
                {/* Certificate Image Preview */}
                <div className="w-full h-[150px] rounded-2xl overflow-hidden mb-6 border border-neutral-800/80 group-hover:border-purple-500/30 transition-colors duration-300 light:border-gray-200">
                  <img 
                    src={cert.image} 
                    alt={`${cert.title} Certificate`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 bg-neutral-900 group-hover:bg-neutral-800 rounded-xl border border-neutral-800 transition-all duration-300 light:bg-gray-50 light:border-gray-200">
                    {cert.icon}
                  </div>
                  <div className="p-1 text-neutral-600 dark:text-neutral-500 group-hover:text-purple-400 transition-colors duration-300">
                    <Award className="w-5 h-5" />
                  </div>
                </div>

                {/* Info titles */}
                <h3 className="font-bold uppercase text-white dark:text-[#D7E2EA] text-base sm:text-lg leading-tight mb-2 group-hover:text-purple-300 dark:group-hover:text-[#FFFFFF] transition-colors duration-300 light:text-neutral-800">
                  {cert.title}
                </h3>
                <h4 className="text-xs font-semibold text-neutral-400 dark:text-[#D7E2EA]/60 uppercase tracking-widest mb-3 light:text-neutral-500">
                  {cert.issuer}
                </h4>
                <p className="text-xs sm:text-sm font-light leading-relaxed text-neutral-400 dark:text-[#D7E2EA]/75 light:text-neutral-600">
                  {cert.description}
                </p>
              </div>

              {/* Verified Tag at the bottom */}
              <div className="flex items-center gap-2 mt-6 pt-3 border-t border-neutral-800/60 light:border-gray-100">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-500">
                  Credential Verified
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCertImg && (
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
                <h4 className="font-bold text-sm sm:text-base uppercase tracking-wider">{activeCertTitle}</h4>
                <p className="text-xs text-white/60 uppercase">{activeCertIssuer}</p>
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
            <div className="relative flex items-center justify-center w-full max-w-5xl h-[75vh] sm:h-[80vh] md:h-[85vh] pointer-events-auto">
              {/* Image */}
              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                src={activeCertImg}
                alt={`${activeCertTitle} full certificate`}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
