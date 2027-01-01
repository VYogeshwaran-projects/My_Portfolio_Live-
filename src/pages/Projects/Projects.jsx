
import { useState, useCallback } from "react";
import { ReactLenis } from "lenis/react";
import { motion, useReducedMotion } from "framer-motion";
import PropTypes from "prop-types";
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

const projects = [
  {
    title: "Olova! A Lightweight JavaScript Library",
    description:
      "A lightweight JavaScript library for creating beautiful, responsive UI components.",
    image:
      "https://i.postimg.cc/DwgWTfP0/Annotation-2025-03-19-113338.png",
    category: "JavaScript Library",
    year: "2025",
    color: "#38BDF8",
    githubLink: "https://github.com/VYogeshwaran-projects",
    liveLink: "",
  },
  {
    title: "A sleek portfolio built with React and Tailwind CSS",
    description:
      "A modern portfolio showcasing skills, projects and experience through an immersive and responsive design.",
    image: "https://imgtree.co/direct/PAv4fihK.png",
    category: "Web Development",
    year: "2026",
    color: "#A78BFA",
    githubLink: "https://github.com/VYogeshwaran-projects",
    liveLink: "https://my-portfolio-live-chi.vercel.app/",
  },
  {
    title: "CodeWhisperer",
    description:
      "A powerful online code editor featuring real-time code execution, syntax highlighting and multi-language support.",
    image:
      "https://i.postimg.cc/J4jPVFY0/Annotation-2025-04-01-204723.png",
    category: "Developer Tool",
    year: "2025",
    color: "#38BDF8",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "CodeKori",
    description:
      "An interactive online code editor built with React and Tailwind CSS, designed for a smooth coding experience.",
    image:
      "https://i.postimg.cc/cHQr4fpR/Annotation-2025-04-01-205350.png",
    category: "Web Application",
    year: "2025",
    color: "#F472B6",
    githubLink: "",
    liveLink: "",
  },
];

function ArrowIcon({ direction }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}

ArrowIcon.propTypes = {
  direction: PropTypes.oneOf(["left", "right"]).isRequired,
};

function RocketIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6.05 11A22 22 0 0 1 12 15z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5-4-5" />
    </svg>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const nextProject = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  }, []);

  const previousProject = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + projects.length) % projects.length
    );
  }, []);

  const selectProject = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  return (
    <ReactLenis root>
      <main className="relative min-h-screen w-full bg-transparent text-white overflow-hidden">

       
{/* PROJECTS HEADING */}
<section
  className="
    relative z-30 w-full
    pt-28 md:pt-28 pb-5 px-4
    flex flex-col items-center
    text-center overflow-visible isolate
  "
>
  {/* Animated glass badge */}
  <motion.span
    initial={reduceMotion ? false : { opacity: 0, y: -20, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    whileHover={reduceMotion ? {} : { scale: 1.05 }}
    className="edu-section-badge"
  >
    <Orbit size={16} />
    My Creative Universe
  </motion.span>

  {/* Main animated heading */}
  <motion.h1
    initial={reduceMotion ? false : { opacity: 0, y: 35, filter: "blur(10px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    className="
      relative z-30 mt-6
      text-4xl sm:text-5xl md:text-6xl lg:text-7xl
      font-extrabold tracking-tight leading-tight
      text-white
    "
  >
    Explore My{" "}
    <motion.span
      className="inline-block"
      style={{
        background: "linear-gradient(90deg, #22d3ee, #3b82f6, #a78bfa)",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        paddingBottom: "6px",
        paddingRight: "5px"
      }}
      animate={
        reduceMotion
          ? {}
          : {
              backgroundPosition: ["0% center", "200% center", "0% center"]
            }
      }
      transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
    >
      Projects
    </motion.span>
  </motion.h1>

  {/* Animated underline */}
  <motion.div
    initial={{ width: 0, opacity: 0 }}
    animate={{ width: "120px", opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.8 }}
    className="mt-3 h-[3px] rounded-full"
    style={{
      background: "linear-gradient(90deg, #22d3ee, #3b82f6, #a78bfa)",
      boxShadow: "0 0 18px rgba(56,189,248,0.5)"
    }}
  />

  {/* Subtitle */}
  <motion.p
    initial={reduceMotion ? false : { opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.6 }}
    className="
      relative z-10 mt-5 px-2
      text-sm md:text-base font-medium
      text-slate-300 text-center
      max-w-2xl leading-relaxed
    "
  >
    A collection of ideas transformed into digital experiences.
  </motion.p>
</section>


        {/* =====================================
            3D ORBITAL SHOWCASE
            Original card animation preserved
        ===================================== */}

        <section
          className="
            relative z-10
            w-full
            min-h-[520px] md:min-h-[540px]
            flex flex-col
            items-center justify-center
            overflow-hidden
            px-2
          "
        >
          {/* Orbital Stage */}

          <div
            className="
              relative w-full
              h-[440px] md:h-[470px]
              flex items-center justify-center
            "
            style={{ perspective: "1600px" }}
          >
            <div className="relative w-full h-full flex items-center justify-center">

              {projects.map((project, index) => {
                const total = projects.length;

                let offset =
                  (index - activeIndex + total) % total;

                if (offset > total / 2) {
                  offset -= total;
                }

                if (Math.abs(offset) > 1) return null;

                const isActive = offset === 0;

                return (
                  <motion.div
                    key={index}
                    initial={false}
                    animate={{
                      x: isActive ? 0 : offset * 650,
                      scale: isActive ? 1 : 0.76,
                      rotateY: isActive ? 0 : offset * -24,
                      opacity: isActive ? 1 : 0.48,
                      zIndex: isActive ? 20 : 10,
                      filter: isActive
                        ? "blur(0px)"
                        : "blur(1.5px)",
                    }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.85,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                    onClick={() => {
                      if (!isActive) selectProject(index);
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                      transformOrigin: "center center",
                      pointerEvents: "auto",
                    }}
                    className={`
                      absolute
                      w-[88%] sm:w-[82%] md:w-[760px]
                      h-[400px] md:h-[420px]
                      rounded-3xl
                      overflow-hidden
                      border border-white/20
                      shadow-[0_20px_70px_rgba(0,0,0,0.45)]
                      ${isActive ? "cursor-default" : "cursor-pointer"}
                    `}
                  >
                    {/* Card Background */}

                    <div
                      className="
                        absolute inset-0
                        bg-gradient-to-br
                        from-[#10294b]/95
                        via-[#10152e]/95
                        to-[#291a50]/95
                      "
                    />

                    {/* Glowing Border */}

                    <div
                      className="absolute inset-0 rounded-3xl pointer-events-none"
                      style={{
                        boxShadow: `
                          inset 0 0 0 1px ${project.color}35,
                          inset 0 1px 0 rgba(255,255,255,0.18),
                          0 0 30px ${project.color}16
                        `,
                      }}
                    />

                    {/* Card Content */}

                    <div
                      className="
                        relative z-10
                        flex flex-col md:flex-row
                        h-full w-full
                      "
                    >
                      {/* Image */}

                      <div
                        className="
                          relative
                          w-full md:w-[50%]
                          h-[190px] md:h-full
                          overflow-hidden
                          bg-slate-950/80
                        "
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="
                            w-full h-full
                            object-cover
                            transition-transform duration-700
                          "
                        />

                        {/* Image Overlay */}

                        <div
                          className="
                            absolute inset-0
                            bg-gradient-to-t
                            from-[#080d20]/90
                            via-transparent
                            to-transparent
                          "
                        />

                        {/* Project Number */}

                        <div
                          className="
                            absolute top-4 left-4
                            px-4 py-2
                            rounded-full
                            bg-slate-950/75
                            backdrop-blur-xl
                            border border-white/20
                            flex items-center gap-2
                          "
                        >
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor: project.color,
                              boxShadow: `0 0 10px ${project.color}`,
                            }}
                          />

                          <span
                            className="
                              text-xs font-semibold
                              text-white tracking-wide
                            "
                          >
                            PROJECT /{" "}
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {/* Featured Work */}

                        <div
                          className="
                            absolute bottom-5 left-5
                            flex items-center gap-2
                          "
                        >
                          <RocketIcon />

                          <span
                            className="
                              text-xs tracking-[0.2em]
                              text-white/80 font-semibold
                            "
                          >
                            FEATURED WORK
                          </span>
                        </div>
                      </div>

                      {/* Project Details */}

                      <div
                        className="
                          w-full md:w-[50%]
                          p-5 md:p-8
                          flex flex-col justify-between
                          bg-gradient-to-br
                          from-white/[0.07]
                          to-violet-500/[0.09]
                          border-l border-white/10
                        "
                      >
                        <div>
                          {/* Category and Year */}

                          <div
                            className="
                              flex items-center
                              justify-between gap-3
                              mb-5
                            "
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{
                                  backgroundColor: project.color,
                                  boxShadow: `0 0 12px ${project.color}`,
                                }}
                              />

                              <span
                                className="
                                  text-[10px] md:text-xs
                                  font-bold tracking-[0.2em]
                                  uppercase
                                "
                                style={{ color: project.color }}
                              >
                                {project.category}
                              </span>
                            </div>

                            <span className="text-xs text-slate-400">
                              {project.year}
                            </span>
                          </div>

                          {/* Title */}

                          <h2
                            className="
                              text-xl md:text-2xl
                              font-bold leading-tight
                              text-white
                              mb-4
                            "
                          >
                            {project.title}
                          </h2>

                          {/* Description */}

                          <p
                            className="
                              text-sm md:text-[14px]
                              leading-6
                              text-slate-300
                              line-clamp-4
                            "
                          >
                            {project.description}
                          </p>
                        </div>

                        {/* Action Buttons */}

                        <div className="mt-5">
                          <div
                            className="
                              h-px w-full
                              bg-gradient-to-r
                              from-cyan-400/40
                              via-violet-400/30
                              to-transparent
                              mb-5
                            "
                          />

                          <div className="grid grid-cols-2 gap-3">
                            <ProjectLink
                              href={project.githubLink}
                              color="#38DDF5"
                              label="Source Code"
                              icon="github"
                            />

                            <ProjectLink
                              href={project.liveLink}
                              color="#C4A5FF"
                              label="Live Preview"
                              icon="globe"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Orbital Navigation */}

          <div
            className="
              relative z-30
              flex items-center justify-center
              gap-5 md:gap-7
              mt-1
            "
          >
            {/* Previous */}

            <button
              onClick={previousProject}
              aria-label="Previous project"
              className="
                w-11 h-11
                flex items-center justify-center
                rounded-full
                border border-cyan-400/30
                bg-slate-900/70
                text-cyan-300
                backdrop-blur-xl
                hover:bg-cyan-400/20
                hover:border-cyan-400
                hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]
                transition-all duration-300
              "
            >
              <ArrowIcon direction="left" />
            </button>

            {/* Dots */}

            <div className="flex items-center gap-3">
              {projects.map((project, index) => (
                <button
                  key={index}
                  onClick={() => selectProject(index)}
                  aria-label={`View project ${index + 1}`}
                  aria-current={
                    activeIndex === index ? "true" : undefined
                  }
                  className="
                    relative h-3
                    flex items-center justify-center
                  "
                >
                  <motion.span
                    animate={{
                      width: activeIndex === index ? 32 : 9,
                      backgroundColor:
                        activeIndex === index
                          ? project.color
                          : "#64748b",
                    }}
                    transition={{ duration: 0.3 }}
                    className="
                      h-2 rounded-full
                      shadow-[0_0_12px_rgba(56,189,248,0.3)]
                    "
                  />
                </button>
              ))}
            </div>

            {/* Next */}

            <button
              onClick={nextProject}
              aria-label="Next project"
              className="
                w-11 h-11
                flex items-center justify-center
                rounded-full
                border border-violet-400/30
                bg-slate-900/70
                text-violet-300
                backdrop-blur-xl
                hover:bg-violet-400/20
                hover:border-violet-400
                hover:shadow-[0_0_20px_rgba(167,139,250,0.25)]
                transition-all duration-300
              "
            >
              <ArrowIcon direction="right" />
            </button>
          </div>

          {/* Project Counter */}

          <div
            className="
              mt-4
              text-xs font-semibold
              tracking-[0.25em]
              text-slate-400
            "
          >
            <span className="text-cyan-400">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            {" / "}
            {String(projects.length).padStart(2, "0")}
          </div>
        </section>
      </main>
    </ReactLenis>
  );
}


// =====================================
// PROJECT ACTION BUTTON
// =====================================

function ProjectLink({ href, color, label, icon }) {
  const enabled = Boolean(href);

  const content = (
    <>
      {icon === "github" ? (
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      ) : (
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      )}

      <span className="text-xs md:text-sm font-semibold whitespace-nowrap">
        {label}
      </span>

      <span className="text-xs" aria-hidden="true">
        ↗
      </span>
    </>
  );

  const className = `
    min-w-0
    flex items-center justify-center
    gap-2
    px-2 md:px-3
    py-3
    rounded-xl
    border
    transition-all duration-300
    ${
      enabled
        ? "hover:-translate-y-1 hover:brightness-125"
        : "opacity-60 cursor-not-allowed"
    }
  `;

  const style = {
    color,
    borderColor: `${color}55`,
    background: `${color}12`,
    boxShadow: enabled
      ? `inset 0 0 15px ${color}08`
      : "none",
  };

  if (!enabled) {
    return (
      <div
        className={className}
        style={style}
        aria-disabled="true"
        title={`Add your ${label} URL to enable this link`}
      >
        {content}
      </div>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
    >
      {content}
    </motion.a>
  );
}

ProjectLink.propTypes = {
  href: PropTypes.string,
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  icon: PropTypes.oneOf(["github", "globe"]).isRequired,
};
