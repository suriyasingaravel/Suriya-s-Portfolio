import React, { useState, useRef, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Resume from "../assets/Suriya-Singaravel-CV.pdf";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { name: "HOME", href: "#home" },
    { name: "PROJECTS", href: "#projects" },
    { name: "SKILLS", href: "#skills" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "EDUCATION", href: "#education" },
    { name: "CONTACT", href: "#contact" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  useGSAP(() => {
    if (isOpen) {
      gsap.to(menuRef.current, {
        x: "0%",
        duration: 0.8,
        ease: "power4.inOut",
      });
      gsap.fromTo(
        linksRef.current?.children || [],
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.4,
          ease: "power3.out",
        }
      );
    } else {
      gsap.to(menuRef.current, {
        x: "100%",
        duration: 0.8,
        ease: "power4.inOut",
      });
    }
  }, [isOpen]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = Resume;
    link.download = "Suriya-Singaravel-CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* Floating Hamburger Button */}
      <button
        ref={buttonRef}
        onClick={toggleMenu}
        className="fixed top-6 right-6 z-[100] p-4 bg-deep-void/50 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-white/10 transition-colors duration-300 group"
      >
        <div className="relative w-6 h-6">
          <Menu
            className={`absolute inset-0 transition-all duration-300 ${
              isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
            }`}
          />
          <X
            className={`absolute inset-0 transition-all duration-300 ${
              isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
            }`}
          />
        </div>
      </button>

      {/* Full Screen Overlay */}
      <div
        ref={menuRef}
        className="fixed inset-0 bg-deep-void z-[90] transform translate-x-full flex items-center justify-center overflow-hidden"
      >
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-electric-cyan/5 rounded-full blur-[100px]" />
           <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-neon-purple/5 rounded-full blur-[100px]" />
        </div>

        <div className="flex flex-col items-center justify-center space-y-8 relative z-10" ref={linksRef}>
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 hover:from-electric-cyan hover:to-neon-purple transition-all duration-500 transform hover:scale-110 tracking-tighter"
            >
              {item.name}
            </button>
          ))}
          
          <button
            onClick={handleDownloadResume}
            className="mt-12 flex items-center space-x-3 text-xl text-gray-400 hover:text-electric-cyan transition-colors duration-300 group"
          >
            <Download className="group-hover:animate-bounce" />
            <span>DOWNLOAD RESUME</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
