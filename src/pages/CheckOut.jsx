import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/slices/cartSlice";
import { placeOrder } from "../redux/slices/orderSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Checkout() {
  const [address, setAddress] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userInfo = useSelector((state) => state.user.userInfo);
  const token = useSelector((state) => state.user.token);

  const cartWithSize = JSON.parse(localStorage.getItem("cartWithSize")) || [];

  const totalPrice = cartWithSize.reduce((sum, item) => {
    const price =
      typeof item.price === "string"
        ? Number(item.price.replace(/[₹,]/g, ""))
        : item.price;
    return sum + price * item.quantity;
  }, 0);

  useEffect(() => {
    if (!userInfo) navigate("/login");
    if (cartWithSize.length === 0) navigate("/cart");
  }, [userInfo, cartWithSize, navigate]);

  // ================================================
  // ⭐ CREATE ORDER & REDIRECT
  // ================================================
  const createFinalOrderAndRedirect = async (transactionId) => {
    console.log("➡️ Creating order with transactionId:", transactionId);

    const newOrder = await dispatch(
      placeOrder({
        items: cartWithSize,
        address,
        paymentMethod,
        totalPrice,
        token,
        transactionId: transactionId || null,
      })
    ).unwrap();

    console.log("✔ Order returned from backend:", newOrder);

    // Wait a little so Redux updates before navigating
    await new Promise((res) => setTimeout(res, 200));

    dispatch(clearCart());
    localStorage.removeItem("cartWithSize");

    navigate("/payment-success", {
      state: {
        order: newOrder,
        transactionId: transactionId || null,
      },
    });
  };

  // ================================================
  // ⭐ MAIN CONFIRM ORDER
  // ================================================
  const handleConfirmOrder = async () => {
    if (!address.trim()) return alert("Please enter your address!");
    if (!paymentMethod) return alert("Select a payment method!");

    // ---------------- COD ----------------
    if (paymentMethod === "cod") {
      setIsProcessing(true);
      await createFinalOrderAndRedirect(null);
      setIsProcessing(false);
      return;
    }

    // ---------------- Input validation ----------------
    if (paymentMethod === "upi" && !upiId.trim()) {
      return alert("Enter a valid UPI ID!");
    }

    if (paymentMethod === "card") {
      if (!cardNumber || !cardExpiry || !cardCvv) {
        return alert("Fill all card details!");
      }
    }

    // ---------------- ONLINE PAYMENTS ----------------
    setIsProcessing(true);

    try {
      const tempOrderId = "ORD-" + Date.now();

      setPaymentStatus("Initiating payment...");
      await axios.post(
        `http://localhost:8080/payment/initiate?orderId=${tempOrderId}&amount=${totalPrice}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPaymentStatus("Verifying payment...");
      const verify = await axios.post(
        `http://localhost:8080/payment/verify/${tempOrderId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (verify.data.paymentStatus === "SUCCESS") {
        setPaymentStatus("Payment Success 🎉");
        await createFinalOrderAndRedirect(verify.data.transactionId);
        setIsProcessing(false);
        return;
      }

      alert("Payment failed ❌");
      setIsProcessing(false);
    } catch (err) {
      console.log(err);
      alert("Payment error!");
      setIsProcessing(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 px-6 md:px-16 flex justify-center">
      <div className="w-full max-w-2xl bg-white shadow-md rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-900">Checkout</h1>

        {paymentStatus && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg font-semibold">
            {paymentStatus}
          </div>
        )}

        {/* Address */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-2">Shipping Address</h2>
          <textarea
            rows="3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your address with pincode"
            className="w-full border rounded-lg p-3 text-sm"
          />
        </div>

        {/* Payment Method */}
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
              />
              <span>UPI</span>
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

            {/* CARD */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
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

        {/* Confirm Button */}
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
