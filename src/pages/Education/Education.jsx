
import React from "react";

import {
  GraduationCap,
  CalendarDays,
  BookOpen,
  Award,
  Sparkles,
  Orbit,
  CheckCircle2,
  University,
  Code2,
} from "lucide-react";

import { motion } from "framer-motion";

import "./Education.css";

/* ==========================================
   EDUCATION DATA
========================================== */

const educationData = [
  {
    id: 1,
    icon: BookOpen,
    degree: "Bachelor of Computer Science",
    shortDegree: "B.Sc. Computer Science",
    university: "University of Madras",
    period: "Jun 2020 - Nov 2023",
    year: "2023",
    type: "Undergraduate",
    cgpa: 8.5,
    color: "#a78bfa",

    description:
      "Built a strong foundation in computer science, programming, database management and software development.",

    subjects: [
      "Computer Programming",
      "Data Structures",
      "Database Management",
      "Object-Oriented Programming",
    ],

    skills: [
      "C",
      "C++",
      "Java",
      "SQL",
      "Computer Science",
    ],
  },

  {
    id: 2,
    icon: GraduationCap,
    degree: "Master of Computer Applications",
    shortDegree: "MCA",
    university: "Dr. M.G.R. Educational And Research Institute",
    period: "Sep 2023 - Aug 2025",
    year: "2025",
    type: "Postgraduate",
    cgpa: 8.3,
    color: "#38bdf8",

    description:
      "Advanced my knowledge of software development, web technologies, database systems and modern application development.",

    subjects: [
      "Software Engineering",
      "Web Application Development",
      "Database Systems",
      "Artificial Intelligence and NLP",
    ],

    skills: [
      "Software Development",
      "Java",
      "Python",
      "SQL",
      "Web Technologies",
    ],
  },
];

/* ==========================================
   EDUCATION CARD
========================================== */

const EducationCard = ({ education, index }) => {
  const Icon = education.icon;

  return (
    <motion.article
      className="edu-timeline-item"
      style={{
        "--edu-color": education.color,
      }}
      initial={{
        opacity: 0,
        y: 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.2,
        ease: "easeOut",
      }}
    >

      {/* Floating year planet */}

      <div
        className="edu-planet-area"
        aria-hidden="true"
      >

        <div className="edu-planet">

          <div className="edu-planet-surface" />

          <div className="edu-planet-orbit">
            <span />
          </div>

          <div className="edu-planet-orbit orbit-two" />

          <strong>{education.year}</strong>

        </div>

        <div className="edu-planet-label">
          {education.type}
        </div>

      </div>

      {/* Glowing timeline milestone */}

      <div
        className="edu-milestone-area"
        aria-hidden="true"
      >

        <div className="edu-milestone">

          <div className="edu-node-pulse" />

          <div className="edu-node-ring" />

          <div className="edu-node-center" />

        </div>

        <div className="edu-node-connection" />

      </div>

      {/* Education card */}

      <div className="edu-card">

        <div className="edu-card-glow" />

        <div className="edu-card-shimmer" />

        <div className="edu-card-corner" />

        {/* Card header */}

        <div className="edu-card-header">

          <div className="edu-degree-icon">
            <Icon size={28} />
          </div>

          <div className="edu-card-meta">

            <span className="edu-degree-type">
              {education.type}
            </span>

            <span className="edu-period">
              <CalendarDays size={13} />
              {education.period}
            </span>

          </div>

          <div className="edu-completed-badge">
            <CheckCircle2 size={13} />
            Completed
          </div>

        </div>

        {/* Degree */}

        <h2 className="edu-degree-title">
          {education.degree}
        </h2>

        {/* University */}

        <div className="edu-university">
          <University size={16} />
          <span>{education.university}</span>
        </div>

        {/* Description */}

        <p className="edu-description">
          {education.description}
        </p>

        {/* CGPA section */}

        <div className="edu-cgpa-section">

          <div className="edu-cgpa-header">

            <div className="edu-cgpa-label">
              <Award size={17} />
              Academic Performance
            </div>

            <div className="edu-cgpa-value">

              <strong>{education.cgpa}</strong>

              <span>/ 10</span>

            </div>

          </div>

          <div
            className="edu-cgpa-track"
            role="meter"
            aria-label="CGPA"
            aria-valuemin={0}
            aria-valuemax={10}
            aria-valuenow={education.cgpa}
          >

            <motion.div
              className="edu-cgpa-progress"
              initial={{ width: 0 }}
              animate={{
                width: `${education.cgpa * 10}%`,
              }}
              transition={{
                duration: 1.5,
                delay: 0.4 + index * 0.2,
                ease: "easeOut",
              }}
            >
              <div className="edu-progress-shimmer" />
            </motion.div>

          </div>

          <div className="edu-cgpa-scale">
            <span>0.0</span>
            <span>5.0</span>
            <span>10.0</span>
          </div>

        </div>

        {/* Academic focus */}

        <div className="edu-subjects">

          <h3>
            <BookOpen size={15} />
            Academic Focus
          </h3>

          <div className="edu-subject-grid">

            {education.subjects.map((subject) => (
              <div
                className="edu-subject"
                key={subject}
              >
                <span />
                {subject}
              </div>
            ))}

          </div>

        </div>

        {/* Technology badges */}

        <div className="edu-skills">

          {education.skills.map((skill) => (
            <span key={skill}>
              {skill}
            </span>
          ))}

        </div>

      </div>

    </motion.article>
  );
};

/* ==========================================
   MAIN EDUCATION PAGE
========================================== */

const EducationSection = () => {
  return (
    <main className="cosmic-education-page">

      {/* Page header */}

      <motion.header
        className="edu-page-header"
        initial={{
          opacity: 0,
          y: -20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
        }}
      >

        <div className="edu-section-badge">
          <Orbit size={16} />
          My Academic Universe
        </div>

        <h1>
          Educational <span>Journey</span>
        </h1>

        <p>
          Building knowledge. Exploring possibilities.
        </p>

        <div className="edu-header-divider">
          <span />
          <Sparkles size={17} />
          <span />
        </div>

      </motion.header>

      {/* Academic summary */}

      <motion.div
        className="edu-summary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >

        <div className="edu-summary-item">

          <GraduationCap size={20} />

          <div>
            <strong>02</strong>
            <span>Degrees</span>
          </div>

        </div>

        <div className="edu-summary-separator" />

        <div className="edu-summary-item">

          <Award size={20} />

          <div>
            <strong>8.5</strong>
            <span>CGPA</span>
          </div>

        </div>

        <div className="edu-summary-separator" />

        <div className="edu-summary-item">

          <Code2 size={20} />

          <div>
            <strong>2025</strong>
            <span>Postgraduate</span>
          </div>

        </div>

      </motion.div>

      {/* Horizontal academic timeline */}

      <section
        className="edu-timeline"
        aria-label="Academic qualifications"
      >

        <div
          className="edu-timeline-line"
          aria-hidden="true"
        >
          <div className="edu-timeline-energy" />
          <div className="edu-timeline-energy second" />
        </div>

        {educationData.map((education, index) => (
          <EducationCard
            key={education.id}
            education={education}
            index={index}
          />
        ))}

      </section>

      {/* Footer */}

      <footer className="edu-page-footer">

        <Sparkles size={18} />

        <h3>Knowledge Is an Infinite Journey</h3>

        <p>
          Learning today. Innovating tomorrow.
        </p>

      </footer>

    </main>
  );
};

export default EducationSection;
