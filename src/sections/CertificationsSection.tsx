import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Database, PenTool } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface CertificationItem {
  title: string;
  issuer: string;
  icon: React.ReactNode;
  description: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Design Thinking",
    issuer: "Interaction Design Foundation / IBM",
    icon: <PenTool className="w-6 h-6 text-pink-400" />,
    description: "Foundational and advanced methodologies in user-centric product planning, rapid prototyping, and user journey optimization."
  },
  {
    title: "DBMS (Database Management Systems)",
    issuer: "Oracle / NPTEL Academy",
    icon: <Database className="w-6 h-6 text-emerald-400" />,
    description: "In-depth understanding of relational database models, transaction concurrency, structured query languages, and query optimization."
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Computer Science Dept / NPTEL",
    icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
    description: "Core algorithms, data models, memory layouts, time complexities, complexity analysis, and problem-solving structures."
  }
];

export const CertificationsSection: React.FC = () => {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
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
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-16">
            Certifications
          </h2>
        </FadeIn>

        {/* Staggered Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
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
              className="bg-[#121212]/80 backdrop-blur-md border border-[#232323] rounded-[30px] p-6 sm:p-8 flex flex-col justify-between h-full relative group transition-all duration-300 light:bg-white light:border-gray-200 light:shadow-sm"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-neutral-900 group-hover:bg-neutral-800 rounded-2xl border border-neutral-800 transition-all duration-300 light:bg-gray-50 light:border-gray-200">
                    {cert.icon}
                  </div>
                  <div className="p-1 text-neutral-600 dark:text-neutral-500 group-hover:text-purple-400 transition-colors duration-300">
                    <Award className="w-5 h-5" />
                  </div>
                </div>

                {/* Info titles */}
                <h3 className="font-bold uppercase text-white dark:text-[#D7E2EA] text-lg sm:text-xl leading-tight mb-2 group-hover:text-purple-300 dark:group-hover:text-[#FFFFFF] transition-colors duration-300 light:text-neutral-800">
                  {cert.title}
                </h3>
                <h4 className="text-xs font-semibold text-neutral-400 dark:text-[#D7E2EA]/60 uppercase tracking-widest mb-4 light:text-neutral-500">
                  {cert.issuer}
                </h4>
                <p className="text-xs sm:text-sm font-light leading-relaxed text-neutral-400 dark:text-[#D7E2EA]/75 light:text-neutral-600">
                  {cert.description}
                </p>
              </div>

              {/* Verified Tag at the bottom */}
              <div className="flex items-center gap-2 mt-8 pt-4 border-t border-neutral-800/60 light:border-gray-100">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-500">
                  Credential Verified
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
