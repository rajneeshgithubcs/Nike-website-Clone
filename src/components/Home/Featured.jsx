import React from "react";

const Featured = () => {
  const featuredItems = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1030,c_limit/c4044c1d-b112-4612-870f-b8a8b35d0f2e/nike-just-do-it.png",
      title: "Nike Running",
      subtitle: "Ready for Race Day",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1030,c_limit/c48c119d-a175-4532-90b7-13a279776074/nike-just-do-it.png",
      title: "Nike Stellar Ride",
      subtitle: "Ready for the Long Run",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1022,c_limit/d59515f5-d86b-4e31-a874-dfbe38b1fd84/nike-just-do-it.png",
      title: "Nike Air Zoom",
      subtitle: "Built for Everyday Comfort",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_1022,c_limit/c7f7a515-00d1-411c-bb4e-11c548e86590/nike-just-do-it.png",
      title: "Nike Basketball",
      subtitle: "Dominate the Court",
    },
  ];

  return (
    <section className="w-full bg-white py-16">
      {/* Top Heading */}
      <div className="flex items-center justify-between px-8 md:px-12 mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Featured
        </h1>
      </div>

      {/* Image Rows (2 per row, full width) */}
      <div className="w-full">
        {/* Split images into pairs */}
        {[0, 2].map((startIndex) => (
          <div
            key={startIndex}
            className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full"
          >
            {featuredItems
              .slice(startIndex, startIndex + 2)
              .map((item, index) => (
                <div key={index} className="relative group overflow-hidden">
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[85vh] object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                  {/* Text Overlay */}
                  <div className="absolute bottom-10 left-10 text-white z-10">
                    <h2 className="text-lg font-medium">{item.title}</h2>
                    <p className="text-2xl font-bold mb-3">{item.subtitle}</p>
                    <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-all">
                      Shop
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>

      {/* Mobile Shop All Button */}
      <div className="flex justify-center mt-8 md:hidden">
        <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all">
          Shop All
        </button>
      </div>
    </section>
  );
};

export default Featured;
