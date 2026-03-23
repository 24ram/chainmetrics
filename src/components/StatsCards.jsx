import { useEffect, useState } from "react";
import axios from "axios";
import "./StatsCards.css";

function StatsCards() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/top-coins/")
      .then(res => {
        const coins = res.data;

        const totalMarketCap = coins.reduce(
          (sum, coin) => sum + coin.market_cap,
          0
        );

        const totalVolume = coins.reduce(
          (sum, coin) => sum + coin.total_volume,
          0
        );

        const btc = coins.find(c => c.id === "bitcoin");
        const btcDominance = ((btc.market_cap / totalMarketCap) * 100).toFixed(2);

        setData({
          marketCap: totalMarketCap,
          volume: totalVolume,
          dominance: btcDominance
        });
      })
      .catch(err => console.error(err));
  }, []);

  if (!data) return <p style={{ color: "white" }}>Loading stats...</p>;

  return (
    <div className="stats-container">
      <div className="card">
        <p>Total Market Cap</p>
        <h2>${data.marketCap.toLocaleString()}</h2>
      </div>

      <div className="card">
        <p>24h Volume</p>
        <h2>${data.volume.toLocaleString()}</h2>
      </div>

      <div className="card">
        <p>BTC Dominance</p>
        <h2>{data.dominance}%</h2>
      </div>
    </div>
  );
}

export default StatsCards;