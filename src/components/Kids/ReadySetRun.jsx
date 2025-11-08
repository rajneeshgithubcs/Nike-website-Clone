import React from "react";

const ReadySetRun = () => {
  const cards = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/0a2a9071-9d95-4ef1-b7e1-56b3cf13880a/nike-kids.png",
      title: "Kids' Running",
      border: false,
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/81e45312-1489-4cec-92ec-4b8eb5d6394f/nike-kids.png",
      title: "Nike Stellar Ride",
      border: false,
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_427,c_limit/bef464f8-fda7-4c63-aaac-912bf7e68e81/nike-kids.jpg",
      title: "Discover Their Best Fit",
      border: true,
    },
  ];

  return (
    <section className="w-full  bg-white py-12 px-4 md:px-12">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold mb-8">
        Ready, Set, Run!
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col items-center ${
              item.border ? "bg-[#aef2ff] p-3 rounded-lg" : ""
            }`}
          >
            <div className="overflow-hidden rounded-lg w-full">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[400px] object-cover transform hover:scale-105 transition-all duration-500 ease-in-out"
              />
            </div>
            <h3 className="mt-4 text-base md:text-lg font-medium">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReadySetRun;
