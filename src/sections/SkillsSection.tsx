import React from 'react';
import { motion } from 'framer-motion';
import { Database, Wrench } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="w-6 h-6 object-contain" alt="React Logo" />,
    skills: ["React.js", "JavaScript (ES6+)", "TypeScript", "HTML5 & CSS3", "Tailwind CSS", "Responsive UI"]
  },
  {
    title: "Backend Development",
    icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" className="w-6 h-6 object-contain" alt="NodeJS Logo" />,
    skills: ["Node.js", "Express.js", "REST APIs", "MVC Architecture", "User Auth (JWT)", "API Routing"]
  },
  {
    title: "Python Programming",
    icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" className="w-6 h-6 object-contain" alt="Python Logo" />,
    skills: ["Python Core", "Object-Oriented Programming", "Data Science (Pandas/NumPy)", "Scripting & Automation", "Django / Flask"]
  },
  {
    title: "Java Programming",
    icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" className="w-6 h-6 object-contain" alt="Java Logo" />,
    skills: ["Core Java", "JVM, JDK & JRE", "OOPs Principles", "Multi-Threading & Collections", "Spring Boot & Hibernate"]
  },
  {
    title: "Databases & AI",
    icon: <Database className="w-6 h-6 text-green-400" />,
    skills: ["MySQL", "MongoDB", "PostgreSQL", "Database Schema Design", "OpenAI & Gemini API", "Hugging Face"]
  },
  {
    title: "Tools & DevOps",
    icon: <Wrench className="w-6 h-6 text-rose-400" />,
    skills: ["Git & GitHub", "VS Code IDE", "Postman API client", "NPM & package managers", "Command Line Interface", "Vite build tool"]
  }
];

export const SkillsSection: React.FC = () => {
  // Container stagger options
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      }
    }
  };

  return (
    <section 
      id="skills" 
      className="relative min-h-screen flex flex-col justify-center items-center bg-[#0C0C0C] py-20 px-5 sm:px-8 md:px-10 z-20"
    >
      <div className="max-w-5xl w-full flex flex-col items-center">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-12 sm:mb-16 md:mb-20">
            Skills
          </h2>
        </FadeIn>

        {/* Staggered Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full mt-4"
        >
          {SKILL_CATEGORIES.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ 
                y: -5,
                boxShadow: '0 20px 40px rgba(187,204,215,0.05)',
              }}
              className="bg-[#121212] dark:bg-[#121212] border border-[#232323] hover:border-textSoft/40 dark:hover:border-[#D7E2EA]/40 rounded-3xl p-6 sm:p-8 transition-colors duration-300 flex flex-col justify-between group
                         light:bg-white light:border-[#E5E7EB] light:hover:border-textSoft/80 light:shadow-sm"
            >
              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-neutral-900 group-hover:bg-neutral-800 rounded-2xl border border-neutral-800 transition-colors duration-300 light:bg-gray-50 light:border-gray-200">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-xl uppercase tracking-wider text-neutral-300 dark:text-[#D7E2EA] group-hover:text-white dark:group-hover:text-[#FFFFFF] transition-colors duration-300 light:text-neutral-800 light:group-hover:text-black">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Tags List */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 select-none
                                 bg-neutral-900/60 text-neutral-400 border border-neutral-800/80 hover:text-white hover:border-[#D7E2EA]/30 hover:bg-neutral-800
                                 light:bg-gray-100 light:text-gray-600 light:border-transparent light:hover:bg-gray-200 light:hover:text-black"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom decorative bar */}
              <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#D7E2EA]/10 to-transparent group-hover:via-[#D7E2EA]/30 transition-all duration-300 mt-8 rounded-full" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
