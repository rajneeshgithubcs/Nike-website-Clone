import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CardComponent = () => {
  const scrollRef = useRef(null);

  const products = [
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/5daa00d9-afae-4125-a95c-fc71923b81c3/air-force-1-07-shoes-WrLlWX.png",
      name: "Nike Air Max Phenomena",
      category: "Women's Shoes",
      price: "₹13,995.00",
    },
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/55a67474-4e50-46c3-8fb4-0e7146371b2d/pegasus-road-running-shoes-xzQQKz.png",
      name: "Nike Vomero Plus",
      category: "Men's Road Running Shoes",
      price: "₹15,295.00",
    },
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/ab581537-fbd1-41c8-bded-200fa4f49db0/vomero-plus-road-running-shoes-sBieAqOJ.png",
      name: "Nike Pegasus Premium",
      category: "Men's Road Running Shoes",
      price: "₹19,295.00",
    },
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/7700a685-0adc-4cc6-b444-90657971543a/air-max-phenomena-shoes-FBJkueNB.png",
      name: "Nike Air Max 90",
      category: "Men's Shoes",
      price: "₹12,495.00",
    },
    {
      image:
        "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_2.0/h_458,c_limit/f918fe3c-ecae-402f-a82f-de76e057b6f5/kobe-air-force-1-low-shoes-V65sADHm.png",
      name: "Nike Pegasus 41",
      category: "Men's Road Running Shoes",
      price: "₹10,995.00",
    },
  ];

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white py-14 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-8 md:px-12 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Colour of the Season: Triple Black Collection
        </h2>

        <div className="flex items-center gap-4">
          <button className="text-sm font-semibold hover:underline">
            Shop
          </button>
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

      {/* Horizontal Scrollable Cards */}
      <div
        ref={scrollRef}
        className="flex gap-8 px-8 md:px-12 overflow-x-auto scroll-smooth hide-scrollbar"
      >
        {products.map((product, index) => (
          <div key={index} className="min-w-[320px] flex-shrink-0">
            {/* Image */}
            <div className="bg-[#f5f5f5] flex items-center justify-center w-full h-[360px] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="object-contain h-[300px] w-full transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Text */}
            <div className="mt-4 text-left">
              <h3 className="text-[15px] font-semibold text-gray-900 leading-tight">
                {product.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{product.category}</p>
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
