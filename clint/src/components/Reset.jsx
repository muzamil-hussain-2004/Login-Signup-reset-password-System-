import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Reset() {
  const { token } = useParams();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await axios.post("http://localhost:5000/api/reset-password", { email, token, newPassword });
      setMsg(res.data.message || "Password reset successful!");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setMsg(err.response?.data?.error || "Error resetting password.");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Reset Password</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
        <input
          type="email"
          placeholder="Your Gmail"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="border border-blue-200 rounded px-3 py-2"
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          required
          className="border border-blue-200 rounded px-3 py-2"
        />
        <button className="bg-blue-600 text-white rounded py-2 font-semibold hover:bg-blue-700 transition" type="submit">
          Reset Password
        </button>
        {msg && <div className="text-red-600 text-sm">{msg}</div>}
      </form>
      <div className="flex gap-4 mt-4">
        <Link to="/" className="text-blue-600 underline text-sm">Back to Login</Link>
      </div>
    </div>
  );
}