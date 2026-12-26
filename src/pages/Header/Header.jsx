
import React, { useState, useEffect } from "react";

import {
  FaHome,
  FaLaptopCode,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaEnvelope,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import {
  Rocket,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import "../../assets/css/Header.css";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* ==========================================
     NAVIGATION LINKS
  ========================================== */

  const navLinks = [
    {
      id: "home",
      icon: FaHome,
      text: "Home",
      path: "/",
    },
    {
      id: "skills",
      icon: FaCode,
      text: "Skills",
      path: "/skills",
    },
    {
      id: "experience",
      icon: FaBriefcase,
      text: "Experience",
      path: "/experience",
    },
    {
      id: "education",
      icon: FaGraduationCap,
      text: "Education",
      path: "/education",
    },
    {
      id: "projects",
      icon: FaLaptopCode,
      text: "Projects",
      path: "/projects",
    },
    {
      id: "contact",
      icon: FaEnvelope,
      text: "Contact",
      path: "/contact",
    },
  ];

  /* ==========================================
     SMOOTH SCROLL TO ABOUT ME
  ========================================== */

  const scrollToAbout = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.getElementById("about-me")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    setIsMenuOpen(false);

    if (location.hash === "#about-me") {
      const frame = requestAnimationFrame(() => {
        scrollToAbout();
      });

      return () => cancelAnimationFrame(frame);
    }
  }, [location.pathname, location.hash]);

  /* ==========================================
     LEARN MORE FUNCTIONALITY
  ========================================== */

  const handleLearnMore = () => {
    setIsMenuOpen(false);

    if (location.pathname === "/") {
      scrollToAbout();
    } else {
      navigate("/#about-me");
    }
  };

  /* ==========================================
     COSMIC ACTION BUTTONS
  ========================================== */

  const renderActionButtons = () => (
    <>
      {/* LEARN MORE - COSMIC EXPLORATION */}

      <button
        type="button"
        className="header-learn-button cosmic-button"
        onClick={handleLearnMore}
      >
        {/* Planetary Orbit */}

        <span
          className="cosmic-orbit"
          aria-hidden="true"
        >
          <span className="orbit-star" />

          <span className="orbit-star-secondary" />
        </span>

        {/* Cosmic Light Sweep */}

        <span
          className="cosmic-shine"
          aria-hidden="true"
        />

        {/* Button Content */}

        <span className="cosmic-button-content">

          <Sparkles
            size={17}
            className="cosmic-sparkle"
            aria-hidden="true"
          />

          <span>Learn More</span>

          <ArrowUpRight
            size={14}
            className="cosmic-arrow"
            aria-hidden="true"
          />

        </span>
      </button>

      {/* GET RESUME - ROCKET LAUNCH */}

      <a
        href={`${import.meta.env.BASE_URL}V Yogeshwaran .NET Full Stack Dev Resume 2026.pdf`}
        download="V_Yogesh_Waran_Resume_.NET.pdf"
        className="header-resume-button cosmic-button"
        onClick={() => setIsMenuOpen(false)}
      >
        {/* Planetary Orbit */}

        <span
          className="cosmic-orbit"
          aria-hidden="true"
        >
          <span className="orbit-star" />

          <span className="orbit-star-secondary" />
        </span>

        {/* Cosmic Light Sweep */}

        <span
          className="cosmic-shine"
          aria-hidden="true"
        />

        {/* Button Content */}

        <span className="cosmic-button-content">

          <span
            className="rocket-container"
            aria-hidden="true"
          >
            <Rocket
              size={18}
              className="cosmic-rocket"
            />

            {/* Rocket Exhaust Animation */}

            <span className="rocket-flame" />

          </span>

          <span>Get Resume</span>

        </span>
      </a>
    </>
  );

  /* ==========================================
     MAIN HEADER
  ========================================== */

  return (
    <header className="portfolio-header">

      {/* LEFT SIDE - YW LOGO */}

      <Link
        to="/"
        className="header-brand"
        aria-label="Yogesh Waran Home"
      >
        YW<span>.</span>
      </Link>

      {/* CENTER NAVIGATION */}

      <div className="navigation-wrapper">

        <nav
          className="navigation-dock"
          aria-label="Main navigation"
        >
          {navLinks.map(
            ({ id, icon: Icon, text, path }) => (
              <NavLink
                key={id}
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `navigation-link ${
                    isActive ? "navigation-active" : ""
                  }`
                }
              >
                <Icon
                  className="navigation-icon"
                  aria-hidden="true"
                />

                <span>{text}</span>

              </NavLink>
            )
          )}
        </nav>

      </div>

      {/* TOP RIGHT COSMIC ACTION BUTTONS */}

      <div className="header-actions">

        {renderActionButtons()}

      </div>

      {/* MOBILE MENU TOGGLE */}

      <button
        type="button"
        className="mobile-menu-toggle"
        onClick={() =>
          setIsMenuOpen((previous) => !previous)
        }
        aria-label={
          isMenuOpen ? "Close menu" : "Open menu"
        }
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
      >
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* MOBILE NAVIGATION */}

      <div
        id="mobile-navigation"
        className={`mobile-navigation ${
          isMenuOpen ? "mobile-navigation-open" : ""
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="mobile-navigation-content">

          {navLinks.map(
            ({ id, icon: Icon, text, path }) => (
              <NavLink
                key={id}
                to={path}
                end={path === "/"}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `mobile-navigation-link ${
                    isActive ? "mobile-active" : ""
                  }`
                }
              >
                <Icon aria-hidden="true" />

                <span>{text}</span>

              </NavLink>
            )
          )}

          {/* MOBILE COSMIC ACTION BUTTONS */}

          {isMenuOpen && (
            <div className="mobile-header-actions">

              {renderActionButtons()}

            </div>
          )}

        </div>
      </div>
    </header>
  );
}
