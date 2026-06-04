import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import HomePage from "./Components/HomePage";
import ChatPage from "./Components/ChatPage";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import AnimatedCursor from "react-animated-cursor";

import { useEffect, useState } from "react";
import {UseAuthProvider} from "./Context/UserAuthContext";
import {PrivateRoute} from "./Components/PrivateRoute";


function App() {
    // Retrieve dark mode state from local storage or default to true (dark mode)
    const [darkMode, setDarkMode] = useState(() => {
      const savedDarkMode = localStorage.getItem("darkMode");
      return savedDarkMode ? JSON.parse(savedDarkMode) : true;
    });
  
    // Update local storage when dark mode state changes
    useEffect(() => {
      localStorage.setItem("darkMode", JSON.stringify(darkMode));
    }, [darkMode]);


  const hanldeDarkMode=()=>{
    setDarkMode(!darkMode);
  }
  
  const location = useLocation();
  const isChatPage = location.pathname === '/chat';

  return (
    <div className={`w-screen min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-slate-50'} flex flex-col font-inter`}>

      <div className="App">
      <AnimatedCursor
        innerSize={8}
        outerSize={8}
        color='59, 130, 246'
        outerAlpha={0.2}
        innerScale={0.7}
        outerScale={5}
        clickables={[
          'a',
          'input[type="text"]',
          'input[type="email"]',
          'input[type="number"]',
          'input[type="submit"]',
          'input[type="image"]',
          'label[for]',
          'select',
          'textarea',
          'button',
          '.link'

        ]}
      />
    </div>

    {/* Navbar - Hidden on Chat Page */}
    {!isChatPage && <Navbar darkMode={darkMode} toggleDarkMode={hanldeDarkMode} />}

    <UseAuthProvider>
      <Routes>
        <Route path="/" element={<HomePage darkMode={darkMode}/>}/>
        <Route path="chat" element={
            <PrivateRoute>
                <ChatPage darkMode={darkMode} setDarkMode={setDarkMode} />
            </PrivateRoute>
        } />
      </Routes>
    </UseAuthProvider>

    {/* Footer - Hidden on Chat Page */}
    {!isChatPage && <Footer darkMode={darkMode} />}

    </div>

  );
}

export default App;
