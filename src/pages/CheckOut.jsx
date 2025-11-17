import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/slices/cartSlice";
import { placeOrder } from "../redux/slices/orderSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [address, setAddress] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userInfo = useSelector((state) => state.user.userInfo);
  const token = useSelector((state) => state.user.token);

  // 🛍 Get cart items including size
  const cartWithSize = JSON.parse(localStorage.getItem("cartWithSize")) || [];

  // 💰 Calculate total price
  const totalPrice = cartWithSize.reduce((sum, item) => {
    const price =
      typeof item.price === "string"
        ? Number(item.price.replace(/[₹,]/g, ""))
        : item.price;
    return sum + price * item.quantity;
  }, 0);

  // 🚫 Redirect if no items OR not logged in
  useEffect(() => {
    if (!userInfo) navigate("/login");
    if (cartWithSize.length === 0) navigate("/cart");
  }, [userInfo, cartWithSize, navigate]);

  // 🧾 Confirm Order
  const handleConfirmOrder = () => {
    if (!address.trim()) {
      alert("Please enter your shipping address!");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    // Payment validations
    if (paymentMethod === "upi" && !upiId.trim()) {
      alert("Enter a valid UPI ID!");
      return;
    }

    if (paymentMethod === "card") {
      if (!cardNumber || !cardExpiry || !cardCvv) {
        alert("Please fill all card details!");
        return;
      }
    }

    // Show processing animation
    setIsProcessing(true);

    setTimeout(() => {
      // ⭐ SEND ORDER WITH TOKEN
      dispatch(
        placeOrder({
          items: cartWithSize,
          token: token,
        })
      );

      dispatch(clearCart());
      localStorage.removeItem("cartWithSize");

      setIsProcessing(false);
      navigate("/orders");
    }, 1500);
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 px-6 md:px-16 flex justify-center">
      <div className="w-full max-w-2xl bg-white shadow-md rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-900">Checkout</h1>

        {/* Address */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-2">Shipping Address</h2>
          <textarea
            rows="3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your address with pincode"
            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Payment */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

          <div className="space-y-3">
            {/* COD */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="accent-black"
              />
              <span>Cash on Delivery</span>
            </label>

            {/* UPI */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === "upi"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="accent-black"
              />
              <span>UPI (Google Pay / PhonePe)</span>
            </label>

            {paymentMethod === "upi" && (
              <input
                type="text"
                placeholder="yourname@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full border rounded-lg p-2 text-sm"
              />
            )}

            {/* Card */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="accent-black"
              />
              <span>Credit / Debit Card</span>
            </label>

            {paymentMethod === "card" && (
              <div className="space-y-3 mt-2">
                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full border rounded-lg p-2 text-sm"
                />

                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-1/2 border rounded-lg p-2 text-sm"
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-1/2 border rounded-lg p-2 text-sm"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="border-t pt-4">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

          {cartWithSize.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b py-3"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-600">{item.category}</p>
                <p className="text-sm text-gray-600">Size: {item.size}</p>
                <p className="text-sm text-gray-600">
                  Quantity: {item.quantity}
                </p>
              </div>
              <p className="font-semibold">₹{item.price}</p>
            </div>
          ))}

          <div className="flex justify-between items-center mt-4 font-semibold text-lg">
            <span>Total:</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>

        {/* Confirm */}
        <button
          onClick={handleConfirmOrder}
          disabled={isProcessing}
          className={`mt-6 w-full ${
            isProcessing ? "bg-gray-400" : "bg-black hover:bg-gray-900"
          } text-white py-3 rounded-lg font-semibold`}
        >
          {isProcessing ? "Processing..." : "Confirm Order"}
        </button>
      </div>
    </div>
  );
}
