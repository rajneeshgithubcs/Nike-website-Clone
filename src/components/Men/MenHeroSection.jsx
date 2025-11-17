import React from "react";

const MenHeroSection = () => {
  return (
    <section className="w-full bg-white pb-16">
      {/* --- Title + Subnav --- */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10">
        <h1 className="text-3xl md:text-4xl text-start font-bold text-gray-900 mb-6 mt-5">
          Men
        </h1>

        {/* Sub Nav */}
        <div className="flex gap-8 mb-10 border-b border-gray-200 pb-3">
          <button className="text-base font-medium text-gray-800 hover:text-black">
            Shoes
          </button>
          <button className="text-base font-medium text-gray-800 hover:text-black">
            Clothing
          </button>
          <button className="text-base font-medium text-gray-800 hover:text-black">
            Gear
          </button>
        </div>
      </div>

      {/* --- Single Full-Width Image --- */}
      <div className="relative w-full overflow-hidden">
        <img
          src="https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_2044,c_limit/5906316b-c8e7-48cb-9446-040066c72411/men-s-shoes-clothing-accessories.png"
          alt="Nike Men Hero"
          className="w-full h-[90vh] object-cover object-center"
        />

        {/* Optional Top Tag (like “NIKE HOLIDAY COLLECTION”) */}
        <div className="absolute top-6 right-8 bg-[#bde5e5]/90 text-black px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
          Nike Holiday Collection
        </div>
      </div>

      {/* --- Text Section Below Image --- */}
      <div className="text-center mt-12 px-6">
        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 uppercase mb-4">
          Gifts to Keep Them Moving
        </h2>
        <p className="text-gray-700 text-sm md:text-base mb-6">
          Gear for athletes to fuel their summer.
        </p>
        <button className="bg-black text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all">
          Shop
        </button>
      </div>
    </section>
  );
};

export default MenHeroSection;
