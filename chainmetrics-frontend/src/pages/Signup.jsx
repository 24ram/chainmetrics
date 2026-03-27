import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!username || !password) {
      alert("Enter username and password");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      console.log("Signup response:", data);

      if (data.message) {
        alert(data.message);
      } else if (data.error) {
        alert(data.error);
      } else {
        alert("Something went wrong");
      }

    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h2 style={{ marginTop: "20px" }}>📝 Signup</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={input}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={input}
      />

      <button onClick={handleSignup} style={button}>
        Signup
      </button>
    </div>
  );
}

const input = {
  display: "block",
  marginBottom: "10px",
  padding: "10px",
  width: "250px",
};

const button = {
  padding: "10px",
  background: "#10b981",
  color: "white",
  border: "none",
  cursor: "pointer",
};