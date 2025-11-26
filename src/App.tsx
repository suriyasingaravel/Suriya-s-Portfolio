import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background3D from './components/Background3D';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="bg-deep-void text-white overflow-x-hidden relative cursor-none">
      <CustomCursor />
      <Background3D />
      
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
      
      {/* Floating tech icons background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-8 h-8 bg-blue-500/10 rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-6 h-6 bg-purple-500/10 rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-40 left-20 w-10 h-10 bg-cyan-500/10 rounded-full animate-pulse delay-2000" />
        <div className="absolute bottom-20 right-10 w-4 h-4 bg-violet-500/10 rounded-full animate-pulse delay-3000" />
      </div>
    </div>
  );
}

export default App;