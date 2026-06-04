import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { useLocation } from "react-router";
import MessageTemplate from "./MessageTemplate";
import LocationTemplate from "./LocationTemplate";
import Swal from "sweetalert2";
import moment from "moment";
import Qs from "qs";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  AiOutlineClose,
  AiOutlineMenu,
} from "react-icons/ai";
import { WiDaySunny } from "react-icons/wi";
import { MdModeNight } from "react-icons/md";
import MobileMenu from "./MobileMenu";
import ShareBox from "./ShareBox";
import FloatingShapes from "./FloatingShapes";
import { FaMicrophone, FaShare } from "react-icons/fa";
import MicroPhone from "./MicroPhone";
import Avatar from "react-avatar";
import { CoolMode } from "@/components/magicui/cool-mode";

const socket = io("wss://reactchathub.onrender.com/", {
  transports: ["websocket"],
});

const ChatPage = ({ darkMode, setDarkMode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [users, setUsers] = useState([]);
  const messagesContainerRef = useRef(null);
  const [isMicOpen, setMicOpen] = useState(false);

  const [micHide, setMicHide] = useState(false);
  const [showShareBox, setShowShareBox] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [iamTyping, setIamTyping] = useState(false);
  const typingTimeOut = useRef();
  const [userTyping, setUserTyping] = useState({
    isTyping: false,
    data: "",
  });

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const { username, room } = Qs.parse(location.search, {
    ignoreQueryPrefix: true,
  });

  useEffect(() => {
    const localusername = localStorage.getItem("username");
    const localroom = localStorage.getItem("room");

    if (localusername !== username || localroom !== room) {
      return navigate("/");
    }
    socket.emit("join", { username, room }, (data) => {
      if (!data.status) {
        Swal.fire({
          title: "Already in Room",
          text: "You are already in a room. Redirecting to home page...",
          icon: "info",
          showConfirmButton: false,
          timer: 2000,
          willClose: () => {
            navigate("/");
          },
        });
      } else {
        toast.success(`${username} joined the room!`);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    socket.on("message", (message) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          username: message.username,
          message: message.text,
          createdAt: moment(message.createdAt).format("h:mm a"),
        },
      ]);
      scrollToBottom();
    });

    socket.on("locationMessage", (message) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          username: message.username,
          url: message.url,
          createdAt: moment(message.createdAt).format("h:mm a"),
        },
      ]);
      scrollToBottom();
    });

    socket.on("roomData", ({ room, users }) => {
      setUsers(users);
      console.table(users);
      console.log("room", room);
    });

    return () => {
      socket.off("message");
      socket.off("locationMessage");
      socket.off("roomData");
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = e.target.elements.message.value;
    if (message.trim() === "") {
      return;
    }
    socket.emit("sendMessage", message, (error) => {
      if (error) {
        console.log(error);
      } else {
        setInputMessage("");
        console.log("Message delivered!");
      }
    });
  };

  const handleTyping = (e) => {
    setInputMessage(e.target.value);

    if (!iamTyping) {
      socket.emit("START_TYPING");
      setIamTyping(true);
    }

    if (typingTimeOut.current) clearTimeout(typingTimeOut.current);

    typingTimeOut.current = setTimeout(() => {
      socket.emit("STOP_TYPING");
      setIamTyping(false);
    }, [500]);
  };

  const handleSendLocation = () => {
    if (!navigator.geolocation) {
      return alert("Geolocation is not supported by your browser.");
    }

    navigator.geolocation.getCurrentPosition((position) => {
      socket.emit(
        "sendLocation",
        {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        },
        () => {
          console.log("Location shared!");
        }
      );
    });
  };

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages]);

  useEffect(() => {
    const handleTypingStart = (data) => {
      setUserTyping((prev) => ({
        ...prev,
        isTyping: true,
        data,
      }));
    };

    const handleTypingStop = (data) => {
      setUserTyping((prev) => ({
        ...prev,
        isTyping: false,
        data: "",
      }));
    };

    socket?.on("USER_TYPING_START", handleTypingStart);
    socket?.on("STOP_USER_TYPING", handleTypingStop);

    return () => {
      socket?.off("USER_TYPING_START", handleTypingStart);
      socket?.off("STOP_USER_TYPING", handleTypingStop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleDisconnectConfirmation() {
    Swal.fire({
      title: "Disconnect Chat",
      text: "Are you sure you want to disconnect from the chat?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        if (socket) {
          localStorage.removeItem("username");
          localStorage.removeItem("room");
          socket.disconnect();
          console.log("Disconnected from the chat server!");
          window.location.href = "/";
        } else {
          console.log("No active chat connection to disconnect.");
        }
      }
    });
  }

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicHide(true);
      return;
    }
    const recognition = new SpeechRecognition();

    recognition.onstart = () => {
      console.log("Speech recognition service has started");
      setMicOpen(true);
    };

    recognition.onaudioend = () => {
      console.log("Audio capturing ended");
      setMicOpen(false);
    };

    recognition.onresult = (event) => {
      const currentTranscript = event.results[0][0].transcript;
      console.log(currentTranscript);
      setMicOpen(false);
      setInputMessage((prev) => prev + currentTranscript);
    };

    recognition.start();
  };

  return (
    <div
      className={`flex h-screen overflow-hidden relative ${
        darkMode
          ? "bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]"
          : "bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50"
      }`}
    >
      {/* Animated Background Elements */}
      <FloatingShapes darkMode={darkMode} />

      {/* Modern Sidebar - Desktop Only */}
      <div
        className={`hidden md:flex flex-col w-80 border-r relative z-10 ${
          darkMode
            ? "bg-[#1a1f2e]/80 backdrop-blur-xl border-slate-700/50"
            : "bg-white/80 backdrop-blur-xl border-slate-200"
        }`}
      >
        {/* Room Header */}
        <div
          className={`p-6 border-b cursor-pointer group smooth-transition ${
            darkMode
              ? "border-slate-700/50 hover:bg-slate-800/30"
              : "border-slate-200 hover:bg-slate-100/50"
          }`}
          onClick={() => setShowShareBox(true)}
        >
          <div className="flex items-center justify-between">
            <div>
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
            <div
              className={`p-3 rounded-xl smooth-transition ${
                darkMode
                  ? "bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-400 group-hover:from-blue-500/30 group-hover:to-cyan-500/30"
                  : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
              }`}
            >
              <FaShare className="text-lg" />
            </div>
          </div>
        </div>

        {/* Users List */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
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
                className={`flex items-center gap-3 p-3 rounded-xl smooth-transition animate-fade-in ${
                  darkMode
                    ? "hover:bg-gradient-to-r hover:from-slate-800/50 hover:to-slate-700/30 border border-transparent hover:border-slate-700/50 hover:shadow-lg"
                    : "hover:bg-slate-100 hover:shadow-md"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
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

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <div
          className={`px-3 sm:px-4 md:px-6 py-3 sm:py-4 border-b ${
            darkMode
              ? "bg-[#1a1f2e]/80 backdrop-blur-xl border-slate-700/50"
              : "bg-white/80 backdrop-blur-xl border-slate-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
              {/* Mobile Menu Toggle */}
              <button
                onClick={toggleMenu}
                className={`md:hidden p-1.5 sm:p-2 rounded-lg smooth-transition flex-shrink-0 ${
                  darkMode
                    ? "hover:bg-slate-800"
                    : "hover:bg-slate-100"
                }`}
              >
                {isMenuOpen ? (
                  <AiOutlineClose
                    className={darkMode ? "text-white" : "text-slate-700"}
                    size={20}
                  />
                ) : (
                  <AiOutlineMenu
                    className={darkMode ? "text-white" : "text-slate-700"}
                    size={20}
                  />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <h1
                  className={`text-base sm:text-lg font-bold truncate ${
                    darkMode ? "text-white" : "text-slate-900"
                  }`}
                >
                  Chat Room
                </h1>
                <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5">
                  <span
                    className={`text-xs truncate max-w-[100px] sm:max-w-none ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    #{room}
                  </span>
                  <span className="w-1 h-1 bg-slate-400 rounded-full flex-shrink-0" />
                  <span className="text-xs text-green-500 font-medium flex items-center gap-1 flex-shrink-0">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    {users.length}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-1.5 sm:p-2 rounded-lg smooth-transition magnetic-button ${
                  darkMode
                    ? "bg-slate-800 text-yellow-400 hover:bg-slate-700 hover:shadow-lg hover:shadow-yellow-400/20"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <WiDaySunny className="text-lg sm:text-xl" />
                ) : (
                  <MdModeNight className="text-lg sm:text-xl" />
                )}
              </button>

              {/* Leave Button */}
              <button
                onClick={handleDisconnectConfirmation}
                className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg font-semibold text-xs sm:text-sm smooth-transition magnetic-button ${
                  darkMode
                    ? "bg-red-500/20 text-red-400 hover:bg-red-500/30 hover:shadow-lg hover:shadow-red-500/20"
                    : "bg-red-50 text-red-600 hover:bg-red-100 hover:shadow-md"
                }`}
              >
                Leave
              </button>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div
          ref={messagesContainerRef}
          className={`flex-1 overflow-y-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4 custom-scrollbar ${
            darkMode ? "bg-transparent" : "bg-slate-50/30"
          }`}
        >
          {messages.map((msg, index) =>
            msg.url ? (
              <LocationTemplate
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                key={index}
                username={msg.username}
                createdAt={msg.createdAt}
                url={msg.url}
                isOwnMessage={msg.username === username}
              />
            ) : (
              <MessageTemplate
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                key={index}
                username={msg.username}
                createdAt={msg.createdAt}
                message={msg.message}
                isOwnMessage={msg.username === username}
              />
            )
          )}
        </div>

        {/* Typing Indicator */}
        {userTyping.isTyping && (
          <div
            className={`px-6 py-2 border-t ${
              darkMode
                ? "bg-[#1a1f2e]/50 backdrop-blur-sm border-slate-700/50"
                : "bg-white/50 backdrop-blur-sm border-slate-200"
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
                <span
                  className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                />
                <span
                  className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
              <span
                className={`text-sm font-medium ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {userTyping.data} is typing...
              </span>
            </div>
          </div>
        )}

        {/* Input Area */}
        <div
          className={`px-3 sm:px-4 md:px-6 py-3 sm:py-4 border-t ${
            darkMode
              ? "bg-[#1a1f2e]/80 backdrop-blur-xl border-slate-700/50"
              : "bg-white/80 backdrop-blur-xl border-slate-200"
          }`}
        >
          <form onSubmit={handleSubmit} className="flex items-center gap-1.5 sm:gap-2">
            <div
              className={`flex-1 flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border smooth-transition ${
                darkMode
                  ? "bg-slate-800/50 border-slate-700/50 focus-within:border-cyan-500/50 focus-within:ring-2 focus-within:ring-cyan-500/20"
                  : "bg-white border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20"
              }`}
            >
              <input
                name="message"
                value={inputMessage}
                onChange={handleTyping}
                placeholder="Type a message..."
                className={`flex-1 bg-transparent outline-none text-xs sm:text-sm ${
                  darkMode
                    ? "text-slate-100 placeholder-slate-400"
                    : "text-slate-900 placeholder-slate-400"
                }`}
                required
              />

              {!micHide && (
                <button
                  type="button"
                  onClick={startListening}
                  className={`p-1.5 sm:p-2 rounded-lg smooth-transition ${
                    isMicOpen
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                      : darkMode
                      ? "hover:bg-slate-700/50 text-slate-400 hover:text-cyan-400"
                      : "hover:bg-slate-100 text-slate-600"
                  }`}
                >
                  <FaMicrophone size={16} className="sm:w-[18px] sm:h-[18px]" />
                </button>
              )}
            </div>

            <CoolMode>
              <button
                type="submit"
                className={`px-3 sm:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm text-white smooth-transition shadow-md hover:shadow-xl flex items-center gap-1.5 sm:gap-2 magnetic-button hover-glow ${
                  darkMode
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                    : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                }`}
              >
                <span className="hidden sm:inline">Send</span>
                <svg
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </CoolMode>

            <CoolMode>
              <button
                type="button"
                onClick={handleSendLocation}
                className={`p-2 sm:p-3 rounded-lg sm:rounded-xl smooth-transition ${
                  darkMode
                    ? "bg-slate-800 hover:bg-slate-700 text-slate-300"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
                title="Share location"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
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
              </button>
            </CoolMode>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <MobileMenu users={users} room={room} darkMode={darkMode} />
      )}

      {/* Share Box */}
      {showShareBox && (
        <ShareBox
          showShareBox={setShowShareBox}
          link={`https://ai.kartik.sbs/?room=${room}`}
          darkMode={darkMode}
        />
      )}

      {/* Microphone Modal */}
      {isMicOpen && <MicroPhone />}
    </div>
  );
};

export default ChatPage;
