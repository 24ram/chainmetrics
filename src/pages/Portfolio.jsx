import { useEffect, useState } from "react";

export default function Portfolio() {
  const [coins, setCoins] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [selected, setSelected] = useState("");
  const [amount, setAmount] = useState("");

  // 🔥 Load coins
  useEffect(() => {
    fetch("http://127.0.0.1:8000/top-coins")
      .then((res) => res.json())
      .then((data) => setCoins(data))
      .catch(() => setCoins([]));
  }, []);

  // 🔥 Load portfolio from backend
  useEffect(() => {
    const username = localStorage.getItem("user");
    if (!username) return;

    fetch(`http://127.0.0.1:8000/portfolio/${username}`)
      .then((res) => res.json())
      .then((data) => setPortfolio(data))
      .catch(() => setPortfolio([]));
  }, []);

  // ➕ Add coin (save to backend)
  const addCoin = () => {
    if (!selected || !amount) return;

    const username = localStorage.getItem("user");
    if (!username) {
      alert("Please login first");
      return;
    }

    fetch("http://127.0.0.1:8000/portfolio", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        coin_id: selected,
        amount,
      }),
    })
      .then(() => {
        // Refresh portfolio after adding
        return fetch(`http://127.0.0.1:8000/portfolio/${username}`);
      })
      .then((res) => res.json())
      .then((data) => setPortfolio(data));

    setAmount("");
  };

  // ❌ Remove coin (frontend only for now)
  const removeCoin = (coin_id) => {
  const username = localStorage.getItem("user");

  fetch("http://127.0.0.1:8000/portfolio", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      coin_id,
    }),
  }).then(() => {
    // Refresh portfolio after delete
    fetch(`http://127.0.0.1:8000/portfolio/${username}`)
      .then((res) => res.json())
      .then((data) => setPortfolio(data));
  });
};

  // 💰 Total value calculation
  const totalValue = portfolio.reduce((sum, item) => {
    const coin = coins.find((c) => c.id === item.coin_id);
    if (!coin) return sum;
    return sum + coin.current_price * item.amount;
  }, 0);

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-6">Portfolio</h1>

      {/* ADD FORM */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="p-2 bg-gray-900 rounded"
        >
          <option value="">Select Coin</option>
          {coins.map((coin) => (
            <option key={coin.id} value={coin.id}>
              {coin.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="p-2 bg-gray-900 rounded"
        />

        <button
          onClick={addCoin}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
        {portfolio.length === 0 ? (
          <p>No assets added</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="text-gray-400">
              <tr>
                <th className="text-left">Coin</th>
                <th>Amount</th>
                <th>Price</th>
                <th>Value</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {portfolio.map((item, i) => {
                const coin = coins.find((c) => c.id === item.coin_id);
                if (!coin) return null;

                const value = coin.current_price * item.amount;

                return (
                  <tr key={i} className="border-t border-gray-800">
                    <td>{coin.name}</td>
                    <td className="text-center">{item.amount}</td>
                    <td className="text-center">
                      ${coin.current_price.toLocaleString()}
                    </td>
                    <td className="text-center">
                      ${value.toLocaleString()}
                    </td>

                    <td className="text-center">
                      <button
                        onClick={() => removeCoin(item.coin_id)}
                        className="text-red-500"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* TOTAL */}
      <div className="mt-6 text-xl font-bold">
        Total Value: ${totalValue.toLocaleString()}
      </div>
    </div>
  );
}