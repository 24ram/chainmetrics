import { useEffect, useState } from "react";
import axios from "axios";

function Sidebar() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/top-coins")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setCoins(res.data.slice(0, 5));
        } else {
          console.log("API ERROR:", res.data);
          setCoins([]);
        }
      })
      .catch((err) => {
        console.log("ERROR:", err);
        setCoins([]);
      });
  }, []);

  return (
    <div
      style={{
        width: "250px",
        background: "#0f172a",
        padding: "16px",
        borderRadius: "12px",
        height: "fit-content",
      }}
    >
      <h2 style={{ marginBottom: "16px", fontWeight: "bold" }}>
        🔥 Trending Coins
      </h2>

      {coins.length === 0 ? (
        <p style={{ color: "gray" }}>Loading...</p>
      ) : (
        coins.map((coin) => (
          <div
            key={coin.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "12px",
              padding: "8px",
              borderRadius: "8px",
            }}
          >
            {/* ✅ HARD FIX (cannot grow anymore) */}
            <img
              src={coin.image}
              alt={coin.name}
              style={{
                width: "30px",
                height: "30px",
                minWidth: "30px",   // 🔥 important
                maxWidth: "30px",   // 🔥 important
                objectFit: "contain",
              }}
            />

            <div>
              <div style={{ fontSize: "14px" }}>{coin.name}</div>
              <div style={{ fontSize: "12px", color: "gray" }}>
                {coin.symbol.toUpperCase()}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Sidebar;