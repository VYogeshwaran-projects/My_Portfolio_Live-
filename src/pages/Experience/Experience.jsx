import React from "react";
import { Code2, Layers, Monitor, Briefcase, CalendarDays, Sparkles, Orbit, ChevronRight } from "lucide-react";
import "./Experience.css";

const experiences = [
  {
    id: "octanet", icon: Monitor, title: "Web Developer Intern",
    company: "Octanet Services Pvt. Ltd.", period: "May 2024 - Jun 2024",
    year: "2024", type: "Internship", color: "#a78bfa",
    description: "Developed responsive web interfaces with a focus on usability and maintainable frontend architecture.",
    responsibilities: ["Developed responsive UI components using HTML5, CSS3 and JavaScript.", "Built modular and maintainable frontend interfaces.", "Collaborated with backend teams for API integration.", "Participated in software testing and quality assurance.", "Gained hands-on experience in agile development workflows."],
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "API Integration"]
  },
  {
    id: "unified", icon: Layers, title: "Full Stack Developer Intern",
    company: "Unified Mentor Pvt. Ltd.", period: "Feb 2025 - May 2025",
    year: "2025", type: "Internship", color: "#34d399",
    description: "Developed scalable backend solutions and REST APIs using Java and Spring Boot.",
    responsibilities: ["Designed and developed scalable REST APIs.", "Integrated MySQL databases with optimized query logic.", "Implemented backend validation and error-handling mechanisms.", "Collaborated with cross-functional development teams.", "Contributed across the software development lifecycle."],
    skills: ["Java", "Spring Boot", "MySQL", "REST APIs", "Postman", "SDLC"]
  },
  {
    id: "weverus", icon: Code2, title: ".NET Software Developer",
    company: "Weverus Tech Solutions Pvt. Ltd.", period: "Dec 2025 - Present",
    year: "2025", type: "Full-time", color: "#38bdf8", current: true,
    description: "Developing ERP applications and implementing backend business logic to automate enterprise workflows.",
    responsibilities: ["Developing business applications using C# and .NET Framework.", "Implementing backend business logic across ERP modules.", "Designing and optimizing SQL queries and stored procedures.", "Developing and maintaining Windows Forms applications.", "Contributing to requirement analysis, development, testing and deployment."],
    skills: ["C#", "ASP.NET", "SQL Server", "WinForms", ".NET Framework", "ERP"]
  }
];

function ExperienceCard({ experience, index }) {
  const Icon = experience.icon;
  return (
    <article className="career-timeline-item" style={{ "--career-color": experience.color, "--career-delay": `${index * 140}ms` }}>
      <div className="career-year-area" aria-hidden="true">
        <div className="career-year-planet">
          <div className="career-planet-surface" />
          <div className="career-planet-orbit"><span /></div>
          <div className="career-planet-orbit second-orbit" />
          <strong>{experience.year}</strong>
        </div>
        <div className="career-planet-caption">{experience.current ? "Current role" : experience.type}</div>
      </div>
      <div className="career-milestone" aria-hidden="true">
        <div className="career-node-pulse" />
        <div className="career-node-ring" />
        <div className="career-node-center" />
      </div>
      <div className="career-card">
        <div className="career-card-glow" aria-hidden="true" />
        <div className="career-card-shimmer" aria-hidden="true" />
        <div className="career-card-corner" aria-hidden="true" />
        <div className="career-card-header">
          <div className="career-company-icon"><Icon size={25} /></div>
          <div className="career-card-meta">
            <span className="career-employment-type">{experience.type}</span>
            <span className="career-period"><CalendarDays size={13} />{experience.period}</span>
          </div>
          {experience.current && <div className="career-active-badge"><span />Current</div>}
        </div>
        <h3>{experience.title}</h3>
        <div className="career-company-name"><Briefcase size={15} />{experience.company}</div>
        <p className="career-description">{experience.description}</p>
        <div className="career-responsibilities">
          <h4>Key Responsibilities</h4>
          {experience.responsibilities.map(item => <div className="career-responsibility" key={item}><ChevronRight size={15} /><span>{item}</span></div>)}
        </div>
        <div className="career-technologies">{experience.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
      </div>
    </article>
  );
}

export default function ExperienceSection() {
  return (
    <main className="cosmic-experience-page">
      <header className="career-page-header">
        <div className="career-section-badge"><Orbit size={16} />My Career Universe</div>
        <h1>Professional <span>Journey</span></h1>
        <p>Every milestone is a step toward a greater universe.</p>
        <div className="career-header-divider" aria-hidden="true"><span /><Sparkles size={17} /><span /></div>
      </header>
      <section className="career-timeline" aria-label="Professional experience">
        <div className="career-timeline-line" aria-hidden="true"><div className="career-timeline-energy" /></div>
        {experiences.map((experience, index) => <ExperienceCard key={experience.id} experience={experience} index={index} />)}
      </section>
      <footer className="career-page-footer"><Sparkles size={20} /><h3>The Journey Continues</h3><p>Always learning. Always evolving. Always exploring.</p></footer>
    </main>
  );
}
