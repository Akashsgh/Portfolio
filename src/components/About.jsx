import React from 'react';
import { motion } from 'framer-motion';
import { User, BookOpen, ShieldCheck, HelpCircle, Phone, Mail, MapPin } from 'lucide-react';

export default function About() {
  const personalInfo = [
    { icon: <User className="w-5 h-5 text-primary-400" />, label: 'Name', value: 'Akash' },
    { icon: <Mail className="w-5 h-5 text-secondary-500" />, label: 'Email', value: 'akash_cs20@gla.ac.in' },
    { icon: <Phone className="w-5 h-5 text-accent-500" />, label: 'Phone', value: '+91 8573686669' },
    { icon: <MapPin className="w-5 h-5 text-red-400" />, label: 'Location', value: 'Ghazipur, Uttar Pradesh' },
  ];

  const highlights = [
    {
      icon: <BookOpen className="w-6 h-6 text-primary-400" />,
      title: "Computer Science & Engineering",
      description: "Pursuing B.Tech with specialization in Computer Science, building deep understanding of Data Structures, Algorithms, and Software Engineering."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-accent-500" />,
      title: "Cybersecurity & Web Security",
      description: "Trained in vulnerability scanning, threat identification, input validation, and secure backend programming."
    }
  ];

  const softSkills = ["Communication", "Teamwork", "Leadership", "Problem Solving", "Adaptability"];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-primary-950/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4"
          >
            About <span className="bg-gradient-to-r from-primary-400 to-secondary-500 bg-clip-text text-transparent">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Story & Highlights */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="glassmorphism p-8 rounded-3xl border border-white/5 space-y-6">
              <h3 className="text-2xl font-bold text-white tracking-wide">
                My Story & Ambitions
              </h3>
              <p className="text-gray-300 leading-relaxed text-base">
                I am a student currently pursuing my Bachelor of Technology in Computer Science Engineering at GLA University, Mathura. From my very first programming course in Java to building web solutions, I have been captivated by the potential of writing clean, secure, and performant code.
              </p>
              <p className="text-gray-300 leading-relaxed text-base">
                My education and hands-on training have provided me with a robust foundation in both frontend and backend development. I enjoy taking on engineering challenges, managing databases with SQL, and building modular systems that protect users against cybersecurity vulnerabilities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((h, i) => (
                <div key={i} className="glow-card glassmorphism p-6 rounded-2xl flex flex-col space-y-3">
                  <div className="p-3 bg-white/5 rounded-xl w-fit">
                    {h.icon}
                  </div>
                  <h4 className="text-lg font-bold text-white">{h.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{h.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Profile details & Soft Skills */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Quick Details Card */}
            <div className="glassmorphism p-8 rounded-3xl border border-white/5 space-y-6">
              <h3 className="text-xl font-bold text-white tracking-wide border-b border-white/5 pb-4">
                Personal Details
              </h3>
              <div className="space-y-4">
                {personalInfo.map((info, idx) => (
                  <div key={idx} className="flex items-center gap-4 py-1.5">
                    <div className="p-2.5 bg-white/5 rounded-xl text-gray-400">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{info.label}</p>
                      <p className="text-sm sm:text-base font-medium text-white">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Training & Soft Skills Card */}
            <div className="glow-card glassmorphism p-8 rounded-3xl border border-white/5 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white tracking-wide mb-1">
                  Training Experience
                </h3>
                <p className="text-xs font-bold text-primary-400 uppercase tracking-wider mb-3">GLA University • June 2025 - July 2025</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Participated in a **Job Oriented Value-Added Course** as a trainee. Gained practical experience in Linux administration, Docker containerization, and backend security implementations.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-gray-400 tracking-wider uppercase mb-3">Soft Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {softSkills.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-3.5 py-1.5 text-xs font-medium text-white bg-white/5 rounded-full border border-white/5 hover:border-primary-500/30 transition-all hover:bg-primary-950/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
