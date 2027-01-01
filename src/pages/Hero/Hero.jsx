
import React, { useEffect, useState } from "react";

import {
  ArrowDown,
  Code2,
  Sparkles,
  Terminal,
} from "lucide-react";

import "./Hero.css";

import profileImage from "../../assets/images/office.jpg";

/* ==========================================
   ANIMATED DEVELOPER ROLES
========================================== */

const roles = [
  "Full-Stack Developer & UI/UX Enthusiast",
  "Local AI Developer & Problem Solver",
  "Cloud Enthusiast & Creative Developer",
];

/* ==========================================
   DEVELOPER CODE EDITOR CONTENT
========================================== */

const codeLines = [
  "const profile = {",
  "    name: 'V Yogesh Waran',",
  "    title: '.NET Full-Stack Developer',",
  "    skills: [",
  "        'React', 'JQuery', 'Redux', 'Express',",
  "        'SQL', 'MongoDB', 'Docker', 'AWS',",
  "        'TypeScript', 'ASP.NET', 'Git', 'C#',",
  "        'ERP','DevOps','AI Enthusiast','Python'",
  "    ],",
  "    hardWorker: true,",
  "    quickLearner: true,",
  "    problemSolver: true,",
  "    yearsOfExperience: 1,",
  "    hireable: function() {",
  "        return (",
  "            this.hardWorker &&",
  "            this.problemSolver &&",
  "            this.skills.length >= 5 &&",
  "            this.yearsOfExperience >= 1",
  "        );",
  "    }",
  "};",
];

/* ==========================================
   JAVASCRIPT SYNTAX HIGHLIGHTING
========================================== */

function HighlightedCode({ line }) {
  const tokens = line.split(
    /('[^']*'|\b(?:const|function|return|true|false|this)\b|\b\d+\b|\b\w+(?=\s*:))/g
  );

  return tokens.map((token, index) => {
    let className = "code-normal";

    if (token.startsWith("'")) {
      className = "code-string";
    } else if (
      /^(const|function|return)$/.test(token)
    ) {
      className = "code-keyword";
    } else if (
      /^(true|false|\d+)$/.test(token)
    ) {
      className = "code-value";
    } else if (token === "this") {
      className = "code-this";
    } else if (/^\w+$/.test(token)) {
      className = "code-property";
    }

    return (
      <span
        key={index}
        className={className}
      >
        {token}
      </span>
    );
  });
}

