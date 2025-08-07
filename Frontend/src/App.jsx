import React from "react";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PublicSocketProvider from "./context/publicSocketContext";
import PrivateSocketProvider from "./context/privateSocketContext";

import UserAuth from "./pages/userAuth";

const App = () => {


  return (
    <>
      <ToastContainer position="top-center" autoClose={5000} />
      <PublicSocketProvider>
        <PrivateSocketProvider>
        <Routes>
          <Route
            path="/Home"
            element={<Navigate to="/signup/modal" replace />}
          />

          <Route path="*" element={<UserAuth />} />

          <Route path="/trade" element={<Home />} />
        </Routes>
        </PrivateSocketProvider>
      </PublicSocketProvider>
    </>
  );
};

export default App;
