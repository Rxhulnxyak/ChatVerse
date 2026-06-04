import React from 'react';

const FloatingShapes = ({ darkMode }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated Gradient Orbs */}
      <div
        className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-float-slow ${
          darkMode ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20' : 'bg-gradient-to-r from-blue-300/30 to-cyan-300/30'
        }`}
        style={{ animationDelay: '0s', animationDuration: '20s' }}
      />
      <div
        className={`absolute top-2/3 right-1/4 w-80 h-80 rounded-full blur-3xl animate-float-slow ${
          darkMode ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20' : 'bg-gradient-to-r from-purple-300/30 to-pink-300/30'
        }`}
        style={{ animationDelay: '5s', animationDuration: '25s' }}
      />
      <div
        className={`absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full blur-3xl animate-float-slow ${
          darkMode ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20' : 'bg-gradient-to-r from-cyan-300/30 to-blue-300/30'
        }`}
        style={{ animationDelay: '10s', animationDuration: '30s' }}
      />

      {/* Floating Geometric Shapes */}
      <div className="floating-shapes">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full animate-float-random ${
              darkMode ? 'bg-cyan-400/30' : 'bg-blue-400/40'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Animated Grid Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke={darkMode ? '#60a5fa' : '#3b82f6'}
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Gradient Mesh Animation */}
      <div
        className={`absolute inset-0 opacity-30 animate-gradient-shift ${
          darkMode
            ? 'bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-cyan-900/10'
            : 'bg-gradient-to-br from-blue-100/30 via-purple-100/30 to-cyan-100/30'
        }`}
        style={{
          backgroundSize: '400% 400%',
        }}
      />
    </div>
  );
};

export default FloatingShapes;
