import React from "react";

const MessageTemplate = ({
  username,
  createdAt,
  message,
  darkMode,
  isOwnMessage,
}) => {
  const limitedUsername =
    username.length > 10 ? username.slice(0, 10) + "..." : username;

  return (
    <div
      className={`flex items-start gap-3 mb-4 animate-slide-up ${
        isOwnMessage ? "flex-row-reverse" : "flex-row"
      }`}
      style={{ animationDelay: '0.1s' }}
    >
      {/* Avatar - Only for received messages */}
      {!isOwnMessage && (
        <div className="flex-shrink-0">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
              darkMode
                ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                : "bg-gradient-to-br from-blue-400 to-purple-500 text-white"
            }`}
          >
            {username.charAt(0).toUpperCase()}
          </div>
        </div>
      )}

      {/* Message Content */}
      <div
        className={`flex flex-col max-w-[70%] md:max-w-[60%] ${
          isOwnMessage ? "items-end" : "items-start"
        }`}
      >
        {/* Username & Time */}
        <div
          className={`flex items-center gap-2 mb-1 px-2 ${
            isOwnMessage ? "flex-row-reverse" : "flex-row"
          }`}
        >
          <span
            className={`text-xs font-semibold ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {limitedUsername}
          </span>
          <span
            className={`text-[10px] ${
              darkMode ? "text-slate-400" : "text-slate-400"
            }`}
          >
            {createdAt}
          </span>
        </div>

        {/* Message Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl smooth-transition shadow-md ${
            isOwnMessage
              ? darkMode
                ? "bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-br-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
                : "bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-sm"
              : darkMode
              ? "bg-slate-800/80 text-slate-100 border border-slate-700/50 rounded-bl-sm backdrop-blur-sm hover:border-slate-600/50 hover:bg-slate-800/90"
              : "bg-white text-slate-900 border border-slate-200 rounded-bl-sm hover:border-slate-300"
          } hover:shadow-xl ${
            isOwnMessage ? "hover:scale-[1.02]" : "hover:scale-[1.01]"
          }`}
        >
          <p className="text-sm leading-relaxed break-words">{message}</p>
        </div>
      </div>

      {/* Spacer for alignment */}
      {isOwnMessage && <div className="w-10" />}
    </div>
  );
};

export default MessageTemplate;
