import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Forget from "./components/Forget";
import Reset from "./components/Reset";
import Quotes from "./components/Quotes";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const handleLogin = (jwt) => {
    setToken(jwt);
    localStorage.setItem("token", jwt);
  };

  const handleLogout = () => {
    setToken("");
    localStorage.removeItem("token");
  };

  return (
    <Router>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-white to-blue-100">
        <div className="w-full max-w-md mx-auto">
          <Routes>
            <Route path="/" element={token ? <Navigate to="/quotes" /> : <Login onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<Forget />} />
            <Route path="/reset-password/:token" element={<Reset />} />
            <Route
              path="/quotes"
              element={
                token ? <Quotes onLogout={handleLogout} /> : <Navigate to="/" />
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;