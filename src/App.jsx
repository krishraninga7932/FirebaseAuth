import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/TravelMate/home";
import SignUp from "./components/TravelMate/signUp";
import Admin from "./components/TravelMate/admin/admin";
import User from "./components/TravelMate/user/user";
import Login from "./components/TravelMate/login";
import TravelMate2 from "./components/travelmate2";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/user" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
