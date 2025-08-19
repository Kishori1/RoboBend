import React, { useState, useEffect } from "react";
import {
  Home,
  Bot,
  Users,
   MonitorPlay,
  ShieldAlert,
  Video,
  BarChart,
  Wrench,
  Power,
  LogOut,
} from "lucide-react";
import LoginPage from "./pages/LoginPage";
import ProductPartManagement from "./pages/ProductPartManagement";
import RecipeSelection from "./pages/RecipeSelection";
import ActiveJobMonitor from "./pages/ActiveJobMonitor";
import AlarmsHistory from "./pages/AlarmsHistory";
import ProductAnalysisReport from "./pages/ProductAnalysisReport"; // 👈 Imported here
import CreateRecipe from "./pages/CreateRecipe";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserSystemSettings from "./pages/UserSystemSettings";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [nav, setNav] = useState("home");

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    const savedNav = localStorage.getItem("activeNav");
    if (loggedIn === "true") {
      setIsLoggedIn(true);
    }
    if (savedNav) {
      setNav(savedNav);
    }
  }, []);

  const handleLogin = () => {
  toast.success("Login successful!");
  setIsLoggedIn(true);
  setNav("home"); // Force home page after login
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("activeNav", "home"); // Also reset saved nav in localStorage
};

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("activeNav");
  };

  const handleNavChange = (newNav) => {
    setNav(newNav);
    localStorage.setItem("activeNav", newNav);
  };

  if (!isLoggedIn) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <ToastContainer position="top-right" autoClose={3000} />
      </>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
     <aside className="w-[90px] bg-gradient-to-b from-[#2b2e47] to-[#23294e] shadow-[4px_0_20px_rgba(28,32,66,0.66)] border-r-[2.5px] border-[#8f9094] flex flex-col items-center pt-8 z-[100]">
  <div className="mb-5">
    <img
      src="/Augle_Icon_Logo.png"
      alt="Logo"
      className="w-[54px] h-[54px] rounded-xl bg-white shadow-[0_2px_8px_rgba(35,38,89,0.27)] mb-4"
    />
  </div>
  <div className="flex flex-col items-center gap-[22px] mt-[18px]">
    {[
  { icon: <Home className="w-14 h-14" />, id: "home", label: "Home" },
  { icon: <Bot className="w-14 h-14" />, id: "robot", label: "Recipe Selection" },
  { icon: <Users className="w-14 h-14" />, id: "users", label: "User Settings" },
  { icon: <ShieldAlert className="w-14 h-14" />, id: "settings1", label: "Alarms & History" },
  { icon: <MonitorPlay className="w-14 h-14" />, id: "settings2", label: "Active Job Monitor" },
  { icon: <BarChart className="w-14 h-14" />, id: "analytics", label: " Product Analysis" },
  { icon: <Wrench className="w-14 h-14" />, id: "tools", label: "Product Management" },
  { icon: <Video className="w-14 h-14" />, id: "create-recipe", label: "Create Recipe" }
]
.map((item, index) => (
       <button
  key={index}
  title={item.label}
  className={`flex items-center justify-center w-[64px] h-[64px] rounded-[15px] transition-all duration-150 
    ${
      nav === item.id
        ? "bg-[#1b2f5b] text-white scale-105 shadow-[0_2px_12px_rgba(27,47,91,0.5)]"
        : "bg-transparent text-[#89a4e8] hover:bg-[#1b2f5b] hover:text-white hover:scale-105 hover:shadow-[0_2px_12px_rgba(27,47,91,0.5)]"
    }`}
  onClick={() => handleNavChange(item.id)}
>
  {item.icon}
</button>

    ))}

    {/* Logout Button */}
    <button
  className="flex items-center justify-center w-[64px] h-[64px] rounded-[15px] text-red-500 hover:bg-red-100 hover:scale-105 shadow-[0_2px_12px_rgba(255,0,0,0.3)] transition-all duration-150"
  onClick={handleLogout}
>
  <LogOut size={"w-14 h-14"} />
</button>

  </div>
</aside>


      {/* Main Content */}
      <main className="relative flex-1 flex items-center justify-center">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="fixed top-0 left-0 w-screen h-screen object-cover opacity-20 pointer-events-none -z-10"
          >
            <source src="/intro.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "#bdbdbd", opacity: 0.1 }}
          ></div>
        </div>

        {/* Centered Content */}
        <div className="relative z-10 w-full h-full overflow-auto">
          {nav === "home" && (
            <section className="text-center mt-20">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                SmartBend Automation
              </h1>
              <p className="text-lg md:text-2xl text-gray-1100">
                Design, visualize, and manage your bending logics with simplicity.
              </p>
            </section>
          )}

          {nav === "robot" && <RecipeSelection onRecipeLoad={() => handleNavChange("settings2")} />}


          {nav === "tools" && <ProductPartManagement />}
          {nav === "settings1" && <AlarmsHistory />}
          {nav === "settings2" && <ActiveJobMonitor />}
          {nav === "analytics" && <ProductAnalysisReport />} {/* 👈 Analytics page here */}
          {nav === "users" && <UserSystemSettings />} 
          {nav === "create-recipe" && <CreateRecipe />}

        </div>
      </main>

      {/* <ToastContainer position="top-right" autoClose={3000} /> */}
    </div>
  );
}
