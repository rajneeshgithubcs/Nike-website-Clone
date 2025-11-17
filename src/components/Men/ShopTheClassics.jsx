import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ShopTheClassics = () => {
  const scrollRef = useRef(null);
  const [menShoes, setMenShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount =
        direction === "left"
          ? container.scrollLeft - 400
          : container.scrollLeft + 400;

      container.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // ------------------ Fetch mens-shoes from backend ------------------
  useEffect(() => {
    const fetchMenShoes = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/shoes/category/mens-shoes"
        );
        const data = await response.json();
        setMenShoes(data);
      } catch (error) {
        console.error("Error loading men shoes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenShoes();
  }, []);

  return (
    <section className="w-full bg-white py-14">
      {/* --- Heading --- */}
      <div className="flex justify-between items-center px-8 md:px-16 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Shop the Classics
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* --- Loading State --- */}
      {loading && <p className="text-center text-gray-600">Loading shoes...</p>}

      {/* --- Scrollable Cards --- */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 px-8 md:px-16 scroll-smooth no-scrollbar"
      >
        {menShoes.map((shoe) => (
          <div
            key={shoe.id}
            className="flex-shrink-0 w-[220px] rounded-xl bg-gray-50 cursor-pointer hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={shoe.image}
                alt={shoe.name}
                className="w-full h-[220px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="text-center mt-3 pb-4">
              <p className="font-semibold text-gray-800">{shoe.name}</p>
              <p className="text-gray-600 text-sm">₹{shoe.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopTheClassics;
