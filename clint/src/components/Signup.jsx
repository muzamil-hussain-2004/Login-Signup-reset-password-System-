import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const [form, setForm] = useState({ name: "", lastname: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await axios.post("http://localhost:5000/api/signup", form);
      setMsg(res.data.message || "Signup successful!");
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      setMsg(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Sign Up</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
        <input name="name" placeholder="First Name" value={form.name} onChange={handleChange} required className="border border-blue-200 rounded px-3 py-2" />
        <input name="lastname" placeholder="Last Name" value={form.lastname} onChange={handleChange} required className="border border-blue-200 rounded px-3 py-2" />
        <input name="email" type="email" placeholder="Gmail" value={form.email} onChange={handleChange} required className="border border-blue-200 rounded px-3 py-2" />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required className="border border-blue-200 rounded px-3 py-2" />
        <button className="bg-blue-600 text-white rounded py-2 font-semibold hover:bg-blue-700 transition" type="submit">
          Register
        </button>
        <div className="text-red-600 text-sm">{msg}</div>
      </form>
      <div className="flex gap-4 mt-4">
        <Link to="/" className="text-blue-600 underline text-sm">Back to Login</Link>
      </div>
    </div>
  );
}