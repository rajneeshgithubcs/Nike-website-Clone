import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchOrders } from "../redux/slices/orderSlice";

export default function Orders() {
  const dispatch = useDispatch();

  const { orders, loading } = useSelector((state) => state.orders);
  const token = useSelector((state) => state.user.token);

  // ⭐ ADD LOG HERE
  console.log("Orders from Redux:", orders);
  console.log("Token from Redux:", token);

  // Fetch orders when page loads
  useEffect(() => {
    console.log("Token inside useEffect:", token);

    if (token) {
      console.log("Dispatching fetchOrders...");
      dispatch(fetchOrders(token));
    } else {
      console.log("Token missing → Not fetching orders");
    }
  }, [dispatch, token]);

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
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id || order._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="py-3 px-4 font-medium">
                    {order.id || order._id}
                  </td>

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

                  <td className="py-3 px-4">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : "—"}
                  </td>

                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-yellow-100 rounded-full">
                      {order.status || "Pending"}
                    </span>
                  </td>

                  <td className="py-3 px-4 font-semibold">
                    ₹{order.totalAmount}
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
