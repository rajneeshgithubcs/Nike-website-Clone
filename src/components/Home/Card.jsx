import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";

const CardComponent = () => {
  const scrollRef = useRef(null);
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShoes = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/shoes");
        const data = await res.json();

        const shuffled = [...data].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 20);

        const mapped = selected.map((p) => ({
          id: p.id,
          image: p.image,
          name: p.name,
          category: p.category.replace("-", " "),
          price: `₹${p.price}`,
        }));

        setProducts(mapped);
      } catch (err) {
        console.error("Error fetching all shoes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchShoes();
  }, []);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
  };
  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96 text-gray-500">
        Loading shoes...
      </div>
    );
  }

  return (
    <section className="w-full bg-white py-14 overflow-hidden">
      <div className="flex items-center justify-between px-8 md:px-12 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Trending Shoes
        </h2>

        <div className="flex items-center gap-4">
          <div className="flex items-center bg-white rounded-full shadow-sm border border-gray-200">
            <button
              onClick={scrollLeft}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollRight}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Product Cards */}
      <div
        ref={scrollRef}
        className="flex gap-8 px-8 md:px-12 overflow-x-auto scroll-smooth hide-scrollbar"
      >
        {products.map((product) => (
          <div key={product.id} className="min-w-[260px] flex-shrink-0">
            <div className="bg-[#f5f5f5] flex items-center justify-center w-full h-[250px] rounded-xl overflow-hidden relative group">
              {/* REAL FIX → visible images */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                loading="lazy"
              />

              <button
                onClick={() => handleAddToCart(product)}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black text-white px-4 py-2 rounded-full text-xs"
              >
                Add to Cart
              </button>
            </div>

            <div className="mt-3 text-left">
              <h3 className="text-[15px] font-semibold text-gray-900 leading-tight">
                {product.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1 capitalize">
                {product.category}
              </p>
              <p className="text-sm text-gray-900 font-medium mt-2">
                MRP: <span className="font-normal">{product.price}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CardComponent;
