import React from "react";

const WomenHeroSection = () => {
  return (
    <section className="relative w-full h-[100vh] overflow-hidden bg-black no-scrollbar flex ">
      {/* --- Fullscreen Image --- */}
      <img
        src="https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/cbc08e08-4d87-4e92-8380-bb3fcdecf183/women-s-shoes-clothing-accessories.jpg"
        alt="Nike Women Running"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* --- Text Overlay (aligned to left) --- */}
      <div className="absolute inset-0 flex flex-col justify-center text-white px-8 md:px-20">
        <h1 className="text-5xl md:text-7xl font-extrabold uppercase mb-4 tracking-tight font-[font2] drop-shadow-lg text-left">
          Run Anyway
        </h1>
        <p className="text-base md:text-lg font-medium mb-6 max-w-lg leading-relaxed text-left">
          Make inclement weather your advantage in the Vomero 18 GORE-TEX.
        </p>
        <button className="bg-white text-black px-8 py-3 rounded-full text-sm font-semibold w-fit hover:bg-gray-100 transition-all">
          Shop
        </button>
      </div>
    </section>
  );
};

export default WomenHeroSection;
