import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';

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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <LinkedinIcon className="w-5 h-5" />, href: "https://linkedin.com/in/akash-singh-6928203051" },
    { icon: <GithubIcon className="w-5 h-5" />, href: "https://github.com/Akashsgh" },
    { icon: <Mail className="w-5 h-5" />, href: "mailto:akash_cs20@gla.ac.in" },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 py-12 bg-[#02000c]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side: Brand Name & Copyright */}
        <div className="text-center md:text-left space-y-1">
          <p className="text-sm font-semibold tracking-wider bg-gradient-to-r from-primary-400 to-secondary-500 bg-clip-text text-transparent">
            AKASH
          </p>
          <p className="text-xs text-gray-500">
            © {currentYear} Personal Portfolio. All rights reserved.
          </p>
        </div>

        {/* Middle Side: Social Links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glassmorphism border border-white/5 text-gray-500 hover:text-white hover:border-white/15 transition-all duration-300 hover:scale-110"
            >
              {link.icon}
            </a>
          ))}
        </div>

        {/* Right Side: Back to Top Button */}
        <button
          onClick={handleScrollToTop}
          className="group flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white glassmorphism rounded-xl border border-white/5 hover:border-primary-500/30 transition-all duration-300"
          aria-label="Scroll to top"
        >
          Back to Top
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
