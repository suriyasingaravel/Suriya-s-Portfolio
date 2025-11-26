import React from "react";
import Skills3D from "./Skills3D";

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-bold mb-4 tracking-tighter">
            <span className="bg-gradient-to-r from-electric-cyan to-neon-purple bg-clip-text text-transparent">
              SKILLS UNIVERSE
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-electric-cyan to-neon-purple mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A 3D exploration of my technical expertise. Drag to rotate and explore.
          </p>
        </div>

        <div className="w-full flex justify-center">
          <Skills3D />
        </div>
      </div>
    </section>
  );
};

export default Skills;
