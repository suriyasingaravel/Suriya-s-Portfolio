import React, { useRef } from "react";
import {
  Calendar,
  MapPin,
  Building,
  Code,
  TrendingUp,
  Package,
  Users,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "HOGR Food Network Limited",
      location: "Kochi, India",
      period: "2024 - Present",
      type: "Full-time",
      description: "Building AI-driven products like Chocochip.ai and HOGR",
      achievements: [
        "Built complete restaurant management system from scratch",
        "Integrated Juspay and PayU payment gateways",
        "Processed over 5000+ purchase orders",
        "Developed AI-powered chatbot for customer assistance",
      ],
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      current: true,
    },
    {
      id: 2,
      title: "Marketing & Web Development Executive",
      company: "KG Denim Ltd",
      location: "Bengaluru, India",
      period: "2022 - 2023",
      type: "Full-time",
      description:
        "Developed marketing web pages and digital solutions to enhance brand presence",
      achievements: [
        "Developed static web pages using HTML5, CSS3, and JavaScript for marketing initiatives and product showcases",
        "Built promotional landing pages and internal tools to support brand communication strategies using Webflow and custom API integrations",
        "Increased brand visibility through digital marketing campaigns and optimized web experiences",
        "Managed client relationships and coordinated with production teams for seamless order fulfillment",
      ],
      icon: TrendingUp,
      color: "from-green-500 to-teal-500",
      current: false,
    },

    {
      id: 3,
      title: "Merchandiser",
      company: "Gokaldas Exports",
      location: "Bengaluru, India",
      period: "2022 - 2023",
      type: "Full-time",
      description:
        "Collaborated with Banana Republic, handled sampling, tech packs, costing, and approvals",
      achievements: [
        "Managed tech packs and costing for Banana Republic",
        "Coordinated sampling and approval processes",
        "Maintained quality standards for international exports",
        "Built strong relationships with international clients",
      ],
      icon: Users,
      color: "from-orange-500 to-red-500",
      current: false,
    },
    {
      id: 4,
      title: "Product Developer",
      company: "Advanced Clothing Concepts",
      location: "Coimbatore, India",
      period: "2019 - 2022",
      type: "Full-time",
      description: "Product development and merchandising",
      achievements: [
        "Developed new product lines for domestic markets",
        "Collaborated with design teams on innovative concepts",
        "Managed sample development and approval processes",
        "Coordinated with manufacturing for quality assurance",
      ],
      icon: Package,
      color: "from-purple-500 to-pink-500",
      current: false,
    },
  ];

  useGSAP(() => {
    const items = gsap.utils.toArray(".experience-item");
    
    // Laser Line Animation
    gsap.fromTo(lineRef.current, 
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        }
      }
    );

    // Cards Animation
    items.forEach((item: any, index) => {
      const isEven = index % 2 === 0;
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
        },
        x: isEven ? -100 : 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    });

  }, { scope: containerRef });

  return (
    <section id="experience" ref={containerRef} className="py-12 sm:py-16 md:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-6xl font-bold mb-4 tracking-tighter">
            <span className="bg-gradient-to-r from-electric-cyan to-neon-purple bg-clip-text text-transparent">
              CAREER TIMELINE
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-electric-cyan to-neon-purple mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base px-4">
            My journey from textile industry to tech, showcasing diverse experience and adaptability.
          </p>
        </div>

        <div className="relative">
          {/* Laser Line */}
          <div className="absolute left-6 sm:left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-deep-void/50">
             <div ref={lineRef} className="w-full bg-gradient-to-b from-electric-cyan via-neon-purple to-electric-cyan shadow-[0_0_20px_rgba(0,240,255,0.8)]" />
          </div>

          <div className="space-y-8 sm:space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`experience-item relative flex items-start md:items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 sm:left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10">
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-deep-void border-2 border-electric-cyan flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.5)] group hover:scale-125 transition-transform duration-300`}
                  >
                    <exp.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-electric-cyan transition-colors" />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`w-full pl-16 sm:pl-20 md:pl-0 md:w-5/12 ${
                    index % 2 === 0
                      ? "md:mr-auto md:pr-8 lg:pr-12"
                      : "md:ml-auto md:pl-8 lg:pl-12"
                  }`}
                >
                  <div
                    className="bg-slate-800/30 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-electric-cyan/30 transition-all duration-300 group hover:bg-slate-800/50"
                  >
                    <div className="flex flex-col sm:flex-row items-start justify-between mb-3 sm:mb-4 gap-2">
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2 group-hover:text-electric-cyan transition-colors">
                          {exp.title}
                        </h3>
                        <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-400 mb-2">
                          <Building
                            size={14}
                            className="sm:w-4 sm:h-4 flex-shrink-0"
                          />
                          <span className="line-clamp-1">{exp.company}</span>
                        </div>
                      </div>
                      {exp.current && (
                        <span className="bg-electric-cyan/20 text-electric-cyan text-xs px-2 py-1 sm:px-3 rounded-full whitespace-nowrap border border-electric-cyan/50">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar
                          size={14}
                          className="sm:w-4 sm:h-4 flex-shrink-0"
                        />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin
                          size={14}
                          className="sm:w-4 sm:h-4 flex-shrink-0"
                        />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-300 mb-3 sm:mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-2">
                      <h4 className="text-xs sm:text-sm font-semibold text-gray-200">
                        Key Achievements:
                      </h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="text-xs sm:text-sm text-gray-400 flex items-start space-x-2"
                          >
                            <span className="w-1.5 h-1.5 bg-electric-cyan rounded-full mt-1.5 sm:mt-2 flex-shrink-0" />
                            <span className="leading-relaxed">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;


