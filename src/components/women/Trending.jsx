import React from "react";

const Trending = () => {
  return (
    <section className="w-full bg-white py-16">
      {/* Section Heading */}
      <div className="px-6 md:px-12 mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 text-start">
          Trending
        </h1>
      </div>

      {/* Main Image */}
      <div className="w-full">
        <img
          src="https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1913,c_limit/4d594206-a8c2-46f5-8592-e1d5866917b1/women-s-shoes-clothing-accessories.png"
          alt="Nike Trending"
          className="w-full h-[80vh] object-cover"
        />
      </div>

      {/* Text Section Below the Image */}
      <div className="text-center mt-10 px-4">
        <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
          GIFTS TO KEEP HER MOVING
        </h2>
        <p className="text-lg md:text-xl text-gray-600 mt-3">
          Gear for athletes to fuel her summer.
        </p>

        <button className="mt-6 bg-black text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all">
          Shop
        </button>
      </div>
    </section>
  );
};

export default Trending;
