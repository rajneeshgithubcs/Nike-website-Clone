import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { Heart, ShoppingBag, X } from "lucide-react";

const Featured = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);

  const featuredItems = [
    {
      id: 1,
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1030,c_limit/c4044c1d-b112-4612-870f-b8a8b35d0f2e/nike-just-do-it.png",
      title: "Nike Running",
      subtitle: "Ready for Race Day",
      price: "₹10,995.00",
      category: "Men's Running Shoes",
    },
    {
      id: 2,
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1030,c_limit/c48c119d-a175-4532-90b7-13a279776074/nike-just-do-it.png",
      title: "Nike Stellar Ride",
      subtitle: "Ready for the Long Run",
      price: "₹12,495.00",
      category: "Women's Running Shoes",
    },
    {
      id: 3,
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1022,c_limit/d59515f5-d86b-4e31-a874-dfbe38b1fd84/nike-just-do-it.png",
      title: "Nike Air Zoom",
      subtitle: "Built for Everyday Comfort",
      price: "₹9,995.00",
      category: "Unisex Lifestyle Shoes",
    },
    {
      id: 4,
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1022,c_limit/c7f7a515-00d1-411c-bb4e-11c548e86590/nike-just-do-it.png",
      title: "Nike Basketball",
      subtitle: "Dominate the Court",
      price: "₹11,495.00",
      category: "Men's Basketball Shoes",
    },
  ];

  const [showSizeSelector, setShowSizeSelector] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  const availableSizes = [6, 7, 8, 9, 10, 11, 12];

  const handleAddToCart = (item) => {
    if (!selectedSize) {
      alert("Please select a size before adding to cart!");
      return;
    }
    const productWithSize = { ...item, size: selectedSize };
    dispatch(addToCart(productWithSize));
    setShowSizeSelector(false);
    setSelectedSize(null);
    alert(`✅ ${item.title} (Size ${selectedSize}) added to cart!`);
  };

  const handleToggleWishlist = (item) => {
    dispatch(toggleWishlist(item));
  };

  const openSizeSelector = (product) => {
    setSelectedProduct(product);
    setShowSizeSelector(true);
  };

  return (
    <section className="w-full bg-white py-16 relative">
      {/* Section Header */}
      <div className="flex items-center justify-between px-8 md:px-12 mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Featured
        </h1>
      </div>

      {/* Product Rows */}
      <div className="w-full">
        {[0, 2].map((startIndex) => (
          <div
            key={startIndex}
            className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full"
          >
            {featuredItems
              .slice(startIndex, startIndex + 2)
              .map((item, index) => {
                const isWishlisted = wishlist.some(
                  (wish) => wish.name === item.title
                );

                return (
                  <div key={index} className="relative group overflow-hidden">
                    {/* Product Image */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[85vh] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                    {/* Product Info */}
                    <div className="absolute bottom-10 left-10 text-white z-10">
                      <h2 className="text-lg font-medium">{item.title}</h2>
                      <p className="text-2xl font-bold mb-3">{item.subtitle}</p>

                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => openSizeSelector(item)}
                          className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-all"
                        >
                          Select Size
                        </button>

                        <button
                          onClick={() => handleToggleWishlist(item)}
                          className={`${
                            isWishlisted
                              ? "bg-red-500 text-white"
                              : "bg-white/80 text-black"
                          } hover:bg-white p-2 rounded-full transition-all`}
                        >
                          <Heart
                            size={18}
                            fill={isWishlisted ? "white" : "none"}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        ))}
      </div>

      {/* Size Selector Modal */}
      {showSizeSelector && selectedProduct && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-white rounded-2xl p-8 w-[90%] max-w-md relative shadow-lg">
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-black"
              onClick={() => setShowSizeSelector(false)}
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-semibold mb-4">
              Select Size for {selectedProduct.title}
            </h2>

            <div className="flex flex-wrap gap-3 mb-6">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`border px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedSize === size
                      ? "bg-black text-white border-black"
                      : "border-gray-300 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleAddToCart(selectedProduct)}
              className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-900 transition-all"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Featured;
