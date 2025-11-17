import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag, Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { useNavigate } from "react-router-dom";

const ShopTheClassics = () => {
  const scrollRef = useRef(null);
  const [menShoes, setMenShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlist = useSelector((state) => state.wishlist.items);
  const userInfo = useSelector((state) => state.user.userInfo);

  // Scroll buttons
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

  // Fetch mens-shoes from backend
  useEffect(() => {
    const fetchMenShoes = async () => {
      try {
        const res = await fetch(
          "http://localhost:8080/api/shoes/category/mens-shoes"
        );
        const data = await res.json();
        setMenShoes(data);
      } catch (error) {
        console.error("Error loading men shoes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenShoes();
  }, []);

  // Add to Cart
  const handleAddToCart = (shoe) => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    dispatch(addToCart(shoe));
  };

  // Wishlist
  const handleWishlist = (shoe) => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    dispatch(toggleWishlist(shoe));
  };

  return (
    <section className="w-full bg-white py-14">
      {/* Heading */}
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

      {/* Loading */}
      {loading && <p className="text-center text-gray-600">Loading shoes...</p>}

      {/* Product List */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 px-8 md:px-16 scroll-smooth no-scrollbar"
      >
        {menShoes.map((shoe) => {
          const isWishlisted = wishlist.some((item) => item.id === shoe.id);

          return (
            <div
              key={shoe.id}
              className="flex-shrink-0 w-[240px] rounded-xl bg-gray-50 cursor-pointer hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={shoe.image}
                  alt={shoe.name}
                  className="w-full h-[230px] object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(shoe)}
                    className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-gray-200 transition-all"
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>

                  {/* Wishlist */}
                  <button
                    onClick={() => handleWishlist(shoe)}
                    className={`p-2 rounded-full ${
                      isWishlisted
                        ? "bg-red-500 text-white"
                        : "bg-white text-black hover:bg-gray-200"
                    } transition-all`}
                  >
                    <Heart size={18} fill={isWishlisted ? "white" : "none"} />
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="text-center mt-3 pb-4">
                <p className="font-semibold text-gray-800">{shoe.name}</p>
                <p className="text-gray-600 text-sm">₹{shoe.price}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ShopTheClassics;
