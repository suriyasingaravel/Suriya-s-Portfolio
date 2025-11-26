import React, { useState, useRef, useEffect } from "react";
import {
  ExternalLink,
  Github,
  X,
  Utensils,
  Bot,
  MapPin,
  MessagesSquare,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import hogrBanner from "../assets/hogr-banner.png";
import chocochipBanner from "../assets/Chocochip-banner.png";
import aiinterviewerBanner from "../assets/AI-intereviewer-banner.png";
import homeseBanner from "../assets/Homese-banner.png";

gsap.registerPlugin(ScrollTrigger);

const TiltCard = ({ children, className, onClick }: any) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(ref.current, {
      rotateX,
      rotateY,
      scale: 1.05,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  return (
    <div
      ref={ref}
      className={`transform-style-3d perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      id: 1,
      title: "Chocochip.ai",
      description:
        "AI-powered restaurant platform built from scratch, processed 5000+ orders, and features a virtual waiter chatbot for dish recommendations.",
      longDescription:
        "Chocochip.ai is an intelligent restaurant management system that streamlines purchase orders and enhances user experience through an AI-powered virtual waiter. It includes inventory control, live order tracking, and personalized dish suggestions driven by OpenAI.",
      icon: Bot,
      tech: ["React", "Redux Js", "Laravel", "MySQL", "Node Js", "Express.js"],
      image: chocochipBanner,
      color: "from-blue-500 to-cyan-500",
      github: "http://git.masalabox.com:9999/hogr/smartwaiter-chatbot-react",
      live: "https://chocochip.ai/",
    },
    {
      id: 2,
      title: "HOGR",
      description:
        "End-to-end restaurant operations app designed to manage purchases, analytics, and customer interactions seamlessly.",
      longDescription:
        "HOGR is a full-featured web platform for restaurants, helping teams manage purchase orders, supplier data, and insights in real time. It integrates advanced analytics and automation to simplify workflows and enhance operational efficiency.",
      icon: Utensils,
      tech: ["React", "Redux Js", "Laravel", "MySQL", "Node Js", "Express.js"],
      image: hogrBanner,
      color: "from-blue-500 to-cyan-500",
      github: "http://git.masalabox.com:9999/hogr/hogr-website-react",
      live: "https://www.hogr.app/",
    },
    {
      id: 3,
      title: "AI Interviewer",
      description:
        "AI-driven interview simulation app offering real-time questions, live feedback, and analytics for skill improvement.",
      longDescription:
        "AI Interviewer is an intelligent assessment platform built with React and FastAPI. It generates dynamic interview questions using LangChain, provides real-time evaluation, and stores session analytics with Firebase for performance tracking and personalized feedback.",
      icon: MessagesSquare,
      tech: ["React", "Redux Js", "FastAPI", "LangChain", "Firebase"],
      image: aiinterviewerBanner,
      color: "from-green-500 to-teal-500",
      github: "https://github.com/progressionschool/Suriya_IntervueAI-Frontend",
      live: "https://github.com/progressionschool/Suriya_IntervueAI-Frontend",
    },
    {
      id: 4,
      title: "HomeSe",
      description:
        "Digital storefront platform empowering home-grown food brands to take control of sales, showcase their offer and keep 100% of revenue.",
      longDescription:
        "A commission-free marketplace empowering handcrafted food artisans and gourmet sellers to build their own digital presence. Features video-based product menus, visual product galleries ensuring transparency, direct customer connections through WhatsApp and Instagram ordering, and comprehensive brand discovery tools.",
      icon: MapPin,
      tech: ["Php", "HTML", "CSS", "Javascript", "Node Js"],
      image: homeseBanner,
      color: "from-orange-500 to-red-500",
      github: "#",
      live: "https://home-se.com/",
    },
  ];

  useGSAP(() => {
    const cards = gsap.utils.toArray(".project-card");
    
    cards.forEach((card: any, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: "power3.out",
      });
    });
  }, { scope: containerRef });

  return (
    <section id="projects" ref={containerRef} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-bold mb-4 tracking-tighter">
            <span className="bg-gradient-to-r from-electric-cyan to-neon-purple bg-clip-text text-transparent">
              FEATURED WORKS
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-electric-cyan to-neon-purple mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A showcase of my recent work, from AI-powered applications to real-time tracking systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <TiltCard
              key={project.id}
              className="project-card group cursor-pointer bg-slate-800/30 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-electric-cyan/50 transition-colors duration-300"
              onClick={() => setSelectedProject(project.id)}
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-void via-transparent to-transparent opacity-80" />
                <div className="absolute top-4 right-4">
                  <div className={`p-3 rounded-full bg-gradient-to-r ${project.color} text-white shadow-lg shadow-electric-cyan/20`}>
                    <project.icon size={24} />
                  </div>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-electric-cyan transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-white/5 text-electric-cyan rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-400 rounded-full border border-white/10">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex space-x-4">
                  <button className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors duration-300">
                    <Github size={18} />
                    <span>Code</span>
                  </button>
                  <button className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors duration-300">
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="bg-deep-void border border-white/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const project = projects.find((p) => p.id === selectedProject);
                if (!project) return null;

                return (
                  <div>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-white/20 rounded-full text-white transition-colors duration-300"
                    >
                      <X size={24} />
                    </button>

                    <div className="relative h-80">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-deep-void to-transparent" />
                      <div className="absolute bottom-8 left-8">
                        <h3 className="text-4xl font-bold text-white mb-2">{project.title}</h3>
                        <div className="flex gap-2">
                            {project.tech.map((tech) => (
                                <span key={tech} className="px-3 py-1 text-xs bg-electric-cyan/20 text-electric-cyan border border-electric-cyan/50 rounded-full">
                                    {tech}
                                </span>
                            ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-8">
                      <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                        {project.longDescription}
                      </p>

                      <div className="flex space-x-6">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-8 py-4 rounded-full transition-colors duration-300"
                        >
                          <Github size={20} />
                          <span>View Code</span>
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 bg-gradient-to-r from-electric-cyan to-neon-purple hover:opacity-90 px-8 py-4 rounded-full transition-opacity duration-300 text-black font-bold"
                        >
                          <ExternalLink size={20} />
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
