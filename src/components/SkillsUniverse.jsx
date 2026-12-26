
import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Html,
  OrbitControls,
  Stars,
} from "@react-three/drei";

import * as THREE from "three";

import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiDotnet,
  SiDocker,
  SiGit,
  SiGithub,
  SiMongodb,
  SiPython,
} from "react-icons/si";

import {
  FaDatabase,
  FaMicrosoft,
} from "react-icons/fa";

/* ==========================================
   ORBITING TECHNOLOGIES
========================================== */

const technologies = [
  { name: "React", icon: SiReact, color: "#61DAFB", level: 85 },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", level: 85 },
  { name: "C#", icon: FaMicrosoft, color: "#A78BFA", level: 90 },
  { name: "ASP.NET", icon: SiDotnet, color: "#818CF8", level: 85 },
  { name: "SQL Server", icon: FaDatabase, color: "#F87171", level: 90 },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", level: 75 },
  { name: "Docker", icon: SiDocker, color: "#2496ED", level: 65 },
  { name: "Git", icon: SiGit, color: "#F05032", level: 80 },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF", level: 85 },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", level: 70 },
  { name: "Python", icon: SiPython, color: "#60A5FA", level: 75 },
];

/* ==========================================
   DIGITAL PARTICLE EARTH
========================================== */

function DigitalEarth({ reducedMotion }) {
  const earthRef = useRef();

  const positions = useMemo(() => {
    const points = [];
    const radius = 1.48;
    const count = 6500;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      points.push(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      );
    }

    return new Float32Array(points);
  }, []);

  useFrame((state, delta) => {
    if (!earthRef.current || reducedMotion) return;

    earthRef.current.rotation.y += delta * 0.13;
    earthRef.current.rotation.x = THREE.MathUtils.lerp(
      earthRef.current.rotation.x,
      state.pointer.y * 0.18,
      0.025
    );
  });

  return (
    <group ref={earthRef} rotation={[0, 0, 0.15]}>

      {/* Dark planet surface */}

      <mesh>
        <sphereGeometry args={[1.46, 64, 64]} />
        <meshStandardMaterial
          color="#03142f"
          emissive="#06234d"
          emissiveIntensity={0.4}
          roughness={0.7}
        />
      </mesh>

      {/* Digital globe particles */}

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#38bdf8"
          size={0.018}
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Globe wireframe */}

      <mesh>
        <sphereGeometry args={[1.49, 32, 20]} />
        <meshBasicMaterial
          color="#2563eb"
          wireframe
          transparent
          opacity={0.075}
        />
      </mesh>

      {/* Atmospheric glow */}

      <mesh>
        <sphereGeometry args={[1.53, 64, 64]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.045}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

    </group>
  );
}

/* ==========================================
   PLANETARY ORBIT RINGS
========================================== */

function OrbitRing({ radius, color, rotation }) {
  const points = useMemo(() => {
    const vertices = [];

    for (let i = 0; i <= 160; i++) {
      const angle = (i / 160) * Math.PI * 2;

      vertices.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          0
        )
      );
    }

    return new THREE.BufferGeometry().setFromPoints(vertices);
  }, [radius]);

  return (
    <line geometry={points} rotation={rotation}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={0.55}
      />
    </line>
  );
}

/* ==========================================
   FLOATING TECHNOLOGY ICON
========================================== */

function TechnologySatellite({
  technology,
  index,
  total,
  reducedMotion,
}) {
  const satelliteRef = useRef();
  const [hovered, setHovered] = useState(false);

  const Icon = technology.icon;

  const initialAngle = (index / total) * Math.PI * 2;

  const radius = index % 2 === 0 ? 2.45 : 2.85;

  useFrame(({ clock }) => {
    if (!satelliteRef.current) return;

    const time = reducedMotion ? 0 : clock.getElapsedTime();

    const angle = initialAngle + time * 0.12;

    const floating = Math.sin(time * 1.5 + index) * 0.12;

    satelliteRef.current.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius * 0.56 + floating,
      Math.sin(angle) * radius * 0.48
    );
  });

  return (
    <group ref={satelliteRef}>
      <Html center distanceFactor={7} zIndexRange={[30, 1]}>

        <button
          type="button"
          className={`technology-satellite ${
            hovered ? "satellite-hovered" : ""
          }`}
          style={{
            "--technology-color": technology.color,
          }}
          aria-label={`${technology.name}: ${technology.level}%`}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >

          <Icon className="satellite-icon" />

          <span className="satellite-orbit" />

          <span className="satellite-tooltip">

            <strong>{technology.name}</strong>

            <span>{technology.level}% Proficiency</span>

            <span className="satellite-progress">
              <span
                style={{
                  width: `${technology.level}%`,
                }}
              />
            </span>

          </span>

        </button>

      </Html>
    </group>
  );
}

/* ==========================================
   HOLOGRAPHIC PLANET BASE
========================================== */

function HolographicBase({ reducedMotion }) {
  const baseRef = useRef();

  useFrame((state, delta) => {
    if (baseRef.current && !reducedMotion) {
      baseRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group
      position={[0, -1.95, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      ref={baseRef}
    >
      {[1.25, 1.65, 2.05, 2.4].map((radius, index) => (
        <mesh key={radius}>
          <ringGeometry
            args={[radius, radius + 0.015, 100]}
          />

          <meshBasicMaterial
            color={index % 2 === 0 ? "#22d3ee" : "#6366f1"}
            transparent
            opacity={0.65 - index * 0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ==========================================
   COMPLETE UNIVERSE SCENE
========================================== */

function UniverseScene({ reducedMotion }) {
  return (
    <>
      <ambientLight intensity={1.1} />

      <pointLight
        position={[4, 4, 4]}
        color="#38bdf8"
        intensity={12}
      />

      <pointLight
        position={[-4, -2, 2]}
        color="#8b5cf6"
        intensity={8}
      />

      <Stars
        radius={35}
        depth={25}
        count={1800}
        factor={2}
        saturation={0.5}
        fade
        speed={reducedMotion ? 0 : 0.5}
      />

      <DigitalEarth reducedMotion={reducedMotion} />

      <OrbitRing
        radius={2.45}
        color="#38bdf8"
        rotation={[0.65, 0.2, -0.15]}
      />

      <OrbitRing
        radius={2.85}
        color="#8b5cf6"
        rotation={[1.05, -0.3, 0.2]}
      />

      <OrbitRing
        radius={2.65}
        color="#22d3ee"
        rotation={[0.35, 0.7, -0.4]}
      />

      {technologies.map((technology, index) => (
        <TechnologySatellite
          key={technology.name}
          technology={technology}
          index={index}
          total={technologies.length}
          reducedMotion={reducedMotion}
        />
      ))}

      <HolographicBase reducedMotion={reducedMotion} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.5}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.35}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.65}
      />
    </>
  );
}

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function SkillsUniverse() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  return (
    <div className="skills-universe">

      <div className="universe-ambient-glow" />

      <Canvas
        camera={{
          position: [0, 0.5, 8.5],
          fov: 45,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        <UniverseScene reducedMotion={reducedMotion} />
      </Canvas>

      <div className="universe-caption">
        <span className="universe-live-dot" />

        Interactive Technology Universe

        <span className="universe-caption-divider">·</span>

        Drag to rotate
      </div>

    </div>
  );
}
