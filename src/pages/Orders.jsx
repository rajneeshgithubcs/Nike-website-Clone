import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchOrders } from "../redux/slices/orderSlice";

export default function Orders() {
  const dispatch = useDispatch();

  const { orders, loading } = useSelector((state) => state.orders);
  const token = useSelector((state) => state.user.token);

  // -------------------------------------------
  // 🟦 LOGS (optional)
  // -------------------------------------------
  console.log("Orders from Redux:", orders);
  console.log("Token from Redux:", token);

  // -------------------------------------------
  // 🟦 Fetch Orders on load
  // -------------------------------------------
  useEffect(() => {
    if (token) {
      dispatch(fetchOrders(token));
    }
  }, [dispatch, token]);

  // -------------------------------------------
  // 🟥 CANCEL ORDER
  // -------------------------------------------
  const handleCancel = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );
    if (!confirmed) return;

    try {
      const res = await fetch(
        `http://localhost:8080/api/orders/cancel/${orderId}`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Cancel failed");

      alert("Order has been canceled!");
      dispatch(fetchOrders(token));
    } catch (err) {
      alert("Failed to cancel order");
    }
  };

  // -------------------------------------------
  // 🗑 REMOVE ORDER (Permanent Delete)
  // -------------------------------------------
  const handleDelete = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this order?"
    );
    if (!confirmed) return;

    try {
      const res = await fetch(
        `http://localhost:8080/api/orders/delete/${orderId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Delete failed");

      alert("Order removed permanently!");
      dispatch(fetchOrders(token));
    } catch (err) {
      alert("Failed to delete order");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-6 md:px-16 pb-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">My Orders</h1>

      {loading && (
        <p className="text-gray-600 text-lg">Loading your orders...</p>
      )}

      {!loading && orders.length === 0 && (
        <p className="text-gray-600 text-lg">
          You haven’t placed any orders yet.
        </p>
      )}

      {orders.length > 0 && (
        <div className="bg-white shadow-md rounded-2xl overflow-hidden">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left py-3 px-4">Order ID</th>
                <th className="text-left py-3 px-4">Items</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Total</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id || order._id}
                  className="border-b hover:bg-gray-50"
                >
                  {/* ORDER ID */}
                  <td className="py-3 px-4 font-medium">
                    {order.id || order._id}
                  </td>

                  {/* ITEMS */}
                  <td className="py-3 px-4">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 mb-2">
                        <img
                          src={item.image || "/fallback.png"}
                          alt={item.name}
                          className="w-12 h-12 rounded object-cover"
                        />

                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-gray-600">
                            Size: {item.size} × {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </td>

                  {/* DATE */}
                  <td className="py-3 px-4">
                    {order.orderDate
                      ? new Date(order.orderDate).toLocaleDateString()
                      : "—"}
                  </td>

                  {/* STATUS */}
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        order.status === "Canceled"
                          ? "bg-red-200 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  {/* TOTAL */}
                  <td className="py-3 px-4 font-semibold">
                    ₹{order.totalAmount}
                  </td>

                  {/* ACTION BUTTONS */}
                  <td className="py-3 px-4 flex gap-4">
                    {/* Cancel Button */}
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => handleCancel(order.id)}
                    >
                      Cancel
                    </button>

                    {/* Delete Button */}
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(order.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
