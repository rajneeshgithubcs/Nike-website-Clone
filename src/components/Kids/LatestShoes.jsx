import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag, Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { useNavigate } from "react-router-dom";

const LatestShoes = () => {
  const scrollRef = useRef(null);

  const [kidsShoes, setKidsShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userInfo = useSelector((state) => state.user.userInfo);
  const wishlist = useSelector((state) => state.wishlist.items);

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

  // Add to cart
  const handleAddToCart = (item) => {
    if (!userInfo) return navigate("/login");
    dispatch(addToCart(item));
  };

  // Wishlist toggle
  const handleWishlist = (item) => {
    if (!userInfo) return navigate("/login");
    dispatch(toggleWishlist(item));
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
        {kidsShoes.map((item) => {
          const isWishlisted = wishlist.some((w) => w.id === item.id);

          return (
            <div
              key={item.id}
              className="min-w-[280px] flex-shrink-0 bg-[#f9f9f9] rounded-lg overflow-hidden hover:shadow-lg transition-shadow group"
            >
              {/* Image Wrapper */}
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[280px] object-contain bg-white group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-all">
                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-gray-200"
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>

                  {/* Wishlist */}
                  <button
                    onClick={() => handleWishlist(item)}
                    className={`p-2 rounded-full ${
                      isWishlisted
                        ? "bg-red-500 text-white"
                        : "bg-white text-black hover:bg-gray-200"
                    }`}
                  >
                    <Heart size={18} fill={isWishlisted ? "white" : "none"} />
                  </button>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-4 text-center">
                <h3 className="text-sm font-semibold">{item.name}</h3>
                <p className="text-gray-500 text-sm">Kids' Shoes</p>
                <p className="text-sm font-medium mt-2">MRP: ₹{item.price}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default LatestShoes;
