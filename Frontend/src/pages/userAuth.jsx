import { Routes, Route, useLocation, useNavigate, Navigate } from "react-router-dom";
import Register from "../pages/Signup";
import Login from "../pages/Login"; 
import ParticleCanvas from "../components/particles";
import {NavLink} from 'react-router-dom';


const UserAuth = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAuthSuccess = () => {
   
    navigate("/trade");
  };

  return (
    <div className="bg_image min-h-screen relative">
      <ParticleCanvas />

      <div
        className="bg-[#2d3440] text-[#ffffff96] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[100vh] w-[400px] rounded-md"
        style={{ boxShadow: "rgba(255, 255, 255, 0.1) 0px 4px 12px" }}
      >
        <div className="flex border-b border-[#3e4655]">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `flex-1 text-center py-4 transition-all ${
                isActive ? "bg-gray-700 border-b border-sky-400 text-sky-100" : ""
              }`
            }
          >
            Sign In
          </NavLink>

          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `flex-1 text-center py-4 transition-all ${
                isActive ? "bg-gray-700 border-b border-sky-400 text-sky-100" : ""
              }`
            }
          >
            Sign Up
          </NavLink>
        </div>

        <Routes location={location}>
          <Route path="login" element={<Login onSuccess={handleAuthSuccess} />} />
          <Route path="signup" element={<Register onSuccess={handleAuthSuccess} />} />
          <Route path="*" element={<Navigate to="login" replace />} />
        </Routes>
      </div>
    </div>
  );
};

export default UserAuth;
