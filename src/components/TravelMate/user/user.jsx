import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { FaPlaneDeparture } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import auth from "../../../auth";
import {
  FiLogOut,
  FiUserPlus,
  FiMenu,
  FiX,
  FiCalendar,
  FiDollarSign,
  FiUser,
  FiMapPin,
  FiClock,
  FiTrendingUp,
  FiHeart,
  FiStar,
  FiGlobe,
  FiActivity,
  FiTarget,
  FiCreditCard,
} from "react-icons/fi";
import UserFormTrip from "./userFormTrip";

const User = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [isOpen, setIsOpen] = useState(false);
  const [openForm, setOpenForm] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  const getUserInitials = (email) => {
    if (!email) return "U";
    const namePart = email.split("@")[0].replace(/[^A-Za-z]/g, "");
    return namePart.charAt(0).toUpperCase() || "U";
  };

  const getTimeOfDay = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  function handleLogout() {
    auth.logOut(dispatch).then(() => {
      navigate("/", { replace: true });
    });
  }

  return (
    <div className="min-h-screen bg-[#010c11]">
      {/* Header */}
      <header className="w-full bg-[#010c11] shadow-[0_3px_12px_rgba(19,164,236,0.6)] fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <FaPlaneDeparture className="text-[#13A4EC] text-3xl" />
            <div className="flex flex-col">
              <span className="text-2xl uppercase tracking-wide font-semibold text-white">
                TravelMate
              </span>
              <div className="flex items-center gap-2">
                <FiUser className="text-gray-500 text-[14px]" />
                <p className="text-[10px] mt-1 text-gray-500 font-medium tracking-wider uppercase">
                  User Dashboard
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-6">
            {/* User Avatar */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#13A4EC] rounded-full flex items-center justify-center text-white font-bold">
                {getUserInitials(user?.email)}
              </div>

              {/* User Email - Hidden on smaller screens */}
              <div>
                <p className="text-sm text-white capitalize">
                  {user?.email
                    ? user.email.split("@")[0].replace(/[^A-Za-z]/g, "") ||
                      "User"
                    : "User"}
                </p>
                <p className="text-gray-500 text-sm">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex cursor-pointer items-center gap-2 px-4 py-2 rounded-lg border border-[#ec2513] text-gray-100 hover:shadow-[0_3px_12px_rgba(236,37,19,0.6)] hover:text-white hover:bg-[#ec2513]/20 transition duration-300"
            >
              <FiLogOut className="text-lg text-[#ec2513]" />
              Logout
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
          <div className="md:hidden bg-[#010c11] px-6 py-4 space-y-4 border-t border-[#13A4EC]">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#13A4EC] rounded-full flex items-center justify-center text-white font-bold">
                {getUserInitials(user?.email)}
              </div>

              {/* User Email - Hidden on smaller screens */}
              <div>
                <p className="text-sm text-white capitalize">
                  {user?.email?.split("@")[0]}
                </p>
                <p className="text-gray-500 text-sm">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#ec2513] text-gray-100 hover:bg-[#ec2513]/20 hover:text-white hover:shadow-[0_3px_12px_rgba(236,37,19,0.6)] transition duration-300"
            >
              <FiLogOut className="text-lg" />
              Logout
            </button>
          </div>
        )}
      </header>

      {/* User Banner */}
      <div className="pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="mt-[50px]">
                <h1 className="text-4xl lg:text-6xl font-medium text-gray-200 mb-4">
                  {getTimeOfDay()},{" "}
                  <span className="text-[#13A4EC] capitalize animate-pulse">
                    {user?.email
                      ? user.email.split("@")[0].replace(/[^A-Za-z]/g, "") ||
                        "User"
                      : "User"}
                  </span>
                  !
                </h1>
                <p className="text-lg lg:text-xl mt-6 text-gray-400 max-w-2xl">
                  Welcome{" "}
                  <span className="capitalize text-[#13A4EC] animate-pulse">
                    {user?.email
                      ? user.email.split("@")[0].replace(/[^A-Za-z]/g, "") ||
                        "User"
                      : "User"}
                  </span>
                  , Manage your trips effortlessly.
                </p>
              </div>

              {/* Right Side - Create Trip Button */}
              <div className="mt-8 lg:mt-0">
                <button
                  onClick={() => setOpenForm(true)}
                  className="border border-[#13A4EC] text-white py-4 px-7 rounded-lg font-semibold text-lg transition duration-300 flex items-center gap-3 cursor-pointer hover:shadow-[0_3px_12px_rgba(19,164,236,0.6)]"
                >
                  <FaPlaneDeparture className="text-xl text-[#13A4EC] animate-pulse" />
                  Create New Trip
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Dashboard Cards */}
      <div className="px-6 pb-12 mt-6">
        <div className="max-w-7xl mx-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Total Trips */}
            <div className="bg-gradient-to-br from-[#13A4EC]/20 to-[#13A4EC]/5 border border-[#13A4EC]/30 rounded-xl p-6 hover:shadow-[0_8px_32px_rgba(19,164,236,0.3)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-[#13A4EC]/20 rounded-lg">
                  <FiGlobe className="text-[#13A4EC] text-xl" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">11</h3>
              <p className="text-gray-400 text-sm">Total Trips</p>
            </div>

            {/* Total Budget */}
            <div className="bg-gradient-to-br from-violet-500/20 to-violet-500/5 border border-violet-500/30 rounded-xl p-6 hover:shadow-[0_8px_32px_rgba(139,92,246,0.3)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-violet-500/20 rounded-lg">
                  <FiDollarSign className="text-violet-400 text-xl" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">30000</h3>
              <p className="text-gray-400 text-sm">Total Budget</p>
            </div>

            {/* Total Spent */}
            <div className="bg-gradient-to-br from-indigo-500/20 to-indigo-500/5 border border-indigo-500/30 rounded-xl p-6 hover:shadow-[0_8px_32px_rgba(99,102,241,0.3)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-indigo-500/20 rounded-lg">
                  <FiCreditCard className="text-indigo-400 text-xl" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">12000</h3>
              <p className="text-gray-400 text-sm">Total Spent</p>
            </div>

            {/* Destinations */}
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border border-purple-500/30 rounded-xl p-6 hover:shadow-[0_8px_32px_rgba(168,85,247,0.3)] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <FiMapPin className="text-purple-400 text-xl" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">5</h3>
              <p className="text-gray-400 text-sm">Destinations</p>
            </div>
          </div>
        </div>
      </div>

      <UserFormTrip isOpen={openForm} onClose={() => setOpenForm(false)} />
    </div>
  );
};

export default User;
