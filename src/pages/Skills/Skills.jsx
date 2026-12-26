
import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import IconCloudDemo from "@/components/globe";

import {
  Code2,
  Paintbrush,
  Database,
  Layout,
  Cpu,
  Cloud,
  Orbit,
  Sparkles,
  Globe2,
} from "lucide-react";

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaLinux,
  FaFigma,
  FaAws,
  FaDatabase,
} from "react-icons/fa";

import {
  SiJquery,
  SiDotnet,
  SiPostman,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiOllama,
  SiVercel,
  SiVite,
} from "react-icons/si";

import { TbBrandVscode, TbBrandVisualStudio } from "react-icons/tb";
import { BsFileEarmarkCode, BsGrid1X2 } from "react-icons/bs";
import { MdAnimation } from "react-icons/md";
import { FcWorkflow } from "react-icons/fc";

import "../../assets/css/Skills.css";

/* ==========================================
   SKILLS DATA
========================================== */

const skillCategories = [
  {
    icon: Code2,
    title: "Frontend Development",
    color: "#38bdf8",
    skills: [
      { name: "React", icon: FaReact, color: "#61DAFB", level: 85 },
      { name: "jQuery", icon: SiJquery, color: "#0769AD", level: 90 },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6", level: 80 },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38B2AC", level: 90 },
      { name: "HTML5", icon: BsFileEarmarkCode, color: "#E34F26", level: 95 },
      { name: "CSS3", icon: BsFileEarmarkCode, color: "#1572B6", level: 90 },
    ],
  },
  {
    icon: Database,
    title: "Backend Development",
    color: "#34d399",
    skills: [
      { name: "C#", icon: SiDotnet, color: "#A78BFA", level: 95 },
      { name: "SQL Server", icon: FaDatabase, color: "#F87171", level: 90 },
      { name: "Node.js", icon: FaNodeJs, color: "#339933", level: 80 },
      { name: "Python", icon: FaPython, color: "#60a5fa", level: 75 },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#60a5fa", level: 75 },
      { name: "REST APIs", icon: BsGrid1X2, color: "#FF6C37", level: 85 },
    ],
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    color: "#c084fc",
    skills: [
      { name: "Figma", icon: FaFigma, color: "#F24E1E", level: 80 },
      { name: "Responsive Design", icon: Layout, color: "#38B2AC", level: 90 },
      { name: "Wireframing", icon: BsGrid1X2, color: "#9CA3AF", level: 80 },
      { name: "Prototyping", icon: MdAnimation, color: "#F59E0B", level: 85 },
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    color: "#fb923c",
    skills: [
      { name: "AWS", icon: FaAws, color: "#FF9900", level: 70 },
      { name: "Docker", icon: FaDocker, color: "#2496ED", level: 75 },
      { name: "CI/CD", icon: FcWorkflow, color: "#34d399", level: 70 },
      { name: "Kubernetes", icon: BsGrid1X2, color: "#326CE5", level: 60 },
      { name: "Git", icon: FaGitAlt, color: "#F05032", level: 85 },
      { name: "Linux", icon: FaLinux, color: "#FCC624", level: 75 },
    ],
  },
  {
    icon: Cpu,
    title: "Tools & Technologies",
    color: "#f472b6",
    skills: [
      { name: "VS Code", icon: TbBrandVscode, color: "#007ACC", level: 95 },
      { name: "Postman", icon: SiPostman, color: "#FF6C37", level: 85 },
      { name: "Ollama", icon: SiOllama, color: "#ffffff", level: 70 },
      { name: "Visual Studio", icon: TbBrandVisualStudio, color: "#A78BFA", level: 80 },
      { name: "Vercel", icon: SiVercel, color: "#ffffff", level: 85 },
      { name: "Vite", icon: SiVite, color: "#646CFF", level: 90 },
    ],
  },
  {
    icon: Paintbrush,
    title: "Creative Skills",
    color: "#facc15",
    skills: [
      { name: "UI Animation", icon: MdAnimation, color: "#FF4081", level: 90 },
      { name: "SVG Animation", icon: MdAnimation, color: "#00C853", level: 80 },
      { name: "3D Modeling", icon: Cpu, color: "#7C4DFF", level: 65 },
      { name: "Motion Graphics", icon: MdAnimation, color: "#FF6D00", level: 75 },
    ],
  },
];

/* ==========================================
   ANIMATED PERCENTAGE COUNTER
========================================== */

