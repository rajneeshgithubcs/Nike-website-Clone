import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // icons for arrows (optional)

const Discover = () => {
  const items = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/3d84cd08-fda8-4ff3-a009-96d5d7b2ea96/women-s-shoes-clothing-accessories.jpg",
      name: "Dunk",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/542bd5b1-537d-4dcb-8657-a6e2068ad344/women-s-shoes-clothing-accessories.jpg",
      name: "Air Max",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/50588b9d-effc-4f61-b321-82ba20878938/women-s-shoes-clothing-accessories.jpg",
      name: "Air Jordan 1",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/6edd029d-bdde-453c-9ec4-ec5eeb820f19/women-s-shoes-clothing-accessories.jpg",
      name: "Air Force 1",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1496,c_limit/f3867f2d-4028-43e4-8f70-b396527dd2e0/women-s-shoes-clothing-accessories.jpg",
      name: "Retro Running",
    },
  ];

  const scrollRef = React.useRef();

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white py-14">
      {/* Heading */}
      <div className="flex justify-between items-center px-6 mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
          Discover Icons
        </h1>

        {/* Scroll Arrows */}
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

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide px-6 scroll-smooth"
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="min-w-[250px] bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer group"
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="text-center py-3 bg-white">
              <h3 className="text-lg font-semibold">{item.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Discover;
