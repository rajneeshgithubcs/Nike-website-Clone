import React from "react";

const ShopByAge = () => {
  const ageGroups = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_500,c_limit/31f810ca-a912-4058-9920-180fec036a93/nike-kids.jpg",
      title: "Babies and Toddlers",
      description: "Explore shoes (2C–10C).",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_500,c_limit/e6739f14-6bff-4371-ae48-d65c748ffa42/nike-kids.jpg",
      title: "Younger Kids",
      description: "Explore apparel (4–7) and shoes (10.5C–3Y).",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_500,c_limit/57513cbc-d0b7-4682-b70c-c414ca355d32/nike-kids.jpg",
      title: "Older Kids",
      description: "Explore apparel (XS–XL) and shoes (3.5–7Y).",
    },
  ];

  return (
    <section className="w-full bg-white py-12 px-4 md:px-12">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold mb-8">Shop By Age</h2>

      {/* Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ageGroups.map((group, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* Image */}
            <div className="overflow-hidden rounded-lg w-full">
              <img
                src={group.image}
                alt={group.title}
                className="w-full h-[450px] object-cover transform hover:scale-105 transition-all duration-500 ease-in-out"
              />
            </div>

            {/* Text */}
            <div className="text-center mt-4">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{group.description}</p>

              {/* Button */}
              <button className="mt-4 bg-black text-white px-5 py-2 rounded-full font-medium hover:bg-gray-800 transition-all">
                Shop
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopByAge;
