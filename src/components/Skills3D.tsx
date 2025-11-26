import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
  { name: "React", color: "#61DAFB" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "Python", color: "#3776AB" },
  { name: "Node.js", color: "#339933" },
  { name: "Next.js", color: "#FFFFFF" },
  { name: "Tailwind", color: "#06B6D4" },
  { name: "MongoDB", color: "#47A248" },
  { name: "Three.js", color: "#FFFFFF" },
  { name: "GSAP", color: "#88CE02" },
  { name: "Redux", color: "#764ABC" },
  { name: "Git", color: "#F05032" },
  { name: "AWS", color: "#FF9900" },
  { name: "Docker", color: "#2496ED" },
  { name: "LangChain", color: "#FFFFFF" },
  { name: "FastAPI", color: "#009688" },
  { name: "PostgreSQL", color: "#336791" },
  { name: "Framer", color: "#0055FF" },
  { name: "Vite", color: "#646CFF" },
  { name: "Prisma", color: "#2D3748" },
  { name: "GraphQL", color: "#E10098" },
  { name: "Firebase", color: "#FFCA28" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "OpenAI", color: "#412991" },
  { name: "TensorFlow", color: "#FF6F00" },
  { name: "PyTorch", color: "#EE4C2C" },
];

function Word({ children, ...props }: any) {
  const color = new THREE.Color();
  const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, "material-toneMapped": false };
  const ref = useRef<any>();
  const [hovered, setHovered] = useState(false);
  const over = (e: any) => (e.stopPropagation(), setHovered(true));
  const out = () => setHovered(false);

  useFrame(({ camera }) => {
    // Make text face the camera
    ref.current.quaternion.copy(camera.quaternion);
    // Animate color
    ref.current.material.color.lerp(color.set(hovered ? '#00F0FF' : props.color), 0.1);
  });

  return (
    <Text ref={ref} onPointerOver={over} onPointerOut={out} onClick={() => console.log('clicked')} {...props} {...fontProps} children={children} />
  );
}

function Cloud({ count = 4, radius = 20 }) {
  // Create a count x count random words with spherical distribution
  const words = useMemo(() => {
    const temp = [];
    const spherical = new THREE.Spherical();
    const phiSpan = Math.PI / (skills.length + 1);
    const thetaSpan = (Math.PI * 2) / skills.length;
    
    for (let i = 0; i < skills.length; i++) {
        // Fibonacci Sphere distribution for even spread
        const phi = Math.acos(-1 + (2 * i) / skills.length);
        const theta = Math.sqrt(skills.length * Math.PI) * phi;
        
        spherical.set(radius, phi, theta);
        
        temp.push([new THREE.Vector3().setFromSpherical(spherical), skills[i].name, skills[i].color]);
    }
    return temp;
  }, [count, radius]);
  
  return (
    <>
        {words.map(([pos, word, color], index) => (
            // @ts-ignore
            <Word key={index} position={pos} color={color} children={word} />
        ))}
    </>
  );
}

const Skills3D = () => {
  return (
    <div className="w-full h-[600px] relative cursor-pointer">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 35], fov: 90 }}>
        <fog attach="fog" args={['#202025', 0, 80]} />
        <Cloud count={8} radius={20} />
        <OrbitControls autoRotate enableZoom={false} autoRotateSpeed={2} />
      </Canvas>
    </div>
  );
};

export default Skills3D;
