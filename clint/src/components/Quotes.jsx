import React from "react";

const QUOTES = [
  "The best way to get started is to quit talking and begin doing.",
  "Success is not in what you have, but who you are.",
  "Opportunities don't happen, you create them.",
  "Don't watch the clock; do what it does. Keep going.",
  "Great things never come from comfort zones."
];

export default function Quotes({ onLogout }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Motivational Quotes</h2>
      <ul className="mb-6">
        {QUOTES.map((q, i) => (
          <li key={i} className="text-lg text-gray-700 mb-3">"{q}"</li>
        ))}
      </ul>
      <button
        className="bg-red-600 text-white rounded py-2 px-6 font-semibold hover:bg-red-700 transition"
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  );
}