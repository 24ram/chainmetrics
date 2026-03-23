import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CoinTable() {
  const [coins, setCoins] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/coins")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCoins(data);
        } else {
          setCoins([]);
        }
      })
      .catch((err) => {
        console.error(err);
        setCoins([]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex justify-center items-start py-10">
      
      <div className="w-full max-w-5xl bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/10 shadow-lg">
        
        {/* HEADER */}
        <h1 className="text-center text-2xl font-bold text-white py-6 border-b border-white/10">
          Cryptocurrency Prices
        </h1>

        {/* TABLE */}
        {coins.length === 0 ? (
          <p className="text-center text-gray-400 py-10">Loading coins...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-300">
              
              {/* TABLE HEAD */}
              <thead className="text-xs uppercase text-gray-400 border-b border-white/10">
                <tr>
                  <th className="px-6 py-3">#</th>
                  <th className="px-6 py-3">Coin</th>
                  <th className="px-6 py-3 text-right">Price</th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {coins.map((coin, index) => (
                  <tr
                    key={coin.id}
                    onClick={() => navigate(`/coin/${coin.id}`)}
                    className="cursor-pointer border-b border-white/5 hover:bg-white/5 transition"
                  >
                    
                    {/* RANK */}
                    <td className="px-6 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    {/* COIN INFO */}
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className="h-6 w-6 object-contain"
                      />
                      <span className="font-medium text-white">
                        {coin.name}
                      </span>
                      <span className="text-xs uppercase text-gray-500">
                        {coin.symbol}
                      </span>
                    </td>

                    {/* PRICE */}
                    <td className="px-6 py-4 text-right font-semibold text-emerald-400">
                      ${coin.current_price?.toLocaleString()}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>
    </div>
  );
}