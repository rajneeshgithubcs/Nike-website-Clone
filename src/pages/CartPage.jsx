import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
  deleteItem,
  clearCart,
  updateItemSize,
} from "../redux/slices/cartSlice";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalPrice, totalQuantity } = useSelector(
    (state) => state.cart
  );

  const handleIncrease = (item) => {
    dispatch(addToCart({ ...item, size: item.size }));
  };

  const handleDecrease = (item) => {
    dispatch(removeFromCart({ id: item.id, size: item.size }));
  };

  const handleDelete = (item) => {
    dispatch(deleteItem({ id: item.id, size: item.size }));
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (items.some((i) => !i.size)) {
      alert("⚠ Please select size for all shoes before checkout!");
      return;
    }

    localStorage.setItem("cartWithSize", JSON.stringify(items));
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-6 md:px-16 pb-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Your Cart</h1>

      {items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-2/3 bg-white shadow-md rounded-2xl p-6">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.size || "noSize"}`}
                className="flex flex-col md:flex-row justify-between items-center border-b py-6"
              >
                {/* LEFT SIDE: Image + Details */}
                <div className="flex items-start gap-6">
                  {/* ⭐ Bigger Shoe Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full max-w-[350px] max-h-[350px] object-contain rounded-xl"
                    onError={(e) => (e.target.src = "/fallback.png")}
                  />

                  <div>
                    <h3 className="font-semibold text-gray-800 text-lg">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600">{item.category}</p>

                    {/* SIZE SELECTOR */}
                    <div className="mt-3 flex items-center gap-2">
                      <label className="text-sm text-gray-700 font-medium">
                        Size:
                      </label>

                      <select
                        value={item.size || ""}
                        onChange={(e) =>
                          dispatch(
                            updateItemSize({
                              id: item.id,
                              oldSize: item.size,
                              newSize: Number(e.target.value),
                            })
                          )
                        }
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-black"
                      >
                        <option value="">Select</option>
                        {[6, 7, 8, 9, 10, 11, 12].map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* QUANTITY CONTROLS */}
                    <div className="flex items-center gap-4 mt-4">
                      <button
                        onClick={() => handleDecrease(item)}
                        className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-200"
                      >
                        −
                      </button>

                      <span className="font-semibold text-lg">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => handleIncrease(item)}
                        className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-200"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* RIGHT SIDE: Price + Remove */}
                <div className="flex flex-col items-end mt-4 md:mt-0">
                  <p className="font-semibold text-gray-900 text-lg">
                    ₹{item.price}
                  </p>

                  <button
                    onClick={() => handleDelete(item)}
                    className="text-sm text-red-500 mt-2 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ORDER SUMMARY */}
          <div className="lg:w-1/3 bg-white shadow-md rounded-2xl p-6 h-max">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="flex justify-between mb-2 text-gray-700">
              <span>Subtotal ({totalQuantity} items)</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between mb-2 text-gray-700">
              <span>Delivery</span>
              <span className="text-green-600 font-semibold">FREE</span>
            </div>

            <hr className="my-3" />

            <div className="flex justify-between text-lg font-bold text-gray-900 mb-4">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition-all"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => dispatch(clearCart())}
              className="w-full mt-3 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
