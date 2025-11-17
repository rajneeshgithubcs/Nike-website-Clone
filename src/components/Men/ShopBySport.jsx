import React from "react";
import { useNavigate } from "react-router-dom";

const ShopBySport = () => {
  const navigate = useNavigate();

  const sports = [
    {
      title: "Shop Basketball",
      category: "basketball-shoes",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_567,c_limit/445bfce3-3e22-4b1f-8a66-4736386146cc/men-s-shoes-clothing-accessories.jpg",
    },
    {
      title: "Shop Running",
      category: "running-shoes",
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_567,c_limit/2012011d-f18f-4b81-8d58-1a4b24616e97/men-s-shoes-clothing-accessories.jpg",
    },
    {
      title: "Shop Football",
      category: "gym-shoes", // or create "football-shoes" backend category
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/h_567,c_limit/63f90c86-ffd6-4a31-8a09-379cdfaa65e1/men-s-shoes-clothing-accessories.jpg",
    },
  ];

  return (
    <section className="w-full bg-white py-14">
      <div className="w-full pl-[5vw] md:pl-[8vw] mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Shop by Sport
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-12">
        {sports.map((sport, index) => (
          <div
            key={index}
            onClick={() => navigate(`/category/${sport.category}`)}
            className="relative group overflow-hidden rounded-2xl cursor-pointer"
          >
            <img
              src={sport.image}
              alt={sport.title}
              className="w-full h-[80vh] object-cover group-hover:scale-105 transition-transform duration-700"
            />

            <button className="absolute bottom-6 left-6 bg-white text-black px-6 py-2 rounded-full text-sm font-semibold shadow-md hover:bg-gray-300 transition-all">
              {sport.title}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopBySport;
