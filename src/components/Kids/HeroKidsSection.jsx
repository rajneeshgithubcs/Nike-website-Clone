import React, { useEffect, useState } from "react";

const HeroKidsSection = () => {
  const slides = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/5a81c8af-47e0-414e-bff4-2676c1b1727e/nike-kids.jpg",
      title: "LeBron XXIII",
      headline: "‘THE CHOSEN ONE AND THE ONE WHO CHOSE’",
      subtitle: "Give your game the royal treatment.",
      buttonText: "Shop",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/c88237cb-72dd-4866-a2bf-e301fde50fbb/nike-kids.jpg",
      title: "Play Starts Here",
      headline: "BUILT FOR SPEED. MADE FOR FUN.",
      subtitle: "Gear up for the season’s most exciting kicks.",
      buttonText: "Shop Kids",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/3675aa7b-c4b4-40b8-b2a1-d54ad0f5c7a1/nike-kids.png",
      title: "Fly With Confidence",
      headline: "BE BOLD. BE UNSTOPPABLE.",
      subtitle: "Let every step take your game higher.",
      buttonText: "Discover",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(false);

  // Auto image + text change every 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimate(false);
      }, 700);
    }, 7000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="w-screen overflow-hidden bg-white">
      {/* Image Section */}
      <div
        className={`relative h-screen transition-all duration-700 ease-in-out ${
          animate ? "-translate-x-full opacity-0" : "translate-x-0 opacity-100"
        }`}
      >
        <img
          src={slides[current].image}
          alt={slides[current].title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Text Section Below Image */}
      <div className="flex flex-col items-center justify-center text-center bg-white py-12 px-6">
        <h3 className="text-sm uppercase text-gray-700 font-semibold mb-3">
          {slides[current].title}
        </h3>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
          {slides[current].headline}
        </h1>
        <p className="text-gray-600 max-w-2xl mb-6">
          {slides[current].subtitle}
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all">
          {slides[current].buttonText}
        </button>
      </div>
    </section>
  );
};

export default HeroKidsSection;
