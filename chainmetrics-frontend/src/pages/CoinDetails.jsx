import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function CoinDetails() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    // 🔥 Fetch coin details
    fetch("http://127.0.0.1:8000/coins")
      .then((res) => res.json())
      .then((data) => {
        const selected = data.find((c) => c.id === id);
        setCoin(selected);
      });

    // 🔥 Fetch chart data
    fetch(`http://127.0.0.1:8000/coin/${id}/chart`)
      .then((res) => res.json())
      .then((data) => {
        const prices = data.prices;

        const labels = prices.map((p) =>
          new Date(p[0]).toLocaleDateString()
        );

        const values = prices.map((p) => p[1]);

        setChartData({
          labels,
          datasets: [
            {
              label: id.toUpperCase(),
              data: values,
              borderColor: "#3b82f6",
              backgroundColor: "rgba(59,130,246,0.2)",
            },
          ],
        });
      });
  }, [id]);

  if (!coin || !chartData) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <Navbar />

      {/* 🔥 HEADER */}
      <div style={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
        <img src={coin.image} alt={coin.name} width="40" />
        <h1 style={{ marginLeft: "10px" }}>
          {coin.name} ({coin.symbol.toUpperCase()})
        </h1>
      </div>

      {/* 🔥 INFO CARD */}
      <div style={card}>
        <p><strong>💰 Price:</strong> ${coin.current_price}</p>
        <p>
          <strong>📊 Market Cap:</strong>{" "}
          ${coin.market_cap.toLocaleString()}
        </p>
        <p
          style={{
            color:
              coin.price_change_percentage_24h > 0 ? "green" : "red",
          }}
        >
          <strong>📈 24h Change:</strong>{" "}
          {coin.price_change_percentage_24h.toFixed(2)}%
        </p>
        <p><strong>🔺 High 24h:</strong> ${coin.high_24h}</p>
        <p><strong>🔻 Low 24h:</strong> ${coin.low_24h}</p>
        <p><strong>🏆 ATH:</strong> ${coin.ath}</p>
      </div>

      {/* 📈 CHART */}
      <div style={{ marginTop: "40px" }}>
        <h2>📈 7 Day Price Chart</h2>
        <Line data={chartData} />
      </div>
    </div>
  );
}

const card = {
  marginTop: "20px",
  padding: "20px",
  background: "#1e293b",
  color: "white",
  borderRadius: "10px",
  width: "350px",
};