import React, { useState, useEffect } from "react";
import { GoogleLogin, googleLogout } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { FaPlaneDeparture } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import {
  FiLogIn,
  FiUserPlus,
  FiMenu,
  FiX,
  FiCalendar,
  FiDollarSign,
  FiUsers,
} from "react-icons/fi";

const Home = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  function handleLogin(signin) {
    const decode = jwtDecode(signin.credential);
    console.log("User:", decode);
    setUser(decode);
  }

  return (
    // header
    <>
      <header className="w-full bg-[#010c11] shadow-[0_3px_12px_rgba(19,164,236,0.6)] fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <FaPlaneDeparture className="text-[#13A4EC] text-3xl" />
            <span className="text-2xl uppercase tracking-wide font-semibold text-white">
              TravelMate
            </span>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="flex cursor-pointer items-center gap-2 px-4 py-2 rounded-lg border border-[#13A4EC] text-gray-100 hover:shadow-[0_3px_12px_rgba(19,164,236,0.5)] hover:text-white transition duration-300"
            >
              <FiLogIn className="text-lg" />
              Login
            </button>
            <button
              onClick={() => navigate("/signUp")}
              className="flex cursor-pointer items-center gap-2 px-5 py-2 rounded-lg bg-[#13A4EC] text-white font-medium hover:shadow-[0_4px_12px_rgba(19,164,236,0.6)] transition duration-300"
            >
              <FiUserPlus className="text-lg" />
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white text-2xl"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-[#010c11] px-6 py-4 space-y-3 border-t border-[#13A4EC]">
            <button
              onClick={() => navigate("/login")}
              className="flex w-full items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#13A4EC] text-gray-100 hover:bg-[#13A4EC] hover:text-white transition duration-300"
            >
              <FiLogIn className="text-lg" />
              Login
            </button>
            <button
              onClick={() => navigate("/signUp")}
              className="flex w-full items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#13A4EC] text-white font-medium hover:shadow-[0_4px_12px_rgba(19,164,236,0.6)] transition duration-300"
            >
              <FiUserPlus className="text-lg" />
              Sign Up
            </button>
          </div>
        )}
      </header>

      {/* banner */}
      {/* banner */}
      <section className="max-w-[1320px] px-4 sm:px-6 lg:px-8 mx-auto text-center pt-36 md:pt-40 lg:pt-48">
        {/* title */}
        <h1 className="tracking-wider text-3xl sm:text-4xl md:text-[45px] font-semibold flex flex-col md:flex-row items-center justify-center text-white [text-shadow:_0px_3px_8px_rgba(19,164,236,0.5)] gap-4 md:gap-5">
          WELCOME TO TRAVELMATE
          <FaPlaneDeparture className="text-[#13A4EC] text-4xl sm:text-5xl" />
        </h1>

        {/* subtitle */}
        <p className="text-gray-500 text-base sm:text-lg md:text-xl max-w-[90%] sm:max-w-[80%] md:max-w-[70%] mx-auto mt-4 md:mt-6 leading-relaxed">
          Plan your next adventure with ease and confidence. Discover exciting
          destinations, create your itinerary, and make unforgettable memories.
          Sign up or log in to get started!
        </p>

        {/* get started */}
        <div className="mt-6 md:mt-8 max-w-[250px] sm:max-w-[300px] mx-auto">
          <button
            onClick={() => navigate("/signUp")}
            className="w-full mb-20 lg:mb-0 bg-transparent border-[1px] border-[#13A4EC] text-gray-100 cursor-pointer hover:shadow-[0_3px_12px_rgba(19,164,236,0.5)] py-3 rounded-lg font-medium transition duration-300"
          >
            Get Started
          </button>
        </div>

        {/* feature cards */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: FiCalendar,
              title: "Smart Planning",
              description:
                "AI-powered itinerary creation with personalized recommendations and optimal scheduling",
              gradient: "from-[#1e90ff] to-[#13A4EC]",
            },
            {
              icon: FiDollarSign,
              title: "Budget Mastery",
              description:
                "Advanced expense tracking with real-time insights and smart spending alerts",
              gradient: "from-[#1e90ff] to-[#13A4EC]",
            },
            {
              icon: FiUsers,
              title: "Seamless Collaboration",
              description:
                "Real-time trip sharing with friends, group decision making, and synchronized planning",
              gradient: "from-[#1e90ff] to-[#13A4EC]",
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="group lg:mt-20">
                <div className="bg-transparent bg-opacity-80 backdrop-blur-sm rounded-2xl p-8 transition-all duration-500 transform hover:-translate-y-2 shadow-[0_3px_12px_rgba(19,164,236,0.6)]">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-6 shadow-lg`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Home;
