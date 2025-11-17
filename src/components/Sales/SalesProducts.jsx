import React, { useEffect, useState } from "react";
import SalesCard from "./SalesCard";

export default function SaleProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0); // ⭐ Scroll to top when opening Sale page

    fetch("http://localhost:8080/api/shoes/sale")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch sale products");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setError("Invalid data format from backend");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading sale products", err);
        setError("Unable to load sale products");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center text-lg font-medium">
        Loading sale products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-center text-red-500 text-lg font-medium">
        {error}
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Sale</h1>

      {products.length === 0 ? (
        <p className="text-gray-600">No sale products available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((item) => (
            <SalesCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
