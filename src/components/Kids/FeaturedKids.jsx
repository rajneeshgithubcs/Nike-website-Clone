import React from "react";

const FeaturedKids = () => {
  const features = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_838,c_limit/0d9eff3b-98c1-4fbd-be3c-b826a2ee55d0/nike-kids.png",
      title: "Give them the gear that never stops.",
      subtitle: "Play On",
      buttonText: "Shop Kids’",
      verticalText: "GIVE SPORT",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_838,c_limit/96a91507-b94d-4417-9a23-41e6fffefe04/nike-kids.png",
      title: "Nike x LEGO® Galaxy Collection",
      subtitle: "Layups From Way Up",
      buttonText: "Shop",
    },
  ];

  return (
    <section className="w-full bg-white py-12 px-4 md:px-12">
      {/* Section Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold mb-8">Featured</h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-lg cursor-pointer"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-[550px] object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-90" />

            {/* Overlay Text */}
            <div className="absolute bottom-10 left-8 text-white transition-all duration-500 group-hover:translate-y-[-8px]">
              {/* For Left Image, Vertical Nike Text */}
              {item.verticalText && (
                <h1 className="absolute right-[-65px] top-[50%] -translate-y-1/2 rotate-90 text-6xl font-extrabold text-white/80 tracking-wide">
                  {item.verticalText}
                </h1>
              )}

              <p className="text-sm md:text-base font-medium mb-2">
                {item.title}
              </p>
              <h3 className="text-xl md:text-2xl font-semibold mb-4">
                {item.subtitle}
              </h3>
              <button className="bg-white text-black font-semibold px-6 py-2 rounded-full hover:bg-gray-100 transition-all">
                {item.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedKids;
