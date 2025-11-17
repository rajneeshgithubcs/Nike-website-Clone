import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";

const SalesCard = ({ item }) => {
  if (!item) return null;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const userInfo = useSelector((state) => state.user.userInfo);

  // Check if item is already in cart
  const isAdded = cartItems.some((cartItem) => cartItem.id === item.id);

  // Check if item is in wishlist
  const isWishlisted = wishlistItems.some((w) => w.id === item.id);

  const discount =
    item.mrp && item.price
      ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
      : 0;

  // ⭐ Add to Cart (with login check)
  const handleAdd = () => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    dispatch(addToCart(item));
    navigate("/cart");
  };

  // ⭐ Add / Remove Wishlist
  const handleWishlist = () => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    dispatch(toggleWishlist(item));
  };

  return (
    <div className="p-3 rounded-xl shadow-sm hover:shadow-lg transition relative bg-white">
      {/* SALE Badge */}
      <div className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded-md shadow">
        SALE
      </div>

      {/* ❤️ Wishlist Button */}
      <button
        onClick={handleWishlist}
        className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-200 transition"
      >
        <Heart
          size={20}
          className={
            isWishlisted
              ? "text-red-600 fill-red-600"
              : "text-gray-700 hover:text-red-600"
          }
        />
      </button>

      <img
        src={item.image}
        alt={item.name}
        className="w-full h-60 object-cover rounded-lg"
        onError={(e) => (e.target.src = "/fallback.png")}
      />

      <h2 className="font-semibold mt-3 text-[15px]">{item.name}</h2>
      <p className="text-gray-500 text-sm">{item.category}</p>

      <div className="mt-2 flex items-center gap-2">
        <span className="text-red-500 font-bold text-lg">₹{item.price}</span>
        <span className="line-through text-gray-500 text-sm">₹{item.mrp}</span>
        <span className="text-green-600 text-sm font-semibold">
          {discount}% OFF
        </span>
      </div>

      {/* ⭐ Add to Cart Button */}
      <button
        onClick={handleAdd}
        disabled={isAdded}
        className={`mt-4 w-full py-2 rounded-lg font-semibold text-sm transition ${
          isAdded
            ? "bg-green-600 text-white cursor-default"
            : "bg-black text-white hover:bg-gray-800"
        }`}
      >
        {isAdded ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
};

export default SalesCard;