function AnimatedPercentage({ value, visible }) {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    if (!visible) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      setPercentage(value);
      return;
    }

    let frame;
    const start = performance.now();
    const duration = 1400;

    const animate = (time) => {
      const progress = Math.min(
        (time - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setPercentage(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [value, visible]);

  return <>{percentage}%</>;
}

/* ==========================================
   ROTATING SKILLS UNIVERSE
========================================== */

function SkillsUniverse() {
  return (
    <div className="skills-universe">
      <div className="universe-nebula" />
      <div className="universe-orbits" aria-hidden="true">
        <div className="universe-ring ring-one" />
        <div className="universe-ring ring-two" />
        <div className="universe-ring ring-three" />
        <div className="universe-outer-ring" />
      </div>
      <div className="universe-core" style={{ width: "min(440px, 85%, 80vh)" }}>
        <div className="planet-glow" />
        <div className="planet-surface" />
        <div className="universe-icon-cloud" style={{ inset: "-8%", overflow: "visible" }}>
          <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", filter: "brightness(1.35)" }}>
            <IconCloudDemo />
          </div>
        </div>
      </div>
      <div className="universe-skill-info">
        <Orbit size={17} />
        <span>Explore my technology universe</span>
      </div>
    </div>
  );
}

/* ==========================================
   INDIVIDUAL SKILL PROGRESS
========================================== */

function SkillProgress({ skill, visible, index }) {
  const Icon = skill.icon;

  return (
    <div
      className="cosmic-skill-item"
      style={{
        "--skill-color": skill.color,
        "--skill-delay": `${index * 80}ms`,
      }}
    >
      <div className="cosmic-skill-heading">
        <div className="cosmic-skill-name">
          <Icon />

          <span>{skill.name}</span>
        </div>

        <strong className="cosmic-percentage">
          <AnimatedPercentage
            value={skill.level}
            visible={visible}
          />
        </strong>
      </div>

      <div
        className="cosmic-progress-track"
        role="progressbar"
        aria-label={skill.name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={visible ? skill.level : 0}
      >
        <div
          className="cosmic-progress-fill"
          style={{
            width: visible ? `${skill.level}%` : "0%",
          }}
        >
          <span className="cosmic-progress-star" />
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   SKILL CATEGORY CARD
========================================== */

function SkillCard({ icon: Icon, title, skills, color }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`cosmic-card-wrapper ${
        visible ? "cosmic-card-visible" : ""
      }`}
      style={{
        "--category-color": color,
      }}
    >
      <Card className="cosmic-skill-card">
        <div className="cosmic-card-shimmer" />
        <div className="cosmic-card-decoration" />

        <CardContent className="cosmic-card-content">
          <div className="cosmic-card-header">
            <div className="cosmic-category-icon">
              <Icon size={27} />
            </div>

            <div>
              <h3>{title}</h3>

              <span>
                {skills.length} Technologies
              </span>
            </div>
          </div>

          <div className="cosmic-skill-grid">
            {skills.map((skill, index) => (
              <SkillProgress
                key={skill.name}
                skill={skill}
                visible={visible}
                index={index}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ==========================================
   MAIN SKILLS PAGE
========================================== */

const SkillsSection = () => {
  const totalSkills = skillCategories.reduce(
    (total, category) => total + category.skills.length,
    0
  );

  return (
    <main className="cosmic-skills-page">

      <section className="cosmic-skills-hero">

        {/* Left Introduction */}

        <div className="cosmic-skills-intro">
          <div className="cosmic-section-badge">
            <span />
            My Technology Universe
          </div>

          <h1>
            Skills &
            <span>Technologies</span>
          </h1>

          <p>
            Exploring the universe of technology,
            transforming ideas into powerful digital
            experiences.
          </p>

          <div className="cosmic-intro-stats">
            <div>
              <Code2 />
              <strong>{totalSkills}</strong>
              <span>Technologies</span>
            </div>

            <div>
              <Globe2 />
              <strong>{skillCategories.length}</strong>
              <span>Domains</span>
            </div>

            <div>
              <Sparkles />
              <strong>∞</strong>
              <span>Learning</span>
            </div>
          </div>
        </div>

        {/* Rotating universe */}

        <SkillsUniverse />

      </section>

      {/* Skills heading */}

      <div className="cosmic-section-heading">
        <div>
          <span className="cosmic-eyebrow">
            TECHNICAL EXPERTISE
          </span>

          <h2>Explore My Skills</h2>

          <p>Self-assessed proficiency levels</p>
        </div>

        <div className="cosmic-heading-line" />
      </div>

      {/* Existing six skill categories */}

      <section className="cosmic-category-grid">
        {skillCategories.map((category) => (
          <SkillCard
            key={category.title}
            icon={category.icon}
            title={category.title}
            skills={category.skills}
            color={category.color}
          />
        ))}
      </section>

      <footer className="cosmic-skills-footer">
        <Sparkles size={16} />

        Always learning. Always exploring.
      </footer>

    </main>
  );
};

export default SkillsSection;
