import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag, Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { useNavigate } from "react-router-dom";

const Discover = () => {
  const scrollRef = useRef(null);
  const [womenShoes, setWomenShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlist = useSelector((state) => state.wishlist.items);
  const userInfo = useSelector((state) => state.user.userInfo);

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

  // Add to Cart
  const handleAddToCart = (shoe) => {
    if (!userInfo) return navigate("/login");

    dispatch(addToCart(shoe));
  };

  // Wishlist Toggle
  const handleWishlist = (shoe) => {
    if (!userInfo) return navigate("/login");

    dispatch(toggleWishlist(shoe));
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
        {womenShoes.map((shoe) => {
          const isWishlisted = wishlist.some((item) => item.id === shoe.id);

          return (
            <div
              key={shoe.id}
              className="min-w-[250px] bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer group hover:shadow-lg transition"
            >
              {/* Image Wrapper */}
              <div className="relative">
                <img
                  src={shoe.image}
                  alt={shoe.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay Buttons */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all duration-300 flex justify-center items-center gap-3">
                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(shoe)}
                    className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-gray-200 transition-all"
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => handleWishlist(shoe)}
                    className={`p-2 rounded-full transition-all ${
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
              <div className="text-center py-3 bg-white">
                <h3 className="text-lg font-semibold">{shoe.name}</h3>
                <p className="text-gray-600 text-sm">₹{shoe.price}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Discover;
