import { useState } from "react";

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import Sales from "./pages/Sales";
import Navbar from "./Navbar/Navbar";
import Footer from "./Navbar/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Navbar stays fixed at the top */}
      <Navbar />
      {/* Main content area takes full height minus Navbar/Footer */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/sales" element={<Sales />} />
      </Routes>
      {/* Optional Footer
      <Footer /> */}
    </div>
  );
}

export default App;
