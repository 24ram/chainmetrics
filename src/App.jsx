import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CoinTable from "./components/CoinTable";
import CoinDetails from "./pages/CoinDetails";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#020617] to-black text-white">
      
      {/* ONLY ONE NAVBAR */}
      <Navbar />

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<CoinTable />} />
        <Route path="/coin/:id" element={<CoinDetails />} />
      </Routes>

    </div>
  );
}

export default App;