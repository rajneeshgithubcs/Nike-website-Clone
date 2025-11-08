import React from "react";

const Featured = () => {
  const featuredItems = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_948,c_limit/9e905001-d66e-4280-9ebd-98511d5eaa25/women-s-shoes-clothing-accessories.png",
      title: "Pegasus. Vomero. Structure.",
      subtitle: "More Choice. More Running.",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_838,c_limit/32b6be76-71cd-44da-9f14-61bf5e7a6eb0/women-s-shoes-clothing-accessories.png",
      title: "Nike Basketball",
      subtitle: "A'One Collection",
    },
  ];

  return (
    <section className="w-full bg-white py-16">
      {/* Section Heading */}
      <div className="px-6 md:px-12 mb-10">
        <h1 className="text-2xl md:text-4xl font-semibold text-gray-900 text-start">
          Featured
        </h1>
      </div>

      {/* Featured Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {featuredItems.map((item, index) => (
          <div
            key={index}
            className="relative overflow-hidden group cursor-pointer"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-[80vh] object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

            {/* Text Overlay */}
            <div className="absolute bottom-10 left-10 text-white z-10">
              <h2 className="text-lg md:text-xl font-semibold">{item.title}</h2>
              <p className="text-base md:text-lg text-gray-200 mt-1">
                {item.subtitle}
              </p>
              <button className="mt-4 bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-all">
                Shop
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Featured;
