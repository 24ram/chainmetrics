import { useEffect, useState } from "react";
import axios from "axios";
import "./StatsCards.css";

function StatsCards() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/top-coins")
      .then(res => {
        const coins = res.data;

        if (!Array.isArray(coins) || coins.length === 0) {
          console.error("No coins data");
          setData(null);
          return;
        }

        try {
          const totalMarketCap = coins.reduce(
            (sum, coin) => sum + (coin.market_cap || 0),
            0
          );

          const totalVolume = coins.reduce(
            (sum, coin) => sum + (coin.total_volume || 0),
            0
          );

          const btc = coins.find(c => c.id === "bitcoin");
          const btcDominance = btc && btc.market_cap && totalMarketCap > 0
            ? ((btc.market_cap / totalMarketCap) * 100).toFixed(2)
            : "N/A";

          setData({
            marketCap: totalMarketCap,
            volume: totalVolume,
            dominance: btcDominance
          });
        } catch (err) {
          console.error("Error calculating stats:", err);
          setData(null);
        }
      })
      .catch(err => {
        console.error("Error fetching stats:", err);
        setData(null);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="stats-container">
        <div className="card bg-slate-900 border border-white/10">
          <p>Loading stats...</p>
        </div>
      </div>
    );

  if (!data)
    return (
      <div className="stats-container">
        <div className="card bg-slate-900 border border-white/10">
          <p>Unable to load stats</p>
        </div>
      </div>
    );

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