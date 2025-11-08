import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // npm install lucide-react

const ShopTheClassics = () => {
  const scrollRef = useRef(null);

  const classics = [
    {
      name: "Vaporfly",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/be282f72-f916-4dcb-9799-1ed2c3bf0ce8/men-s-shoes-clothing-accessories.jpg",
    },
    {
      name: "Cortez",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/1da91cd2-5d92-46a2-952b-42bf5afed94f/men-s-shoes-clothing-accessories.jpg",
    },
    {
      name: "Air Jordan 1",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/08f1b9bd-bb13-4a50-b26a-633512b1d95a/men-s-shoes-clothing-accessories.jpg",
    },
    {
      name: "Air Force 1",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/08e1fb5d-3a88-40a9-af6d-0c3773594457/men-s-shoes-clothing-accessories.jpg",
    },
    {
      name: "Retro Running",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/f589ae6e-02fe-4567-a912-06eb48c10cdd/men-s-shoes-clothing-accessories.jpg",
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
      {/* --- Heading --- */}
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

      {/* --- Scrollable Cards --- */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 px-8 md:px-16 scroll-smooth no-scrollbar"
      >
        {classics.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[220px] rounded-xl bg-gray-50 cursor-pointer hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[220px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="text-center mt-3 pb-4">
              <p className="font-semibold text-gray-800">{item.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopTheClassics;
