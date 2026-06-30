import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileDown, ArrowRight } from 'lucide-react';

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

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const words = ["B.Tech CSE Student", "Full Stack Developer", "Cybersecurity Enthusiast"];
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[wordIndex];
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text === currentWord) {
          setTypingSpeed(2000);
          setIsDeleting(true);
        } else {
          setTypingSpeed(100);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(500);
        } else {
          setTypingSpeed(50);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, typingSpeed]);

  const socialLinks = [
    { icon: <LinkedinIcon className="w-5 h-5" />, href: "https://linkedin.com/in/akash-singh-6928203051", color: "hover:text-[#0077b5] hover:shadow-[0_0_15px_rgba(0,119,181,0.4)]" },
    { icon: <GithubIcon className="w-5 h-5" />, href: "https://github.com/Akashsgh", color: "hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]" },
    { icon: <Mail className="w-5 h-5" />, href: "mailto:akash_cs20@gla.ac.in", color: "hover:text-[#ea4335] hover:shadow-[0_0_15px_rgba(234,67,53,0.4)]" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 grid-bg overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 lg:w-96 lg:h-96 rounded-full bg-primary-600/10 blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-72 h-72 lg:w-96 lg:h-96 rounded-full bg-secondary-600/10 blur-[100px] animate-pulse-slow delay-2000"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Content (Text) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-7 text-left space-y-6 flex flex-col justify-center order-2 md:order-1"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glassmorphism text-xs font-semibold text-primary-300 w-fit border border-primary-500/20">
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-ping"></span>
            Open to internships & projects
          </div>

          <div className="space-y-3">
            <h2 className="text-gray-400 font-medium text-lg tracking-wider">HELLO, I'M</h2>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                Akash
              </span>
            </h1>
            <div className="text-xl sm:text-2xl font-bold h-10 flex items-center">
              <span className="text-gray-400">I am a&nbsp;</span>
              <span className="bg-gradient-to-r from-primary-400 via-secondary-500 to-accent-500 bg-clip-text text-transparent typing-cursor">
                {text}
              </span>
            </div>
          </div>

          <p className="text-gray-400 max-w-xl text-base sm:text-lg leading-relaxed">
            Computer Science Engineering student at GLA University, Mathura. Passionate about building robust web applications, database management, and securing systems from modern vulnerabilities.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a 
              href="#contact" 
              className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white font-medium rounded-xl shadow-lg shadow-primary-950/40 hover:shadow-primary-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Contact Me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="/assets/resume.pdf"
              download="Akash_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 glassmorphism hover:bg-white/5 text-white font-medium rounded-xl border border-white/10 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Resume
              <FileDown className="w-4 h-4" />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-6">
            <span className="text-gray-500 text-sm font-semibold tracking-wider uppercase">Connect:</span>
            <div className="flex items-center gap-3">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl glassmorphism border border-white/5 text-gray-400 transition-all duration-300 hover:scale-115 hover:border-white/15 ${link.color}`}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Content (Image) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-5 flex justify-center order-1 md:order-2"
        >
          <div className="relative group w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* Ambient Background Glow for Image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary-500 via-secondary-500 to-accent-500 rounded-3xl opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-500"></div>

            {/* Glowing borders */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary-500 via-secondary-500 to-accent-500 p-[1.5px] shadow-2xl shadow-purple-950/50">
              <div className="absolute inset-0 bg-[#030014] rounded-3xl"></div>
            </div>

            {/* Actual image */}
            <div className="absolute inset-[3px] rounded-[21px] overflow-hidden bg-[#0a0525] flex items-center justify-center">
              <img 
                src="./assets/images/avatar.png" 
                alt="Akash Profile" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000";
                }}
              />
            </div>
            
            {/* Decorative particles/glow items around the card */}
            <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-accent-500 blur-xs animate-pulse opacity-70"></div>
            <div className="absolute -bottom-3 -left-3 w-8 h-8 rounded-full bg-primary-500 blur-xs animate-pulse opacity-70"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
