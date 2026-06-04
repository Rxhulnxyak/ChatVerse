import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from "react-icons/fa";

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Kartikk-26",
      icon: <FaGithub />,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/-kartikjain/",
      icon: <FaLinkedin />,
    },
    {
      name: "Twitter",
      url: "https://twitter.com/kartikk_26",
      icon: <FaTwitter />,
    },
  ];

  return (
    <footer
      className={`border-t mt-auto relative overflow-hidden ${
        darkMode
          ? "bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-xl border-slate-700/50"
          : "bg-gradient-to-r from-white/90 via-blue-50/90 to-white/90 backdrop-blur-xl border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3
              className={`text-lg sm:text-xl font-bold mb-1.5 sm:mb-2 ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              <span className="gradient-text">ChatVerse</span>
            </h3>
            <p
              className={`text-xs sm:text-sm ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Real-time chat across the Verse — smooth and seamless.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center items-center gap-3 sm:gap-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 sm:p-3 rounded-full smooth-transition text-base sm:text-lg hover:scale-110 magnetic-button ${
                  darkMode
                    ? "bg-gradient-to-br from-slate-800/90 to-slate-700/90 text-slate-300 hover:from-blue-600/30 hover:to-cyan-600/30 hover:text-white hover:shadow-lg hover:shadow-blue-500/20"
                    : "bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 hover:from-blue-100 hover:to-blue-200 hover:text-slate-900 hover:shadow-md"
                }`}
                aria-label={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>

          {/* Copyright & Love */}
          <div className="text-center md:text-right">
            <p
              className={`text-xs sm:text-sm flex items-center justify-center md:justify-end gap-1.5 sm:gap-2 mb-1 ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Made with
              <FaHeart className="text-red-500 animate-pulse text-xs sm:text-sm" />
              by Kartik
            </p>
            <p
              className={`text-xs ${
                darkMode ? "text-slate-400" : "text-slate-500"
              }`}
            >
              © {currentYear} ReactChat. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
