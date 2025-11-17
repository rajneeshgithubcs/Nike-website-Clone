import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Heart,
  Handbag,
  Search,
  User,
  ChevronDown,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/userSlice";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { totalQuantity } = useSelector((state) => state.cart);
  const wishlistItems = useSelector((state) => state.wishlist.items || []);
  const userInfo = useSelector((state) => state.user.userInfo);
  const { orders } = useSelector((state) => state.orders);

  // Route mapping function
  const convertToRoute = (text) => {
    if (text === "New & Featured") return "/";
    if (text === "Sale") return "/sale";
    return `/${text.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "")}`;
  };

  // LOGOUT
  const handleLogout = () => {
    dispatch(logout());
    setProfileOpen(false);
    navigate("/login");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3 relative">
        {/* LEFT LOGO */}
        <Link to="/" onClick={() => setOpen(false)}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
            alt="Nike Logo"
            className="w-16"
          />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 text-gray-800 font-medium">
          {["New & Featured", "Men", "Women", "Kids", "Sale", "SNKRS"].map(
            (text, i) => (
              <Link
                key={i}
                to={convertToRoute(text)}
                className="hover:text-black transition-all"
              >
                {text}
              </Link>
            )
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="hidden md:flex items-center gap-4 relative">
          {/* Search */}
          <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none px-2 text-sm w-[120px]"
            />
          </div>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative rounded-full p-2 hover:bg-gray-200 transition-all"
          >
            <Heart size={22} className="text-gray-700" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-[6px] rounded-full">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative rounded-full p-2 hover:bg-gray-200 transition-all"
          >
            <Handbag size={22} className="text-black" />
            {totalQuantity > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-xs px-[6px] rounded-full">
                {totalQuantity}
              </span>
            )}
          </Link>

          {/* USER PROFILE DROPDOWN */}
          {userInfo ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 hover:bg-gray-100 px-3 py-1 rounded-full transition-all"
              >
                <User size={22} className="text-gray-700" />
                <span className="text-sm font-medium text-gray-800">
                  Hi, {userInfo.name}
                </span>
                <ChevronDown size={16} className="text-gray-600" />
              </button>

              {/* PREMIUM DROPDOWN */}
              <div
                className={`absolute right-0 mt-3 w-64 bg-white/90 backdrop-blur-xl 
                border border-gray-300 rounded-2xl shadow-xl
                transition-all duration-300 ease-out
                ${
                  profileOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-3"
                }`}
              >
                <div className="py-2">
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-800 
                    hover:bg-gray-100 rounded-xl transition"
                  >
                    <span className="text-blue-600 text-lg">👤</span>
                    My Profile
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-800 
                    hover:bg-gray-100 rounded-xl transition"
                  >
                    <span className="text-gray-800 text-lg">🛒</span>
                    My Orders
                    {orders.length > 0 && (
                      <span className="text-xs bg-gray-200 px-2 py-[2px] rounded-full ml-auto">
                        {orders.length}
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/wishlist"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-800 
                    hover:bg-gray-100 rounded-xl transition"
                  >
                    <span className="text-red-500 text-lg">❤️</span>
                    Wishlist
                  </Link>

                  <hr className="my-2" />

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-red-600 
                    hover:bg-red-50 rounded-xl w-full text-left transition"
                  >
                    <span className="text-base">🚪</span>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-700 hover:text-black"
            >
              Login
            </Link>
          )}
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div
          className="md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg flex flex-col items-center py-4 space-y-4">
          {["New & Featured", "Men", "Women", "Kids", "Sale", "SNKRS"].map(
            (text, i) => (
              <Link
                key={i}
                to={convertToRoute(text)}
                onClick={() => setOpen(false)}
                className="text-gray-800 hover:text-black"
              >
                {text}
              </Link>
            )
          )}

          {userInfo ? (
            <div className="mt-4 flex flex-col items-center gap-2">
              <span className="text-sm font-medium text-gray-800">
                Hi, {userInfo.name} 👋
              </span>

              <Link
                to="/orders"
                onClick={() => setOpen(false)}
                className="text-sm text-gray-700 hover:underline"
              >
                My Orders
              </Link>

              <Link
                to="/wishlist"
                onClick={() => setOpen(false)}
                className="text-sm text-gray-700 hover:underline"
              >
                Wishlist
              </Link>

              <button
                onClick={() => {
                  handleLogout();
                  setOpen(false);
                }}
                className="text-xs bg-gray-200 px-4 py-1 rounded hover:bg-gray-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="text-sm font-semibold text-gray-700 hover:text-black mt-3"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
