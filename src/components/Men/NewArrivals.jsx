import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // npm install lucide-react

const NewArrivals = () => {
  const scrollRef = useRef(null);

  const products = [
    {
      name: "Nike Shox Ride 2",
      category: "Men's Shoes",
      price: "₹ 15,995.00",
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/c90f7949-b685-485e-8602-23f1d079cd3a/air-force-1-07-wb-shoes-j46FxX.png",
    },
    {
      name: "Nike Ava Rover",
      category: "Shoes with Reflective Design Accents",
      price: "₹ 11,895.00",
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/d0259587-f9a1-4e4a-88f7-29e054f42db1/air-max-plus-shoes-04K813.png",
    },
    {
      name: "Nike Air Max TL 2.5",
      category: "Men's Shoes",
      price: "₹ 16,995.00",
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/f918fe3c-ecae-402f-a82f-de76e057b6f5/kobe-air-force-1-low-shoes-V65sADHm.png",
    },
    {
      name: "Nike Zoom Fly 5",
      category: "Men's Running Shoes",
      price: "₹ 14,495.00",
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/8e3bf53a-6613-4d1c-b838-b85623674d1b/ava-rover-shoes-with-reflective-design-accents-2QcfTFBi.png",
    },
  ];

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

  return (
    <section className="w-full bg-white py-14">
      {/* --- Section Heading --- */}
      <div className="flex justify-between items-center px-8 md:px-16 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          New Arrivals
        </h2>

        {/* Right side buttons (Shop + Arrows) */}
        <div className="flex items-center gap-3">
          <button className="text-sm font-semibold text-gray-800 hover:text-black">
            Shop
          </button>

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
      </div>

      {/* --- Scrollable Row --- */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-8 px-8 md:px-16 scroll-smooth no-scrollbar"
      >
        {products.map((product, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[320px] bg-white cursor-pointer"
          >
            {/* Product Image */}
            <div className="overflow-hidden rounded-xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[320px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Product Info */}
            <div className="mt-4">
              <h3 className="font-semibold text-gray-900 text-base">
                {product.name}
              </h3>
              <p className="text-sm text-gray-600">{product.category}</p>
              <p className="text-sm font-semibold text-gray-900 mt-1">
                MRP : {product.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
