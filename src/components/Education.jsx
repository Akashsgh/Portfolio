import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

export default function Education() {
  const educationList = [
    {
      degree: "B.Tech – Computer Science Engineering",
      institution: "GLA University, Mathura",
      duration: "June 2027 (Expected)",
      description: "Focusing on fundamental computer science disciplines including Data Structures & Algorithms, Database Management Systems, Object Oriented Programming in Java, and Web Applications.",
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      degree: "Intermediate (12th)",
      institution: "Raj Public English School, Varanasi",
      duration: "May 2023",
      description: "Completed higher secondary education with a focus on Physics, Chemistry, and Mathematics (PCM). Developed a keen interest in programming and computer logic during these years.",
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      degree: "High School (10th)",
      institution: "Blossom Academic School, Ghazipur",
      duration: "May 2020",
      description: "Completed secondary education under state/central curriculum, laying the mathematical and scientific groundwork for science subjects.",
      icon: <Award className="w-5 h-5" />,
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full bg-secondary-950/10 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4"
          >
            Education <span className="bg-gradient-to-r from-primary-400 to-secondary-500 bg-clip-text text-transparent">Timeline</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central line (hidden on small screens, shown md+) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-secondary-500 to-transparent transform -translate-x-1/2"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {educationList.map((edu, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index} 
                  className={`flex flex-col md:flex-row items-stretch md:justify-between relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Bullet Node on the line */}
                  <div className="absolute left-4 md:left-1/2 top-6 md:top-8 w-8 h-8 rounded-full bg-[#030014] border-2 border-primary-500 flex items-center justify-center transform -translate-x-1/2 z-20 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <span className="text-primary-400">{edu.icon}</span>
                  </div>

                  {/* Card Container */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-full md:w-[45%] pl-12 md:pl-0 ${
                      isEven ? 'md:text-left' : 'md:text-right'
                    }`}
                  >
                    <div className="glow-card glassmorphism p-8 rounded-3xl border border-white/5 relative group hover:border-primary-500/20 transition-all duration-300">
                      {/* Durations / Timeline tag */}
                      <div className={`flex items-center gap-1.5 text-xs font-semibold text-secondary-400 mb-3 ${
                        isEven ? 'justify-start' : 'justify-start md:justify-end'
                      }`}>
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.duration}
                      </div>

                      {/* Title & School */}
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary-300 transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-gray-300 text-sm font-semibold tracking-wide mb-4">
                        {edu.institution}
                      </p>

                      {/* Description */}
                      <p className={`text-gray-400 text-sm leading-relaxed ${
                        isEven ? 'text-left' : 'text-left md:text-right'
                      }`}>
                        {edu.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Spacer for MD screens to balance the flexbox grid */}
                  <div className="hidden md:block w-[45%]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
