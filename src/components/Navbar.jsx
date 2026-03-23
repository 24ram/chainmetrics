export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-8 py-4 bg-white/5 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-purple-400">
        ChainMetrics 🚀
      </h1>

      <input
        placeholder="Search coins..."
        className="bg-white/10 px-4 py-2 rounded-lg text-white placeholder-gray-400 outline-none"
      />
    </div>
  );
}