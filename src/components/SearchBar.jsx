import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(() => {
      fetch(`http://127.0.0.1:8000/search?query=${query}`)
        .then((res) => res.json())
        .then((data) => {
          setResults(data.coins || []);
        })
        .catch(() => setResults([]));
    }, 300);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        placeholder="Search coins..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 rounded-lg bg-gray-900 text-white outline-none"
      />

      {results.length > 0 && (
        <div className="absolute top-12 w-full bg-gray-900 border border-gray-800 rounded-lg max-h-60 overflow-y-auto z-50">
          {results.slice(0, 10).map((coin) => (
            <div
              key={coin.id}
              onClick={() => {
                navigate(`/coin/${coin.id}`);
                setQuery("");
                setResults([]);
              }}
              className="flex items-center gap-3 p-2 hover:bg-gray-800 cursor-pointer"
            >
              <img
                src={coin.thumb}
                alt={coin.name}
                className="w-6 h-6"
              />
              <span>{coin.name}</span>
              <span className="text-gray-400 text-xs uppercase">
                {coin.symbol}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}