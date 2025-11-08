import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const LatestShoes = () => {
  const products = [
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/7d2b16fe-f5ca-4a89-a2ba-51ec14801e3c/air-jordan-1-low-se-older-shoes-CJDbA1E2.png",
      name: "Air Jordan 1 Low SE",
      type: "Big Kids' Shoes",
      price: "₹ 8,695.00",
    },
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/67b292d2-6e27-4927-b75b-8b343257f0ec/air-jordan-1-mid-se-older-shoes-dnU24o4Q.png",
      name: "Air Jordan 1 Mid SE",
      type: "Big Kids' Shoes",
      price: "₹ 8,895.00",
    },
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/964aa0e2-5f27-4ab4-93f6-9ee25b06bf26/air-jordan-4-retro-blue-chill-big-shoes-0jUOVVPp.png",
      name: "Air Jordan 4 Retro 'Blue Chill'",
      type: "Older Kids' Shoes",
      price: "₹ 11,295.00",
    },
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/821aa251-7d9a-4839-b885-73a629c323b6/field-general-older-shoes-qZB37n.png",
      name: "Nike Air Max 270",
      type: "Big Kids' Shoes",
      price: "₹ 10,995.00",
    },
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/996011c7-f313-4af8-8848-61df7c1f8c82/air-max-90-ltr-older-shoes-9xnt2B.png",
      name: "Nike Dunk Low",
      type: "Big Kids' Shoes",
      price: "₹ 8,995.00",
    },
  ];

  const scrollRef = React.useRef(null);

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

  return (
    <section className="w-full bg-white py-12 px-4 md:px-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold">
          The Latest & Greatest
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

      {/* Product Slider */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-4 no-scrollbar"
      >
        {products.map((item, index) => (
          <div
            key={index}
            className="min-w-[280px] flex-shrink-0 bg-[#f9f9f9] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-[280px] object-contain bg-white"
            />
            <div className="p-4">
              <h3 className="text-sm font-semibold">{item.name}</h3>
              <p className="text-gray-500 text-sm">{item.type}</p>
              <p className="text-sm font-medium mt-2">MRP: {item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestShoes;
