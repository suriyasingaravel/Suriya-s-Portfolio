import React, { useRef } from "react";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import suriyaprofile from "../assets/suriya-profile.png";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(textRef.current?.children || [], {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power4.out",
    })
    .from(imageRef.current, {
      scale: 0.8,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
    }, "-=0.8");

    gsap.to(".scroll-indicator", {
      y: 15,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: "power1.inOut",
    });
  }, { scope: containerRef });

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center gap-12">
          
          {/* Avatar/Illustration - Centered and Large */}
          <div ref={imageRef} className="relative group mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-electric-cyan to-neon-purple rounded-full blur-[60px] opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-br from-white/20 to-white/0 backdrop-blur-sm overflow-hidden">
               <img
                  src={suriyaprofile}
                  alt="profile"
                  className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700"
                />
            </div>
          </div>

          {/* Content - Massive Typography */}
          <div ref={textRef} className="flex flex-col items-center max-w-4xl mx-auto">
            <div className="inline-block border border-electric-cyan/30 rounded-full px-6 py-2 mb-8 bg-deep-void/50 backdrop-blur-md">
              <span className="text-sm md:text-base text-electric-cyan tracking-widest uppercase font-semibold">
                Available for work
              </span>
            </div>

            <h1 className="text-6xl sm:text-7xl md:text-9xl font-bold mb-6 tracking-tighter leading-none">
              <span className="block text-white mix-blend-difference">SURIYA</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-neon-purple">
                SINGARAVEL
              </span>
            </h1>

            <div className="text-xl sm:text-2xl md:text-3xl text-gray-400 mb-10 font-light tracking-wide">
              FullStack Developer <span className="text-electric-cyan">•</span> AI Engineer
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center w-full max-w-md">
              <button
                onClick={scrollToProjects}
                className="group relative px-8 py-4 bg-white text-deep-void font-bold rounded-full overflow-hidden transition-transform hover:scale-105"
              >
                <span className="relative z-10">VIEW WORK</span>
                <div className="absolute inset-0 bg-electric-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </button>
              <button
                onClick={scrollToContact}
                className="group px-8 py-4 border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-all hover:scale-105"
              >
                CONTACT ME
              </button>
            </div>

            <div className="flex space-x-8 mt-12">
              {[
                {
                  icon: Github,
                  href: "https://github.com/suriyasingaravel",
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/suriya-singaravel/",
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: "mailto:suriyasingaravel710@gmail.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="text-gray-400 hover:text-electric-cyan transition-colors duration-300 transform hover:scale-125"
                  aria-label={label}
                >
                  <Icon size={32} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 scroll-indicator opacity-0">
          <div
            className="flex flex-col items-center cursor-pointer group"
            onClick={() =>
              document
                .querySelector("#about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span className="text-xs text-gray-500 mb-2 tracking-[0.2em] group-hover:text-electric-cyan transition-colors">SCROLL</span>
            <ChevronDown className="text-gray-500 group-hover:text-electric-cyan transition-colors" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
