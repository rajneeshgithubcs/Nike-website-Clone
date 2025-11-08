import React from "react";

const ShopBySport = () => {
  const sports = [
    {
      title: "Shop Basketball",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_567,c_limit/445bfce3-3e22-4b1f-8a66-4736386146cc/men-s-shoes-clothing-accessories.jpg",
    },
    {
      title: "Shop Running",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_567,c_limit/2012011d-f18f-4b81-8d58-1a4b24616e97/men-s-shoes-clothing-accessories.jpg",
    },
    {
      title: "Shop Football",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_567,c_limit/63f90c86-ffd6-4a31-8a09-379cdfaa65e1/men-s-shoes-clothing-accessories.jpg",
    },
  ];

  return (
    <section className="w-full bg-white py-14">
      {/* Section Heading */}
      <div className="w-full pl-[5vw] md:pl-[8vw] mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Shop by Sport
        </h2>
      </div>

      {/* Sports Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-12 cursor-pointer">
        {sports.map((sport, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-2xl"
          >
            {/* Image */}
            <img
              src={sport.image}
              alt={sport.title}
              className="w-full h-[80vh] object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Button */}
            <button className="absolute bottom-6 left-6 bg-white text-black px-6 py-2 rounded-full text-sm font-semibold shadow-md transition-all cursor-pointer hover:bg-gray-300">
              {sport.title}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopBySport;
