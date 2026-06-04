import React, { useEffect, useState , useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Qs from "qs";
import "./HomePage.css";
import { useAuth } from "../Context/UserAuthContext";
import FloatingShapes from "./FloatingShapes";
import q from "../assets/light_svg.svg";
import s from "../assets/svg.svg";
import { Tilt } from "react-tilt";
import audio from '../assets/sparkle_sound.mp3';

const HomePage = ({ darkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    username: "",
    room: "",
  });


  const audioRef = useRef(new Audio(audio));

 
  // Mickey Mouse Clock function -----------------------------------------
  const [currentTime, setCurrentTime] = useState(new Date());
  const [fortuneMessage, setFortuneMessage] = useState();
  const [initial_message] = useState("Hover over Micky Mouse🐭 for a surprise Fortune !!!!!")
  // Fortune messages array
  const fortunes = [
    "You will have a great day!",
    "Good news is coming your way!",
    "You will find what you are looking for!",
    "Happiness is around the corner!",
    "Expect the unexpected!",
  ];

  const { setRoomDetail } = useAuth();

  useEffect(() => {
    const { room } = Qs.parse(location.search, { ignoreQueryPrefix: true });
    if (room) {
      setFormData((prevData) => ({ ...prevData, room }));
    }
  }, [location.search]);

  // Timer function for clock------------------------------------
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // Clear the interval on component unmount
  }, []);

  // Change fortune message on hover
  const handleMouseEnter = () => {
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    setFortuneMessage(fortunes[randomIndex]);
    audioRef.current.play(); 
  };

  const handleMouseLeave = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setFortuneMessage(initial_message);
  };



  // ------------------------------------------

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("username", formData.username);
    localStorage.setItem("room", formData.room);
    setRoomDetail({ username: formData.username, room: formData.room });
    navigate(`chat?username=${formData.username}&room=${formData.room}`);
  };

  const defaultOptions = {
    reverse: false, // reverse the tilt direction
    max: 100, // max tilt rotation (degrees)
    perspective: 1000, // Transform perspective, the lower the more extreme the tilt gets.
    scale: 1.1, // 2 = 200%, 1.5 = 150%, etc..
    speed: 1000, // Speed of the enter/exit transition
    transition: true, // Set a transition on enter/exit.
    axis: null, // What axis should be disabled. Can be X or Y.
    reset: true, // If the tilt effect has to be reset on exit.
    easing: "cubic-bezier(.03,.98,.52,.99)", // Easing on enter/exit.
  };

  // Clock Feature or user interactive functionality addition.----------------------------------------------
  // functionality addition by -- Black shadow

  const formatTime = (time) => {
    const hours = String(time.getHours()).padStart(2, "0");
    const minutes = String(time.getMinutes()).padStart(2, "0");
    const seconds = String(time.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  // ------------------------------------------------------

  return (
    <div
      className={`min-h-screen w-full flex items-center justify-center overflow-hidden smooth-transition pt-20 sm:pt-24 ${
        darkMode
          ? "bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]"
          : "bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50"
      }`}
    >
      {/* Animated Background Elements */}
      <FloatingShapes darkMode={darkMode} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
          {/* Left Side - Form Section */}
          <div className="flex flex-col items-center lg:items-start space-y-3 sm:space-y-4 animate-fade-in">
            {/* Mickey Mouse Clock */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mickey-mouse-section">
              <div
                className="mickey-clock"
                data-fortune={fortuneMessage}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="ears left-ear"></div>
                <div className="ears right-ear"></div>
                <div className="face">
                  <div className="time">{formatTime(currentTime)}</div>
                </div>
              </div>
              <p className={`text-xs sm:text-sm font-bold text-center sm:text-left ${darkMode ? 'text-slate-300' : 'text-slate-700'}`} style={{ animation: "initial-message-animation 5s infinite" }}>
                Hover over Micky Mouse🐭 for a surprise Fortune !!!!!
              </p>
            </div>

            {/* Form Card */}
            <div
              className={`w-full max-w-md rounded-2xl sm:rounded-3xl shadow-2xl smooth-transition backdrop-blur-xl border animate-card-entrance ${
                darkMode
                  ? "bg-[#1a1f2e]/60 border-slate-700/50"
                  : "bg-white/70 border-white/50"
              }`}
            >
              <div className="p-6 sm:p-8 md:p-10">
                {/* Header */}
                <div className="text-center mb-6 sm:mb-8">
                  <h1
                    className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-2 ${
                      darkMode ? "text-white" : "text-slate-900"
                    }`}
                  >
                    Join Room
                  </h1>
                  <p
                    className={`text-xs sm:text-sm ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    Enter your details to start chatting
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  {/* Username Input */}
                  <div>
                    <label
                      className={`block text-xs sm:text-sm font-semibold mb-2 ${
                        darkMode ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      Display Name
                    </label>
                    <input
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl outline-none border-2 smooth-transition text-sm sm:text-base ${
                        darkMode
                          ? "bg-slate-800/50 border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:bg-slate-800"
                          : "bg-white/50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white"
                      }`}
                      type="text"
                      name="username"
                      placeholder="Enter your name"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Room Input */}
                  <div>
                    <label
                      className={`block text-xs sm:text-sm font-semibold mb-2 ${
                        darkMode ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      Room
                    </label>
                    <input
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl outline-none border-2 smooth-transition text-sm sm:text-base ${
                        darkMode
                          ? "bg-slate-800/50 border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:bg-slate-800"
                          : "bg-white/50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white"
                      }`}
                      type="text"
                      name="room"
                      placeholder="Enter room name"
                      value={formData.room}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl font-semibold text-white text-sm sm:text-base smooth-transition shadow-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl magnetic-button hover-glow active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  >
                    Join Chat Room
                  </button>
                </form>

                {/* Footer Text */}
                <div className="mt-4 sm:mt-6 text-center">
                  <p
                    className={`text-xs ${
                      darkMode ? "text-slate-500" : "text-slate-500"
                    }`}
                  >
                    Connect instantly with real-time messaging
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Image Section */}
          <div className="flex justify-center items-center animate-fade-in mt-6 lg:mt-0">
            <Tilt options={defaultOptions}>
              <div className="relative">
                <img
                  className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl drop-shadow-2xl"
                  src={darkMode ? s : q}
                  alt="Chat illustration"
                  style={{ objectFit: "contain" }}
                />
              </div>
            </Tilt>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
