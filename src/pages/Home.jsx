import Sidebar from "../components/Sidebar";
import CoinTable from "../components/CoinTable";

function Home() {
  return (
    <div className="flex w-screen min-h-screen bg-[#020617] text-white">

      {/* Sidebar */}
      <div className="w-64 bg-[#0f172a] p-4 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 w-full p-6 flex flex-col">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6">
          🚀 ChainMetrics
        </h1>

        {/* Table Card */}
        <div className="bg-[#0f172a] p-6 rounded-xl w-full flex-1 flex flex-col">

          <h2 className="text-xl font-semibold mb-4">
            Market Overview
          </h2>

          {/* Search Bar */}
          <input
            id="search"
            name="search"
            type="text"
            placeholder="Search coin..."
            className="mb-4 p-3 rounded-lg bg-[#1e293b] text-white outline-none w-full"
          />

          {/* Table */}
          <div className="flex-1 overflow-auto">
            <CoinTable />
          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;