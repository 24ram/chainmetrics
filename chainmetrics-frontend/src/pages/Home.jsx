import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CoinTable from "../components/CoinTable";
import StatsCards from "../components/StatsCards";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto px-4 py-6 max-w-[1480px]">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-2xl border border-white/10 bg-slate-900/60 p-4 backdrop-blur-xl shadow-xl">
                <Sidebar />
              </div>
            </aside>

            <main className="space-y-6">
              <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl shadow-xl">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                  Cryptocurrency Dashboard
                </h1>
                <p className="mt-2 text-sm text-slate-300">
                  Real-time market metrics, top coins, and performance indicators.
                </p>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatsCards />
              </section>

              <section className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 backdrop-blur-xl shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <h2 className="text-xl font-semibold text-white">Top Cryptocurrencies</h2>
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    type="text"
                    placeholder="Search by name or symbol..."
                    className="w-full sm:w-72 rounded-lg border border-white/20 bg-slate-800/70 px-4 py-2 text-white placeholder:text-slate-400 shadow-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30 outline-none transition"
                  />
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/60">
                  <CoinTable search={search} />
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;