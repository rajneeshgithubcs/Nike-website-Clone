import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../redux/slices/wishlistSlice";
import { addToCart } from "../redux/slices/cartSlice";
import { Heart, ShoppingBag } from "lucide-react";

export default function WishlistPage() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items || []);

  const handleRemove = (item) => {
    dispatch(toggleWishlist(item));
  };

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    dispatch(toggleWishlist(item)); // remove from wishlist once added
    alert("✅ Item moved to cart!");
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-6 md:px-16 pb-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <p className="text-gray-600 text-lg">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition-all"
            >
              {/* Product Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover rounded-lg mb-4"
              />

              {/* Product Info */}
              <div className="flex flex-col flex-grow">
                <h2 className="font-semibold text-gray-800 text-lg">
                  {item.name}
                </h2>
                <p className="text-gray-500 text-sm">{item.category}</p>
                <p className="font-semibold text-gray-900 mt-2">{item.price}</p>
              </div>

              {/* Buttons */}
              <div className="flex justify-between items-center mt-4">
                <button
                  onClick={() => handleAddToCart(item)}
                  className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-900 transition-all"
                >
                  <ShoppingBag size={16} /> Add to Cart
                </button>

                <button
                  onClick={() => handleRemove(item)}
                  className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-all"
                >
                  <Heart size={16} className="text-red-500" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
