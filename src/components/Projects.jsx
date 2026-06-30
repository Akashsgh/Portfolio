import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const projectsList = [
    {
      title: "PG Search Web Application",
      duration: "Feb 2025 - Mar 2025",
      description: [
        "Built a full stack web application to search and filter PG/hostel listings.",
        "Developed backend using Node.js + Express.js and implemented REST APIs.",
        "Implemented search & filtering system (location, rent, facilities).",
        "Stored and fetched listings using SQL database.",
        "Designed responsive UI for better user experience."
      ],
      techStack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "SQL"],
      image: "./assets/images/pg_search.png",
      fallbackImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
      github: "https://github.com/Akashsgh",
      live: "https://github.com/Akashsgh"
    },
    {
      title: "Vulnerability Scanner Web App",
      duration: "Jun 2025 - Jul 2025",
      description: [
        "Built a web project to understand web application security and secure coding.",
        "Created demo modules for input validation and basic SQL injection learning.",
        "Implemented safer coding practices like validation and sanitization."
      ],
      techStack: ["JavaScript", "Node.js", "Express.js", "Web Security"],
      image: "./assets/images/security_scanner.png",
      fallbackImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
      github: "https://github.com/Akashsgh",
      live: "https://github.com/Akashsgh"
    },
    {
      title: "Digital E-Commerce Platform",
      duration: "Aug 2025 - Sept 2025",
      description: [
        "Designed a modern, fully responsive shopping platform featuring dynamic cart management.",
        "Implemented smooth page transitions, product search, and filter systems.",
        "Structured modular layout using responsive components."
      ],
      techStack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React"],
      image: "./assets/images/ecommerce.png",
      fallbackImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      github: "https://github.com/Akashsgh",
      live: "https://github.com/Akashsgh"
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-white/[0.01] grid-bg">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] rounded-full bg-primary-950/10 blur-[130px] pointer-events-none"></div>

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
            Featured <span className="bg-gradient-to-r from-primary-400 to-secondary-500 bg-clip-text text-transparent">Projects</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              className="glow-card glassmorphism rounded-3xl border border-white/5 overflow-hidden flex flex-col group"
            >
              {/* Project Image Mockup */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900 flex items-center justify-center border-b border-white/5">
                {/* Overlay backdrop glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent opacity-60 z-10"></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = project.fallbackImage;
                  }}
                />
                
                {/* Tech icon category overlay */}
                <span className="absolute top-4 right-4 z-20 px-3 py-1 text-[10px] font-bold tracking-wider text-white bg-[#030014]/80 backdrop-blur-md rounded-lg border border-white/10 flex items-center gap-1.5 uppercase">
                  <Code className="w-3.5 h-3.5 text-primary-400" />
                  {project.techStack[0]}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-secondary-400 uppercase tracking-widest block mb-1">
                      {project.duration}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Bullet accomplishments */}
                  <ul className="text-gray-400 text-sm leading-relaxed list-disc pl-4 space-y-2">
                    {project.description.map((bullet, bulletIdx) => (
                      <li key={bulletIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-2.5 py-1 text-xs font-medium text-white/70 bg-white/5 rounded-lg border border-white/5 hover:border-primary-500/20 hover:text-white transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 hover:border-primary-500/30 hover:bg-white/5 text-white text-sm font-semibold transition-all duration-300"
                    >
                      <GithubIcon className="w-4 h-4" />
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white text-sm font-semibold transition-all duration-300 shadow-lg shadow-primary-950/20"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
