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

  // ⭐ Check if already in cart
  const isAdded = cartItems.some((cartItem) => cartItem.id === item.id);

  // ⭐ Check if wishlisted
  const isWishlisted = wishlistItems.some((w) => w.id === item.id);

  // ⭐ DYNAMIC DISCOUNT CALCULATION
  const originalPrice = Number(item.mrp);
  const salePrice = Number(item.price);

  let discount = 0;

  if (originalPrice > salePrice && originalPrice > 0) {
    discount = Math.round(((originalPrice - salePrice) / originalPrice) * 100);
  }

  // ⭐ Add to Cart
  const handleAdd = () => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    dispatch(addToCart(item));
    navigate("/cart");
  };

  // ⭐ Wishlist Toggle
  const handleWishlist = () => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    dispatch(toggleWishlist(item));
  };

  return (
    <div className="p-3 rounded-xl shadow-sm hover:shadow-lg transition relative bg-white">
      {/* 🔥 SALE Badge — only if discount > 0 */}
      {discount > 0 && (
        <div className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded-md shadow">
          {discount}% OFF
        </div>
      )}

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

      {/* 🖼 Image */}
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-60 object-cover rounded-lg"
        onError={(e) => (e.target.src = "/fallback.png")}
      />

      {/* 📝 Name + Category */}
      <h2 className="font-semibold mt-3 text-[15px]">{item.name}</h2>
      <p className="text-gray-500 text-sm">{item.category}</p>

      {/* 💰 Prices */}
      <div className="mt-2 flex items-center gap-2">
        <span className="text-red-500 font-bold text-lg">₹{salePrice}</span>

        {originalPrice > salePrice && (
          <>
            <span className="line-through text-gray-500 text-sm">
              ₹{originalPrice}
            </span>

            <span className="text-green-600 text-sm font-semibold">
              {discount}% OFF
            </span>
          </>
        )}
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
