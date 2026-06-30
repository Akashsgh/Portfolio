import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 selection:bg-primary-600/40 selection:text-white relative">
      {/* Dynamic Background Layout elements */}
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none z-0"></div>
      
      {/* Floating subtle ambient lights */}
      <div className="fixed top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-purple-950/10 via-transparent to-transparent pointer-events-none z-0"></div>

      {/* Main Page Layout */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
