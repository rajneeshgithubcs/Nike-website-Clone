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

  // ⭐ Fetch MEN SHOES from backend API
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch(
          "http://localhost:8080/api/shoes/category/mens-shoes"
        );
        const data = await res.json();

        console.log("Men Shoes API Data:", data);

        // Ensure formatting for UI
        const formatted = data.map((shoe) => ({
          id: shoe.id || shoe._id,
          name: shoe.name,
          price: shoe.price,
          mrp: shoe.mrp,
          category: shoe.category || "Men Shoes",
          image: shoe.image,
        }));

        setProducts(formatted);
      } catch (err) {
        console.error("Failed to load MEN shoes:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // ⭐ Scroll functionality
  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const value =
        direction === "left"
          ? container.scrollLeft - 400
          : container.scrollLeft + 400;

      container.scrollTo({ left: value, behavior: "smooth" });
    }
  };

  // ⭐ Add to cart
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  // ⭐ Wishlist toggle
  const handleWishlist = (product) => {
    dispatch(toggleWishlist(product));
  };

  if (loading) {
    return (
      <div className="py-16 text-center text-gray-700">
        Loading New Arrivals...
      </div>
    );
  }

  return (
    <section className="w-full bg-white py-14">
      {/* HEADER */}
      <div className="flex justify-between items-center px-8 md:px-16 mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          New Arrivals
        </h2>

        <div className="flex items-center gap-3">
          <button className="text-sm font-semibold text-gray-800 hover:text-black cursor-pointer">
            Shop
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* PRODUCT SLIDER */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-8 px-8 md:px-16 no-scrollbar"
      >
        {products.length === 0 && (
          <p className="text-center text-gray-600 w-full">
            No New Arrival products found.
          </p>
        )}

        {products.map((product) => {
          const isWishlisted = wishlist.some((w) => w.id === product.id);

          return (
            <div
              key={product.id}
              className="w-[300px] bg-white flex-shrink-0 group"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[300px] object-cover group-hover:scale-105 transition duration-700"
                  onError={(e) => (e.target.src = "/fallback.png")}
                />

                {/* HOVER OVERLAY */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 flex justify-center items-center gap-4 transition-all">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-200 flex gap-2 items-center"
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>

                  <button
                    onClick={() => handleWishlist(product)}
                    className={`p-2 rounded-full ${
                      isWishlisted
                        ? "bg-red-500 text-white"
                        : "bg-white text-black hover:bg-gray-200"
                    }`}
                  >
                    <Heart
                      size={18}
                      fill={isWishlisted ? "white" : "transparent"}
                    />
                  </button>
                </div>
              </div>

              {/* PRODUCT INFO */}
              <div className="mt-4">
                <p className="font-semibold text-gray-900">{product.name}</p>

                <p className="text-sm text-gray-600">{product.category}</p>

                <div className="flex gap-2 mt-1 items-center">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{product.price}
                  </span>

                  {product.mrp && (
                    <>
                      <span className="line-through text-gray-500 text-sm">
                        ₹{product.mrp}
                      </span>

                      <span className="text-green-600 text-sm font-semibold">
                        {Math.round(
                          ((product.mrp - product.price) / product.mrp) * 100
                        )}
                        % OFF
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default NewArrivals;
