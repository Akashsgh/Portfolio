import React from 'react';
import { motion } from 'framer-motion';
import { Code2, LayoutTemplate, Server, Database, Wrench, Settings } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code2 className="w-6 h-6 text-primary-400" />,
      skills: [
        { name: "Java (DSA)", level: 85 },
      ]
    },
    {
      title: "Frontend Development",
      icon: <LayoutTemplate className="w-6 h-6 text-secondary-500" />,
      skills: [
        { name: "JavaScript", level: 85 },
        { name: "HTML5 & CSS3", level: 90 },
        { name: "Responsive Web Design", level: 90 },
      ]
    },
    {
      title: "Backend Development",
      icon: <Server className="w-6 h-6 text-accent-500" />,
      skills: [
        { name: "Node.js", level: 75 },
        { name: "Express.js", level: 80 },
        { name: "REST APIs", level: 80 },
      ]
    },
    {
      title: "Database Management",
      icon: <Database className="w-6 h-6 text-indigo-400" />,
      skills: [
        { name: "SQL (MySQL)", level: 80 },
      ]
    },
    {
      title: "Tools & Environment",
      icon: <Wrench className="w-6 h-6 text-orange-400" />,
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 90 },
      ]
    },
    {
      title: "Deployment & Others",
      icon: <Settings className="w-6 h-6 text-emerald-400" />,
      skills: [
        { name: "Docker (Basic)", level: 60 },
        { name: "Linux (Basic)", level: 65 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white/[0.01] grid-bg">
      {/* Background Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-secondary-950/5 blur-[150px] pointer-events-none"></div>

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
            Technical <span className="bg-gradient-to-r from-secondary-500 via-primary-500 to-accent-500 bg-clip-text text-transparent">Skills</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-secondary-500 to-primary-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="glow-card glassmorphism p-8 rounded-3xl border border-white/5 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-white/5 rounded-2xl">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    {category.title}
                  </h3>
                </div>

                {/* Progress Bars */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-gray-400 font-semibold">{skill.level}%</span>
                      </div>
                      
                      {/* Bar Container */}
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + skillIdx * 0.1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subtle Decorative Background Indicator */}
              <div className="text-[100px] font-extrabold text-white/[0.01] select-none absolute bottom-0 right-4 pointer-events-none line-clamp-1">
                {category.title.split(' ')[0]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
