import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";

// Page Imports
import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import Sales from "./pages/Sales";
import Snkrs from "./pages/Snkrs";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/CheckOut";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import WishlistPage from "./pages/WishlistPage";

// ⭐ NEW IMPORT
import PaymentSuccess from "./pages/PaymentSuccess";

import Navbar from "./Navbar/Navbar";
import Footer from "./Navbar/Footer";

// Redux imports
import { login } from "./redux/slices/userSlice";

function App() {
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state.user.userInfo);

  // Protected Route Wrapper
  const ProtectedRoute = ({ children }) => {
    return userInfo ? children : <Navigate to="/login" replace />;
  };

  // Keep user logged in using localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("userInfo");
    if (storedUser && !userInfo) {
      dispatch(login(JSON.parse(storedUser)));
    }
  }, [dispatch, userInfo]);

  return (
    <div className="min-h-screen w-full flex flex-col">
      <Navbar />

      <main className="flex-1 pt-16">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<Men />} />
          <Route path="/women" element={<Women />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/sale" element={<Sales />} />
          <Route path="/snkrs" element={<Snkrs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <WishlistPage />
              </ProtectedRoute>
            }
          />

          {/* ⭐ NEW: Payment Success Route */}
          <Route
            path="/payment-success"
            element={
              <ProtectedRoute>
                <PaymentSuccess />
              </ProtectedRoute>
            }
          />

          {/* 404 Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
