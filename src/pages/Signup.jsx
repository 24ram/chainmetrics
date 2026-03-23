import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Signup successful 🚀");
        navigate("/login");
      } else {
        alert(data.detail);
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="bg-gray-900 p-8 rounded-xl w-[350px]">

        <h2 className="text-xl mb-4 text-white">Signup</h2>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 rounded bg-black text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password (min 6 chars)"
          className="w-full mb-4 p-2 rounded bg-black text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* 🔥 BUTTON */}
        <button
          onClick={handleSignup}
          className="w-full bg-green-500 hover:bg-green-600 py-2 rounded text-white font-semibold"
        >
          Create Account
        </button>

      </div>
    </div>
  );
}