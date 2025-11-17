import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";

const NewArrivals = () => {
  const scrollRef = useRef(null);
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🧠 Fetch sneaker/product data from DummyJSON
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "https://dummyjson.com/products/category/mens-shoes"
        );
        const data = await res.json();

        // 🧩 Format API data for UI
        const formatted = data.products.map((p) => ({
          id: p.id,
          name: p.title,
          category: p.category,
          price: `₹${(p.price * 100).toLocaleString("en-IN")}`,
          image: p.thumbnail,
        }));

        setProducts(formatted);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // 🌀 Scroll left/right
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

  // 🛒 Cart & Wishlist Handlers
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleToggleWishlist = (product) => {
    dispatch(toggleWishlist(product));
  };

  // 🧭 Loading state
  if (loading) {
    return (
      <section className="w-full py-14 flex justify-center items-center text-gray-500">
        Loading new arrivals...
      </section>
    );
  }

  return (
    <section className="w-full bg-white py-14">
      {/* --- Section Heading --- */}
      <div className="flex justify-between items-center px-8 md:px-16 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          New Arrivals
        </h2>

        {/* Right side buttons (Shop + Arrows) */}
        <div className="flex items-center gap-3">
          <button className="text-sm font-semibold text-gray-800 hover:text-black cursor-pointer">
            Shop
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* --- Scrollable Product Row --- */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-8 px-8 md:px-16 scroll-smooth no-scrollbar"
      >
        {products.map((product) => {
          const isWishlisted = wishlist.some(
            (item) => item.name === product.name
          );

          return (
            <div
              key={product.id}
              className="flex-shrink-0 w-[320px] bg-white cursor-pointer group"
            >
              {/* Product Image */}
              <div className="overflow-hidden rounded-xl relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[320px] object-cover hover:scale-105 transition-transform duration-700"
                />

                {/* Hover Overlay with Buttons */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-all flex items-center gap-2"
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>

                  {/* ❤️ Wishlist Toggle */}
                  <button
                    onClick={() => handleToggleWishlist(product)}
                    className={`p-2 rounded-full transition-all ${
                      isWishlisted
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-white text-black hover:bg-gray-200"
                    }`}
                  >
                    <Heart size={18} fill={isWishlisted ? "white" : "none"} />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-4">
                <h3 className="font-semibold text-gray-900 text-base">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 capitalize">
                  {product.category}
                </p>
                <p className="text-sm font-semibold text-gray-900 mt-1">
                  MRP: {product.price}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default NewArrivals;
