import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Heart, Handbag, Search } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* --- Left: Logo --- */}
        <div className="flex items-center gap-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
            alt="Nike Logo"
            className="w-16"
          />
        </div>

        {/* --- Center: Menu Links (Desktop) --- */}
        <div className="hidden md:flex gap-8 text-gray-800 font-medium">
          <Link to="/" className="hover:text-black">
            New & Featured
          </Link>
          <Link to="/men" className="hover:text-black">
            Men
          </Link>
          <Link to="/women" className="hover:text-black">
            Women
          </Link>
          <Link to="/kids" className="hover:text-black">
            Kids
          </Link>
          <Link to="/sales" className="hover:text-black">
            Sale
          </Link>
          <Link to="/snkrs" className="hover:text-black">
            SNKRS
          </Link>
        </div>

        {/* --- Right: Search + Icons --- */}
        <div className="hidden md:flex items-center gap-4">
          {/* Search bar */}
          <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none px-2 text-sm"
            />
          </div>

          {/* Icons */}
          <div className="border border-transparent rounded-full p-2 transition-all cursor-pointer hover:bg-gray-200">
            <Heart size={22} className="text-gray-700" />
          </div>

          <div className="border border-transparent rounded-full p-2 transition-all cursor-pointer hover:bg-gray-200">
            <Handbag size={22} className=" text-black transition-all" />
          </div>
        </div>

        {/* --- Hamburger Icon (Mobile) --- */}
        <div
          className="md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </div>
      </div>

      {/* --- Mobile Menu --- */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg flex flex-col items-center py-4 space-y-4">
          <Link to="/men" onClick={() => setOpen(false)}>
            Men
          </Link>
          <Link to="/women" onClick={() => setOpen(false)}>
            Women
          </Link>
          <Link to="/kids" onClick={() => setOpen(false)}>
            Kids
          </Link>
          <Link to="/sales" onClick={() => setOpen(false)}>
            Sales
          </Link>

          <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full w-4/5">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none px-2 text-sm w-full"
            />
          </div>

          <div className="flex gap-6 mt-3">
            <Heart
              size={24}
              className="cursor-pointer rounded-full text-gray-700 hover:text-gray-700 transition-all"
            />

            <Handbag
              size={24}
              className="cursor-pointer hover:text-black transition-all"
            />
          </div>
        </div>
      )}
    </nav>
  );
}
