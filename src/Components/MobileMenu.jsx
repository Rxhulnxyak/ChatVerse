import React from 'react';
import Avatar from 'react-avatar';

const MobileMenu = ({ room, users, darkMode }) => {
  return (
    <div className="fixed inset-0 z-50 md:hidden animate-fade-in">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Menu Panel */}
      <div
        className={`absolute right-0 top-0 h-full w-80 max-w-[85vw] animate-slide-in shadow-2xl ${
          darkMode
            ? "bg-[#1a1f2e] border-l border-slate-700/50"
            : "bg-white border-l border-slate-200"
        }`}
      >
        {/* Room Header */}
        <div
          className={`p-6 border-b ${
            darkMode ? "border-slate-700/50" : "border-slate-200"
          }`}
        >
          <p
            className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Room
          </p>
          <p
            className={`text-2xl font-bold ${
              darkMode ? "text-white" : "text-slate-900"
            }`}
          >
            {room}
          </p>
        </div>

        {/* Users List */}
        <div className="p-6 overflow-y-auto h-[calc(100%-120px)] custom-scrollbar">
          <div className="flex items-center justify-between mb-4">
            <h3
              className={`text-sm font-bold uppercase tracking-wide ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Members
            </h3>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                darkMode
                  ? "bg-gradient-to-r from-blue-500/30 to-cyan-500/30 text-cyan-400 border border-cyan-500/30"
                  : "bg-blue-50 text-blue-600"
              }`}
            >
              {users.length}
            </span>
          </div>

          <div className="space-y-2">
            {users.map((user, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-xl smooth-transition ${
                  darkMode
                    ? "hover:bg-gradient-to-r hover:from-slate-800/50 hover:to-slate-700/30 border border-transparent hover:border-slate-700/50"
                    : "hover:bg-slate-100"
                }`}
              >
                <div className="relative">
                  <Avatar size={40} name={user.username} round={true} />
                  <div
                    className={`absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 ${
                      darkMode ? "border-[#1a1f2e]" : "border-white"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`font-semibold text-sm truncate ${
                      darkMode ? "text-slate-100" : "text-slate-900"
                    }`}
                  >
                    {user.username}
                  </p>
                  <p className="text-xs text-emerald-400 font-medium">Online</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
