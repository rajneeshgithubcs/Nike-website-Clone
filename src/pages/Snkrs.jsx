import React, { useEffect, useState } from "react";
import SalesCard from "../components/Sales/SalesCard";

export default function Snkrs() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    fetch("http://localhost:8080/api/shoes/category/sneakers")
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center text-lg font-medium">
        Loading sneakers...
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">SNKRS Collection</h1>

      {products.length === 0 ? (
        <p className="text-gray-600">No sneakers available right now.</p>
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
