import { useNavigate } from "react-router-dom";

export default function CoinTable({ coins }) {
  const navigate = useNavigate();

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ background: "#0f172a", color: "white" }}>
          <th style={th}>#</th>
          <th style={th}>Coin</th>
          <th style={th}>Price</th>
          <th style={th}>24h %</th>
          <th style={th}>Market Cap</th>
        </tr>
      </thead>

      <tbody>
        {coins.map((coin, index) => (
          <tr
            key={coin.id}
            style={{ borderBottom: "1px solid #ccc", cursor: "pointer" }}
            onClick={() => navigate(`/coin/${coin.id}`)}
          >
            <td style={td}>{index + 1}</td>

            {/* 🔥 Coin + Image */}
            <td style={td}>
              <img
                src={coin.image}
                alt={coin.name}
                width="25"
                style={{ marginRight: "10px" }}
              />
              {coin.name}
            </td>

            <td style={td}>${coin.current_price}</td>

            {/* 🔥 24h Change */}
            <td
              style={{
                ...td,
                color:
                  coin.price_change_percentage_24h > 0
                    ? "green"
                    : "red",
              }}
            >
              {coin.price_change_percentage_24h.toFixed(2)}%
            </td>

            <td style={td}>
              ${coin.market_cap.toLocaleString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const th = { padding: "10px", textAlign: "left" };
const td = { padding: "10px" };