import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const LatestShoes = () => {
  const scrollRef = useRef(null);

  const [kidsShoes, setKidsShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---------------- FETCH KIDS SHOES FROM BACKEND ----------------
  useEffect(() => {
    const fetchKidsShoes = async () => {
      try {
        const res = await fetch(
          "http://localhost:8080/api/shoes/category/kids-shoes"
        );
        const data = await res.json();
        setKidsShoes(data);
      } catch (err) {
        console.error("Error fetching kids shoes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchKidsShoes();
  }, []);

  // Scroll logic
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white py-12 px-4 md:px-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold">
          The Latest & Greatest (Kids)
        </h2>
        <div className="flex items-center gap-4">
          <p className="font-medium cursor-pointer hover:underline">Shop</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-600">Loading kids shoes...</p>
      )}

      {/* Product Slider */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-4 no-scrollbar"
      >
        {kidsShoes.map((item) => (
          <div
            key={item.id}
            className="min-w-[280px] flex-shrink-0 bg-[#f9f9f9] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-[280px] object-contain bg-white"
            />
            <div className="p-4">
              <h3 className="text-sm font-semibold">{item.name}</h3>
              <p className="text-gray-500 text-sm">Kids' Shoes</p>
              <p className="text-sm font-medium mt-2">MRP: ₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestShoes;
