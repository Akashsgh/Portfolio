import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Award, ArrowUpRight, GraduationCap } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: "Java Programming & Java DSA",
      issuer: "Infosys Springboard",
      date: "2025",
      description: "Comprehensive program covering core Java concepts, object-oriented principles, and deep dives into Data Structures and Algorithms (linked lists, trees, graphs, sorting, searching, and algorithmic optimization).",
      icon: <GraduationCap className="w-6 h-6 text-primary-400" />,
      color: "from-primary-500/20 to-indigo-500/20",
      verifyUrl: "https://springboard.infosys.com/"
    },
    {
      title: "Advanced Cybersecurity & Bug Bounty Bootcamp",
      issuer: "Real-World Projects & Training",
      date: "2025",
      description: "Focused training on identifying web vulnerabilities (OWASP Top 10), SQL injection, Cross-Site Scripting (XSS), vulnerability scanning tools, reporting bugs, and secure coding implementations.",
      icon: <ShieldAlert className="w-6 h-6 text-accent-500" />,
      color: "from-accent-500/20 to-emerald-500/20",
      verifyUrl: "https://github.com/Akashsgh"
    }
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-secondary-950/10 blur-[130px] pointer-events-none"></div>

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
            Certifications & <span className="bg-gradient-to-r from-primary-400 to-secondary-500 bg-clip-text text-transparent">Badges</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glow-card glassmorphism p-8 rounded-3xl border border-white/5 flex flex-col justify-between group hover:border-primary-500/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Colored subtle bg wash */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}></div>

              <div className="relative z-10 space-y-6">
                {/* Header info */}
                <div className="flex items-start justify-between gap-4">
                  <div className="p-3 bg-white/5 rounded-2xl w-fit">
                    {cert.icon}
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                    {cert.date}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-semibold text-secondary-400 tracking-wide">
                    {cert.issuer}
                  </p>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="relative z-10 pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                <div className="flex items-center gap-1 text-gray-500 text-xs font-semibold uppercase tracking-wider">
                  <Award className="w-4 h-4 text-secondary-500" />
                  Verified Credential
                </div>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-4 py-2 text-xs font-bold text-white bg-white/5 rounded-xl border border-white/5 group-hover:bg-primary-600 group-hover:border-primary-500 transition-all duration-300"
                >
                  Verify
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
