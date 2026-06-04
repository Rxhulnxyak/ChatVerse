import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaBriefcase, FaRocket } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { WiDaySunny } from "react-icons/wi";
import { MdModeNight } from "react-icons/md";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      // Hide navbar when scrolled down
      if (currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    {
      name: "Portfolio",
      url: "https://www.tech.kartik.sbs/",
      external: true,
      icon: <FaBriefcase />,
    },
    {
      name: "Live App",
      url: "https://ai.kartik.sbs/",
      external: true,
      icon: <FaRocket />,
    },
    {
      name: "GitHub",
      url: "https://github.com/Kartikk-26",
      external: true,
      icon: <FaGithub />,
    },
  ];

  return (
    <nav
      className={`fixed top-3 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 rounded-2xl max-w-[1200px] w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] ${
        showNavbar ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full"
      } ${
        isScrolled
          ? darkMode
            ? "bg-slate-950 backdrop-blur-sm shadow-lg"
            : "bg-white backdrop-blur-sm shadow-lg"
          : darkMode
          ? "bg-slate-950/95 backdrop-blur-sm shadow-md"
          : "bg-white/95 backdrop-blur-sm shadow-md"
      }`}
    >
      <div className="px-4 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between h-12 sm:h-14">
          {/* Logo */}
          <Link
            to="/"
            className={`text-base sm:text-lg md:text-xl lg:text-2xl font-bold smooth-transition ${
              darkMode
                ? "text-white hover:text-blue-400"
                : "text-slate-900 hover:text-blue-600"
            }`}
          >
            <span className="gradient-text">ChatVerse</span>
          </Link>

          {/* Center - Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target={link.external ? "_blank" : "_self"}
                rel={link.external ? "noopener noreferrer" : ""}
                className={`flex items-center gap-2 text-sm font-medium smooth-transition relative group ${
                  darkMode
                    ? "text-slate-300 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.icon && <span className="text-lg">{link.icon}</span>}
                {link.name}
                {link.external && !link.icon && (
                  <FaExternalLinkAlt className="text-xs opacity-50" />
                )}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-0.5 smooth-transition group-hover:w-full ${
                    darkMode ? "bg-blue-400" : "bg-blue-600"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Right Side - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            {/* Dark Mode Toggle - Desktop */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full smooth-transition ${
                darkMode
                  ? "bg-slate-800 text-yellow-400 hover:bg-slate-700 hover:scale-110"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:scale-110"
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <WiDaySunny className="text-xl" />
              ) : (
                <MdModeNight className="text-xl" />
              )}
            </button>

            {/* Get Started Button */}
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white smooth-transition shadow-md hover:shadow-xl magnetic-button hover-glow bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Dark Mode Toggle - Mobile */}
            <button
              onClick={toggleDarkMode}
              className={`p-1.5 rounded-full smooth-transition ${
                darkMode
                  ? "bg-slate-800 text-yellow-400"
                  : "bg-slate-100 text-slate-700"
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <WiDaySunny className="text-lg" />
              ) : (
                <MdModeNight className="text-lg" />
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-1.5 rounded-lg smooth-transition ${
                darkMode
                  ? "text-white hover:bg-slate-800"
                  : "text-slate-900 hover:bg-slate-100"
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className={`md:hidden border-t animate-slide-in ${
            darkMode
              ? "bg-slate-900/95 backdrop-blur-xl border-slate-800"
              : "bg-white/95 backdrop-blur-xl border-slate-200"
          }`}
        >
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target={link.external ? "_blank" : "_self"}
                rel={link.external ? "noopener noreferrer" : ""}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg smooth-transition ${
                  darkMode
                    ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.icon && <span className="text-lg sm:text-xl">{link.icon}</span>}
                <span className="font-medium text-sm sm:text-base">{link.name}</span>
                {link.external && !link.icon && (
                  <FaExternalLinkAlt className="text-xs opacity-50 ml-auto" />
                )}
              </a>
            ))}

            {/* Get Started Button - Mobile */}
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center px-4 py-3 rounded-xl font-semibold text-sm text-white smooth-transition shadow-md bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
