import { useEffect, useState } from "react";
import axios from "axios";

function Sidebar() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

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
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-lg border border-white/10 p-5 sticky top-0">
      <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        🔥 <span className="text-purple-400">Trending</span>
      </h2>

      {loading ? (
        <p className="text-gray-400 text-sm">Loading...</p>
      ) : coins.length === 0 ? (
        <p className="text-gray-400 text-sm">No coins available</p>
      ) : (
        <div className="space-y-2">
          {coins.map((coin) => (
            <div
              key={coin.id}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 transition cursor-pointer group"
            >
              <img
                src={coin.image}
                alt={coin.name}
                className="w-8 h-8 rounded-full border border-white/10"
              />
              <div className="min-w-0 flex-1">
                <p className="text-white text-sm font-medium truncate group-hover:text-purple-300 transition">
                  {coin.name}
                </p>
                <p className="text-[0.65rem] text-gray-400 uppercase tracking-wide">{coin.symbol}</p>
              </div>
              <span className="text-xs text-gray-400">#{coin.market_cap_rank || "-"}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Sidebar;