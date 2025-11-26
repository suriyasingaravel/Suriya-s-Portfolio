import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const Education = () => {
  const education = [
    {
      id: 1,
      school: "Progression School",
      degree: "Gen AI/ Agentic AI",
      period: "Jun 2025 – Nov 2025",
      location: "Delhi, India",
      description: "Specialized training in Generative AI and Agentic Systems.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      school: "Masai School",
      degree: "Fullstack Web Development - MERN",
      period: "Mar 2023 – Feb 2024",
      location: "Bengaluru, India",
      description: "Intensive bootcamp focused on MERN stack development.",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      school: "Anna University",
      degree: "Bachelor of Technology - Textile Technology & Engineering",
      period: "Aug 2015 – Sep 2019",
      location: "Chennai, India",
      description: "Foundation in engineering principles and technology.",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section id="education" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-6xl font-bold mb-4 tracking-tighter">
            <span className="bg-gradient-to-r from-electric-cyan to-neon-purple bg-clip-text text-transparent">
              EDUCATION
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-electric-cyan to-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-electric-cyan/20 to-neon-purple/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full bg-slate-800/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-electric-cyan/50 transition-colors duration-300">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${edu.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-electric-cyan transition-colors">
                  {edu.school}
                </h3>
                <p className="text-electric-cyan font-medium mb-4">
                  {edu.degree}
                </p>

                <div className="space-y-2 text-sm text-gray-400 mb-6">
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={14} />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
