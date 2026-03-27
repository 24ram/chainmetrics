import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Watchlist() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    setCoins(saved);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h1 style={{ marginTop: "20px" }}>⭐ Watchlist</h1>

      {coins.length === 0 ? (
        <p>No coins added yet</p>
      ) : (
        <ul>
          {coins.map((coin) => (
            <li key={coin.id}>
              {coin.name} - ${coin.current_price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}