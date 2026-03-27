import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={navStyle}>
      <h2>🚀 ChainMetrics</h2>

      <div>
        <Link to="/" style={link}>Dashboard</Link>
        <Link to="/watchlist" style={link}>Watchlist</Link>
        <Link to="/login" style={link}>Login</Link>
        <Link to="/signup" style={link}>Signup</Link>
      </div>
    </div>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#0f172a",
  color: "white",
  padding: "15px",
  borderRadius: "10px",
};

const link = {
  color: "white",
  marginLeft: "15px",
  textDecoration: "none",
};