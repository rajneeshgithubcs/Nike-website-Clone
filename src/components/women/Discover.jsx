import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Discover = () => {
  const scrollRef = useRef(null);
  const [womenShoes, setWomenShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---------------- FETCH WOMEN SHOES FROM BACKEND ----------------
  useEffect(() => {
    const fetchWomenShoes = async () => {
      try {
        const res = await fetch(
          "http://localhost:8080/api/shoes/category/womens-shoes"
        );
        const data = await res.json();
        setWomenShoes(data);
      } catch (err) {
        console.error("Error fetching women shoes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWomenShoes();
  }, []);

  // Scroll logic
  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white py-14">
      {/* Heading */}
      <div className="flex justify-between items-center px-6 mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
          Discover Icons
        </h1>

        <div className="hidden md:flex gap-3">
          <button
            onClick={() => scroll("left")}
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Loading Text */}
      {loading && (
        <p className="text-center text-gray-600">Loading women shoes...</p>
      )}

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide px-6 scroll-smooth"
      >
        {womenShoes.map((shoe) => (
          <div
            key={shoe.id}
            className="min-w-[250px] bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer group"
          >
            <div className="relative">
              <img
                src={shoe.image}
                alt={shoe.name}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="text-center py-3 bg-white">
              <h3 className="text-lg font-semibold">{shoe.name}</h3>
              <p className="text-gray-600 text-sm">₹{shoe.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Discover;