/* ==========================================
   MAIN HERO COMPONENT
========================================== */

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  const [visibleLines, setVisibleLines] = useState(0);

  /* ========================================
     ROLE AND CODE EDITOR ANIMATIONS
  ======================================== */

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setVisibleLines(codeLines.length);
      return;
    }

    /* Animated developer role */

    const roleTimer = setInterval(() => {
      setRoleIndex(
        (previous) => (previous + 1) % roles.length
      );
    }, 3500);

    /* Sequential code reveal */

    let currentLine = 0;

    const codeTimer = setInterval(() => {
      currentLine += 1;

      setVisibleLines(currentLine);

      if (currentLine >= codeLines.length) {
        clearInterval(codeTimer);
      }
    }, 55);

    /* Cleanup */

    return () => {
      clearInterval(roleTimer);
      clearInterval(codeTimer);
    };
  }, []);

  /* ========================================
     SMOOTH SCROLL TO ABOUT ME
  ======================================== */

  const scrollToAbout = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const aboutSection =
      document.getElementById("about-me");

    if (aboutSection) {
      aboutSection.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="portfolio-home">

      {/* ====================================
          UPPER HOMEPAGE SECTION
      ==================================== */}

      <section className="home-hero">

        {/* ==================================
            LEFT SIDE - INTRODUCTION
        ================================== */}

        <div className="home-intro">

          {/* Welcome Badge */}

          <div className="welcome-badge entrance delay-1">
            <span className="welcome-dot" />

            Welcome to my universe
          </div>

          {/* Floating UI Magic Label */}

          <div
            className="floating-label label-magic"
            aria-hidden="true"
          >
            <Sparkles size={15} />

            UI Magic
          </div>

          {/* Floating Clean Code Label */}

          <div
            className="floating-label label-code"
            aria-hidden="true"
          >
            <Code2 size={15} />

            Clean Code
          </div>

          {/* Floating Innovation Label */}

          <div
            className="floating-label label-innovation"
            aria-hidden="true"
          >
            Innovation
          </div>

          {/* =================================
              MAIN NAME AND HEADING
          ================================= */}

          <h1 className="home-title entrance delay-2">

            <span className="hello-text">
              Hello
            </span>

            <span className="name-line">
              I'm{" "}

              <span className="gradient-name">
                V Yogesh
              </span>
            </span>

            <span className="name-line gradient-name">
              Waran

              <span
                className="typing-cursor"
                aria-hidden="true"
              />
            </span>

          </h1>

          {/* =================================
              ANIMATED DEVELOPER ROLE
          ================================= */}

          <div className="role-container entrance delay-3">

            <Code2 size={20} />

            <span
              key={roleIndex}
              className="animated-role"
            >
              {roles[roleIndex]}
            </span>

          </div>

          {/* =================================
              INTRODUCTION DESCRIPTION
          ================================= */}

          <p className="home-description entrance delay-4">

            ERP Architect 🔧 |
            Clean UI, Faster Workflows 🚀 | Building scalable web & desktop apps 💻 ✨
            | Built Local AI Models 🤖

          </p>

          {/* 
            Learn More and Get Resume buttons
            are now located inside Header.jsx.

            No duplicate action buttons here.
          */}

        </div>

        {/* ==================================
            RIGHT SIDE - CODE EDITOR
        ================================== */}

        <div className="editor-container entrance delay-3">

          <div className="developer-editor">

            {/* Editor Title Bar */}

            <div className="editor-header">

              <div className="window-controls">

                <span className="window-dot red" />

                <span className="window-dot yellow" />

                <span className="window-dot green" />

              </div>

              <span className="editor-filename">
                developer.js
              </span>

              <Terminal
                size={17}
                className="terminal-icon"
              />

            </div>

            {/* =================================
                ANIMATED CODE EDITOR BODY
            ================================= */}

            <div className="editor-body">

              {codeLines.map((line, index) => (

                <div
                  key={index}
                  className="editor-line"
                >

                  {/* Line Number */}

                  <span
                    className="line-number"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>

                  {/* Highlighted JavaScript */}

                  <code>

                    {index < visibleLines && (
                      <HighlightedCode line={line} />
                    )}

                    {/* Blinking Code Cursor */}

                    {index === visibleLines - 1 &&
                      visibleLines < codeLines.length && (

                        <span
                          className="code-cursor"
                          aria-hidden="true"
                        />

                      )}

                  </code>

                </div>

              ))}

            </div>

            {/* =================================
                EDITOR STATUS BAR
            ================================= */}

            <div className="editor-footer">

              <span className="editor-status">

                <span className="status-dot" />

                {visibleLines >= codeLines.length
                  ? "Ready to build"
                  : "Loading profile..."}

              </span>

              <span>
                JavaScript · UTF-8
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* ====================================
          ANIMATED SCROLL INDICATOR
      ==================================== */}

      <button
        type="button"
        className="home-scroll-indicator"
        onClick={scrollToAbout}
        aria-label="Scroll to About Me"
      >

        <ArrowDown size={20} />

      </button>

      {/* ====================================
          LOWER HOMEPAGE - ABOUT ME
      ==================================== */}

      <section
        id="about-me"
        className="home-about-section"
      >

        {/* About Section Heading */}

        <div className="about-heading">

          <div className="about-accent" />

          <h2>

            Developer, Designer,

            <br />

            Creator,{" "}

            <span className="gradient-name">
              Innovator
            </span>

          </h2>

        </div>

        {/* ==================================
            ABOUT SECTION TWO COLUMN LAYOUT
        ================================== */}

        <div className="about-layout">

          {/* =================================
              LEFT SIDE - PROFILE PHOTOGRAPH
          ================================= */}

          <div className="about-photo-container">

            <div className="photo-border">

              <img
                src={profileImage}
                alt="Yogesh Waran"
                className="about-photo"
                loading="lazy"
              />

            </div>

            {/* Animated Corner Decorations */}

            <div
              className="photo-decoration top-decoration"
              aria-hidden="true"
            />

            <div
              className="photo-decoration bottom-decoration"
              aria-hidden="true"
            />

          </div>

          {/* =================================
              RIGHT SIDE - ABOUT DESCRIPTION
          ================================= */}

          <div className="about-description">

            <p>

              Hello! I'm Yogesh Waran, I’m a Full-Stack .NET & ERP Developer 
              who builds reliable desktop and web applications 
              using C#, ASP.NET Core MVC, WPF, Windows Forms, and SQL Server. 
              I focus on turning complex operational workflows into fast, 
              clean, and maintainable software.

              <strong>
                {" "}As the ERP Expertise of this Industry,
              </strong>

              {" "}I'm dedicated to simplifying development
              workflows.

            </p>

            <p>

              My focus is on making web development
              faster, easier, and accessible to all
              developers. Outside of enterprise development, 
              I strengthen my frontend skills with React 
              and build self-contained 
              local AI applications using Python, Streamlit, and Ollama.

            </p>

            {/* Developer Quote */}

            <blockquote className="about-quote">

              I'm a lifelong learner and innovator,
              driven by a desire to contribute to the
              developer community with new ideas and
              tools that deliver real value. 

            </blockquote>

          </div>

        </div>

      </section>

    </div>
  );
}
