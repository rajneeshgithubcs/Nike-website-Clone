import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/slices/userSlice";

export default function Profile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get user & orders from Redux
  const userInfo = useSelector((state) => state.user.userInfo);
  const { orders } = useSelector((state) => state.orders);

  const [memberSince, setMemberSince] = useState("");

  // Redirect if not logged in + format join date
  useEffect(() => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    // Format join date
    if (userInfo.createdAt) {
      const date = new Date(userInfo.createdAt);
      setMemberSince(
        date.toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        })
      );
    }
  }, [userInfo, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-10 px-6 md:px-16">
      {/* Only show content if user is logged in */}
      {userInfo && (
        <>
          {/* HEADER */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
              <p className="text-gray-600 mt-2">
                Welcome back,{" "}
                <span className="font-semibold">{userInfo.name}</span>
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="mt-4 md:mt-0 bg-black text-white px-6 py-2 rounded-full font-semibold hover:bg-gray-800 transition-all"
            >
              Logout
            </button>
          </div>

          {/* ACCOUNT DETAILS */}
          <div className="bg-white shadow-md rounded-2xl p-6 mb-10">
            <h2 className="text-xl font-semibold mb-4">Account Details</h2>

            <div className="text-gray-700">
              <p className="mb-3">
                <span className="font-medium text-gray-900">Username:</span>{" "}
                {userInfo.name}
              </p>

              <p className="mb-3">
                <span className="font-medium text-gray-900">Email:</span>{" "}
                {userInfo.email}
              </p>

              <p className="">
                <span className="font-medium text-gray-900">Member Since:</span>{" "}
                {memberSince || "—"}
              </p>
            </div>
          </div>

          {/* RECENT ORDERS */}
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>

            {orders && orders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b bg-gray-100">
                      <th className="py-3 px-4 font-medium">Order ID</th>
                      <th className="py-3 px-4 font-medium">Product</th>
                      <th className="py-3 px-4 font-medium">Date</th>
                      <th className="py-3 px-4 font-medium">Status</th>
                      <th className="py-3 px-4 font-medium">Price</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.map((order) => (
                      <tr
                        key={order.id}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="py-3 px-4">{order.id}</td>
                        <td className="py-3 px-4">{order.productName}</td>
                        <td className="py-3 px-4">
                          {new Date(order.orderDate).toLocaleDateString()}
                        </td>

                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              order.status === "Delivered"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {order.status}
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
            ) : (
              <p className="text-gray-600">
                You have no recent orders yet. Start shopping!
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
