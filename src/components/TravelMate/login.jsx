import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { FiMail, FiLock } from "react-icons/fi";
import { FaPlaneDeparture } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import auth from "../../auth";
import { isLoggedin } from "../../components/redux/authSlice"; // ✅ Import the action
import { ToastContainer, toast } from "react-toastify";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  function handleLogin(loginResponse) {
    const decode = jwtDecode(loginResponse.credential);
    console.log("Google User:", decode);
    
    //  Dispatch to Redux store
    dispatch(
      isLoggedin({
        uid: decode.sub,
        email: decode.email,
        name: decode.name,
        picture: decode.picture,
        provider: "google",
      })
    );
    
    setUser(decode); // Keep local state if needed
    toast.success(`Welcome ${decode.name}!`);
    
    //  Navigate with a small delay to ensure Redux state is updated
    setTimeout(() => {
      navigate("/user", { replace: true });
    }, 100);
  }

  //  Handle Google login error
  function handleLoginError() {
    // console.log("Google Sign In Failed");
    toast.error("Google sign in failed. Please try again.");
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }
    if (email.length <= 0) {
      toast.error("Email is required");
      return;
    }

    auth
      .loginUser(dispatch, email, password)
      .then(() => {
        toast.success(`Welcome back!`);
        setTimeout(() => {
          if (email === "admin@gmail.com" && password === "admin321") {
            navigate("/admin", { replace: true });
          } else {
            navigate("/user", { replace: true });
          }
        }, 1500);
        setEmail("");
        setPassword("");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  // reset password
  const handleForgotPassword = () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    auth
      .resetPassword(dispatch, email)
      .then((msg) => toast.success(msg))
      .catch((err) => toast.error(err.message));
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
              top: "0px",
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

      <div className="w-full max-w-sm bg-[#05131a] backdrop-blur-md rounded-xl p-6 shadow-[0_3px_12px_rgba(19,164,236,0.6)] border border-[#13A4EC]">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <FaPlaneDeparture className="text-[#13A4EC] text-4xl mb-3" />
          <h1 className="text-white text-xl font-semibold tracking-wide">
            Welcome Back
          </h1>
          <p className="text-gray-400 mt-1 text-sm text-center">
            Log In to continue your journey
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

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <FiMail className="absolute top-3 left-3 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] focus:bg-white/15 transition"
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
              className="w-full px-10 py-3 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#13A4EC] focus:bg-white/15 transition"
            />
          </div>
          <p
            onClick={handleForgotPassword}
            className="text-sm text-[#13A4EC] cursor-pointer hover:underline mt-2 text-right"
          >
            Forgot Password?
          </p>
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full bg-[#13A4EC] cursor-pointer hover:shadow-[0_3px_12px_rgba(19,164,236,0.7)] text-white py-3 rounded-lg font-medium transition duration-300 mt-6"
          >
            Log In
          </button>
        </form>

        {/* Or Google Log In */}
        <div className="mt-6 flex items-center">
          <div className="flex-1 h-px bg-gray-600"></div>
          <span className="px-4 text-gray-400 text-sm">Or continue with</span>
          <div className="flex-1 h-px bg-gray-600"></div>
        </div>
        <div className="mt-4 flex justify-center">
          <GoogleLogin
            onSuccess={handleLogin}
            onError={handleLoginError}
            theme="filled_black"
          />
        </div>

        {/* Sign Up Link */}
        <p className="mt-6 text-center text-gray-400 text-sm">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signUp")}
            className="text-[#13A4EC] cursor-pointer hover:underline font-medium"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;