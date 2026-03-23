import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";

export default function PriceChart({ coinId }) {
  const [data, setData] = useState([]);
  const [days, setDays] = useState(7);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/coin/${coinId}/chart?days=${days}`)
      .then((res) => res.json())
      .then((res) => {
        if (!res.prices) return;

        const formatted = res.prices.map((item) => ({
          time: new Date(item[0]).toLocaleDateString(),
          price: item[1],
        }));

        setData(formatted);
      })
      .catch(() => setData([]));
  }, [coinId, days]);

  return (
    <div className="bg-gray-900 p-4 rounded-xl mt-6">
      {/* Toggle */}
      <div className="flex gap-2 mb-4">
        {[7, 30, 365].map((d) => (
          <button
            key={d}
            onClick={() => setDays(d)}
            className={`px-3 py-1 rounded-lg text-sm ${
              days === d
                ? "bg-blue-500 text-white"
                : "bg-gray-800 text-gray-300"
            }`}
          >
            {d === 365 ? "1Y" : `${d}D`}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="w-full h-64">
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="time" hide />
            <YAxis domain={["auto", "auto"]} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}