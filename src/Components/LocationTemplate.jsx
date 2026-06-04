import React from "react";
import { Link } from "react-router-dom";
import MapEmbed from "./MapEmbed";

const LocationTemplate = ({
  username,
  createdAt,
  url,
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

      {/* Location Content */}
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
            {createdAt && createdAt.toString()}
          </span>
        </div>

        {/* Location Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl smooth-transition shadow-md ${
            isOwnMessage
              ? darkMode
                ? "bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-br-sm shadow-lg shadow-cyan-500/20"
                : "bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-sm"
              : darkMode
              ? "bg-slate-800/80 text-slate-100 border border-slate-700/50 rounded-bl-sm backdrop-blur-sm"
              : "bg-white text-slate-900 border border-slate-200 rounded-bl-sm"
          } hover:shadow-lg`}
        >
          {/* Location Icon & Link */}
          <div className="flex items-center gap-2 mb-3">
            <div
              className={`p-2 rounded-lg ${
                isOwnMessage
                  ? "bg-white/20"
                  : darkMode
                  ? "bg-blue-500/20"
                  : "bg-blue-50"
              }`}
            >
              <svg
                className={`w-5 h-5 ${
                  isOwnMessage
                    ? "text-white"
                    : darkMode
                    ? "text-blue-400"
                    : "text-blue-600"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <Link
              to={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-sm font-medium hover:underline ${
                isOwnMessage
                  ? "text-white/90"
                  : darkMode
                  ? "text-blue-400"
                  : "text-blue-600"
              }`}
            >
              My current location
            </Link>
          </div>

          {/* Map Embed */}
          <div className="rounded-lg overflow-hidden">
            <MapEmbed url={url} />
          </div>
        </div>
      </div>

      {/* Spacer for alignment */}
      {isOwnMessage && <div className="w-10" />}
    </div>
  );
};

export default LocationTemplate;
