import React from "react";

const GearUp = () => {
  const sports = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/b33a0d38-1c4f-4b75-a7f7-b56acb6c3e7b/nike-kids.png",
      title: "Shop Running",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/6bcf0d86-f347-4707-82c4-7f74c7b7d847/nike-kids.png",
      title: "Shop Football",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/0d2911cb-c7a3-408c-b17d-cb79065d7f84/nike-kids.png",
      title: "Shop Basketball",
    },
  ];

  return (
    <section className="w-full bg-white py-12 px-4 md:px-12">
      {/* Section Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold mb-8">
        Gear Up by Sport
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sports.map((sport, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-lg cursor-pointer group"
          >
            {/* Image */}
            <img
              src={sport.image}
              alt={sport.title}
              className="w-full h-[450px] object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />

            {/* Overlay Button */}
            <div className="absolute bottom-6 left-6">
              <button className="bg-white text-black font-medium px-5 py-2 rounded-full shadow-md hover:bg-gray-100 transition-all">
                {sport.title}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GearUp;
