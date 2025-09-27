import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { FaPlaneDeparture } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import auth from "../../auth";
import { ToastContainer, toast } from "react-toastify";

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmpassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // password check
    if (password.length < 6) {
      toast.error("Password must be atleast 6 characters long");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Password don't match confirmpassword");
      return;
    }
    auth
      .signupUser(dispatch, email, name, password)
      .then(() => {
        toast.success(`🎉 Welcome ${name}, your adventure starts now!`);
        if (email === "admin@gmail.com" && password === "admin321") {
          navigate("/admin");
        } else {
          navigate("/user");
        }

        setEmail("");
        setName("");
        setPassword("");
        setConfirmpassword("");
      })
      .catch((error) => {
        toast.info(error.message);
      });
  };

  return (
    <div className="min-h-screen bg-[#010c11] flex items-center justify-center px-4">
      <ToastContainer
        autoClose={3000}
        toastStyle={{
          width: "450px",
          height: "90px",
          fontSize: "20px",
          fontWeight: "600",
          padding: "16px",
          color: "#fff",
          backgroundColor: "#2d2d2d",
          boxShadow: "0 3px 12px rgba(19,164,236,0.6)",
        }}
        closeButton={({ closeToast }) => (
          <button
            onClick={closeToast}
            style={{
              color: "#fff",
              background: "transparent",
              position: "absolute",
              top: "5px",
              right: "10px",
              border: "none",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        )}
      />
      <div className="w-full max-w-md bg-[#05131a] backdrop-blur-md rounded-2xl p-8 shadow-[0_3px_12px_rgba(19,164,236,0.6)] border border-[#13A4EC]">
        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <FaPlaneDeparture className="text-[#13A4EC] text-5xl mb-2" />
          <h1 className="text-white text-2xl font-semibold tracking-wide">
            TravelMate
          </h1>
          <p className="text-gray-300 mt-2 text-sm text-center">
            Create your account to start your adventure
          </p>
        </div>
        {/* Admin Credentials Info */}
        <div className="mt-4 mb-6 text-center text-gray-500 text-sm space-y-1">
          <p className="flex items-center justify-center gap-2">
            <FiMail className="text-[#13A4EC]" /> admin@gmail.com
          </p>
          <p className="flex items-center justify-center gap-2">
            <FiLock className="text-[#13A4EC]" /> admin321
          </p>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <FiUser className="absolute top-3 left-3 text-gray-400" />
            <input
              type="text"
              placeholder="Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] transition"
            />
          </div>
          <div className="relative">
            <FiMail className="absolute top-3 left-3 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] transition"
            />
          </div>
          <div className="relative">
            <FiLock className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] transition"
            />
          </div>
          <div className="relative">
            <FiLock className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              placeholder="Confirm Password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmpassword(e.target.value)}
              className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] transition"
            />
          </div>
          <button
            type="submit"
            className="w-full outline-0 bg-[#13A4EC] hover:shadow-[0_3px_12px_rgba(19,164,236,0.6)] cursor-pointer text-white py-3 rounded-lg font-medium transition duration-300"
          >
            Sign Up
          </button>
        </form>

        {/* Sign In Link */}
        <p className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#13A4EC] cursor-pointer hover:underline"
          >
            Log In
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
