import { useParams } from "react-router-dom";

export default function CoinDetails() {
  const { id } = useParams();

  return (
    <div className="min-h-screen flex items-center justify-center text-white">
      <div className="bg-white/10 p-10 rounded-xl">
        <h1 className="text-3xl font-bold">{id.toUpperCase()}</h1>
        <p className="mt-4">Details coming soon...</p>
      </div>
    </div>
  );
}