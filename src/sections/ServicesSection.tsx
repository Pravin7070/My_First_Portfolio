import React from 'react';
import { FadeIn } from '../components/FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    name: "Full Stack Development",
    description: "Build end-to-end web applications using modern technologies, creating responsive user interfaces, scalable backend systems, and seamless user experiences from concept to deployment."
  },
  {
    number: "02",
    name: "AI Application Development",
    description: "Develop intelligent applications powered by AI, machine learning, and generative AI technologies to automate workflows, enhance decision-making, and solve complex business challenges."
  },
  {
    number: "03",
    name: "React Frontend Development",
    description: "Create fast, interactive, and user-friendly web interfaces using React, delivering modern designs, smooth performance, and exceptional user experiences across all devices."
  },
  {
    number: "04",
    name: "Backend API Development",
    description: "Design and build secure, scalable, and high-performance APIs that power applications, manage business logic, and enable seamless communication between systems."
  },
  {
    number: "05",
    name: "Database Design",
    description: "Design efficient and reliable database architectures, ensuring optimized performance, data integrity, scalability, and secure data management for modern applications."
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="services" 
      className="relative bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-20"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-16 sm:mb-20 md:mb-28">
            Services
          </h2>
        </FadeIn>

        {/* Services Vertical List */}
        <div className="flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {SERVICES.map((service, index) => (
            <FadeIn 
              key={service.number}
              delay={index * 0.1}
              y={30}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[rgba(12,12,12,0.15)] py-8 sm:py-10 md:py-12 gap-6 sm:gap-10 hover:bg-neutral-50/50 transition-colors duration-300 px-2 sm:px-4"
            >
              {/* Left Column: Huge number */}
              <div className="font-black leading-none text-[3.2rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[7.5rem] text-[#0C0C0C] select-none tracking-tighter w-20 sm:w-28 md:w-36 flex-shrink-0">
                {service.number}
              </div>

              {/* Right Column: Name + description */}
              <div className="flex-grow flex flex-col gap-2 md:gap-3">
                <h3 className="font-medium uppercase text-[#0C0C0C] text-[1.15rem] sm:text-[1.5rem] md:text-[1.8rem] lg:text-[2.1rem]">
                  {service.name}
                </h3>
                <p className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/70 text-[0.85rem] sm:text-[1rem] md:text-[1.15rem] lg:text-[1.25rem]">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
