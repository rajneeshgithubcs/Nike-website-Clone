import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const passedOrder = state?.order;

  const reduxOrders = useSelector((state) => state.orders.orders);
  const latestOrder = reduxOrders.length
    ? reduxOrders[reduxOrders.length - 1] // NEWEST ORDER FIXED
    : null;

  console.log("Redux Orders:", reduxOrders);
  console.log("Passed Order:", passedOrder);
  console.log("Latest Order:", latestOrder);

  if (!passedOrder && reduxOrders.length === 0) {
    return (
      <div className="h-screen flex justify-center items-center text-xl text-gray-700">
        Loading order...
      </div>
    );
  }

  const order = passedOrder || latestOrder;

  if (!order) {
    return (
      <div className="h-screen flex justify-center items-center text-xl text-gray-700">
        No order found.
      </div>
    );
  }

  const isCOD = order.paymentMethod === "cod";
  const transactionId = !isCOD
    ? order.transactionId || state?.transactionId
    : null;

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg w-full text-center">
        <h1 className="text-3xl font-bold mb-4 text-green-600">
          {isCOD ? "Order Placed Successfully 🎉" : "Payment Successful 🎉"}
        </h1>

        <p className="text-lg mb-2">
          <strong>Order ID:</strong> {order.id}
        </p>

        {!isCOD && transactionId && (
          <p className="text-lg mb-2">
            <strong>Transaction ID:</strong> {transactionId}
          </p>
        )}

        <p className="text-lg mb-2">
          <strong>Payment Method:</strong> {order.paymentMethod.toUpperCase()}
        </p>

        <p className="text-lg mb-4">
          <strong>{isCOD ? "Amount to be Paid" : "Total Paid"}:</strong> ₹
          {order.totalPrice}
        </p>

        <button
          onClick={() => navigate("/orders")}
          className="mt-6 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition"
        >
          Go to My Orders
        </button>
      </div>
    </div>
  );
}
