import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function Login() {
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Enter username and password");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.message.includes("successful")) {
        setUser({ username });

        // 🔥 Save login (persist)
        localStorage.setItem("user", JSON.stringify({ username }));

        alert("Login successful ✅");
        navigate("/");
      } else {
        alert("Invalid credentials ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h2 style={{ marginTop: "20px" }}>🔐 Login</h2>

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

      <button onClick={handleLogin} style={button}>
        Login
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
  background: "#3b82f6",
  color: "white",
  border: "none",
  cursor: "pointer",
};