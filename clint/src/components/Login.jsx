import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await axios.post("http://localhost:5000/api/login", { email, password });
      if (res.data.token) {
        onLogin(res.data.token);
        navigate("/quotes");
      }
    } catch (err) {
      setMsg(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Sign In</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
        <input
          type="email"
          placeholder="Gmail"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="border border-blue-200 rounded px-3 py-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className="border border-blue-200 rounded px-3 py-2"
        />
        <button className="bg-blue-600 text-white rounded py-2 font-semibold hover:bg-blue-700 transition" type="submit">
          Login
        </button>
        <div className="text-red-600 text-sm">{msg}</div>
      </form>
      <div className="flex gap-4 mt-4">
        <Link to="/signup" className="text-blue-600 underline text-sm">Sign Up</Link>
        <Link to="/forgot-password" className="text-blue-600 underline text-sm">Forgot Password?</Link>
      </div>
    </div>
  );
}