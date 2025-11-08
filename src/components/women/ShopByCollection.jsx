import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ShopByCollection = () => {
  const scrollRef = useRef(null);

  const collections = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/be5f9a3a-2d33-45ef-9376-700de51e47fe/women-s-shoes-clothing-accessories.png",
      title: "Strength Training Styles",
      subtitle: "Nike Pro",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/39f6c593-f5a8-4cb9-a6c3-c5233096cea2/women-s-shoes-clothing-accessories.png",
      title: "Softness That Lasts",
      subtitle: "Nike Zenvy",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/852ecc4f-27e2-4abd-b3ab-2e8d78e7eacd/women-s-shoes-clothing-accessories.jpg",
      title: "Versatile Essentials",
      subtitle: "Nike Chill",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/20de792e-5cf2-4509-bf29-316460671d32/women-s-shoes-clothing-accessories.jpg",
      title: "Tailored Comfort",
      subtitle: "Nike One",
    },
  ];

  // Scroll Buttons
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white py-16 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 md:px-12 mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Shop by Collection
        </h2>

        {/* Arrows */}
        <div className="hidden md:flex items-center bg-white rounded-full shadow-sm border border-gray-200">
          <button
            onClick={scrollLeft}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollRight}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Scrollable Image Cards */}
      <div
        ref={scrollRef}
        className="flex gap-6 px-6 md:px-12 overflow-x-auto scroll-smooth hide-scrollbar"
      >
        {collections.map((item, index) => (
          <div
            key={index}
            className="min-w-[320px] md:min-w-[420px] flex-shrink-0 cursor-pointer"
          >
            {/* Image */}
            <div className="w-full h-[70vh] overflow-hidden rounded-sm">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Text */}
            <div className="mt-4 text-left">
              <h3 className="text-[15px] font-medium text-gray-600">
                {item.title}
              </h3>
              <p className="text-[17px] font-semibold text-gray-900 mt-1">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopByCollection;
