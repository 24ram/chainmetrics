import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CoinTable from "../components/CoinTable";
import SearchBar from "../components/SearchBar";

export default function Dashboard() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/coins")
      .then((res) => res.json())
      .then((data) => setCoins(data))
      .catch((err) => console.error(err));
  }, []);

  // 🔎 FILTER LOGIC
  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <Navbar />

      <h1 style={{ marginTop: "20px" }}>📊 Crypto Dashboard</h1>

      {/* Stats */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Market Cap</h3>
          <p>$1.89T</p>
        </div>
        <div style={cardStyle}>
          <h3>24h Volume</h3>
          <p>$56.7B</p>
        </div>
        <div style={cardStyle}>
          <h3>BTC Dominance</h3>
          <p>70.22%</p>
        </div>
      </div>

      {/* SEARCH */}
      <div style={{ marginTop: "30px" }}>
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      {/* TABLE */}
      <div style={{ marginTop: "10px" }}>
        <h2>Coins</h2>
        <CoinTable coins={filteredCoins} />
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#1e293b",
  color: "white",
  padding: "20px",
  borderRadius: "10px",
  width: "200px",
};