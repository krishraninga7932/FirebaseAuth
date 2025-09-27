import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import auth from "../../../auth";

const Admin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    auth.logOut(dispatch).then(() => {
      navigate("/", { replace: true });
    });
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white px-4">
      <div className="bg-gray-800 rounded-xl p-8 shadow-lg w-full max-w-lg text-center">
        <h1 className="text-3xl font-bold mb-4 text-[#13A4EC]">
          Welcome Admin
        </h1>
        <p className="text-gray-400 mb-6">
          Welcome to the admin dashboard. You can manage users, content, and
          settings from here.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-[#13A4EC] px-6 py-2 rounded-lg font-medium hover:bg-blue-500 transition">
            Manage Users
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500/20 cursor-pointer border-red-500 border-[1px] px-6 py-2 rounded-lg font-medium hover:bg-red-500 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Admin;
