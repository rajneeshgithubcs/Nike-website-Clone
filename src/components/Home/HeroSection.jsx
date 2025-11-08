import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const HeroSection = () => {
  const slides = [
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/b187fb16-c4a9-4617-8db8-87bc38c338db/nike-just-do-it.jpg",
      title: "RUN ANYWAY",
      subtitle:
        "Make inclement weather your advantage in the Vomero 18 GORE-TEX.",
      buttonText: "Shop",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/d256aee7-06f2-4625-b94f-43563d393959/nike-just-do-it.jpg",
      title: "TIMELESS.",
      subtitle:
        "No human is limited. Push beyond what you thought possible with the Eliud Kipchoge Collection.",
      buttonText: "Shop Now",
    },
    {
      image:
        "https://static.nike.com/a/images/f_auto/dpr_2.0,cs_srgb/w_1496,c_limit/1965c32c-36dc-4f68-b040-ae2e7698b9df/nike-just-do-it.png",
      title: "JUST DO IT.",
      subtitle:
        "The classics never fade. Step back into the energy that defines generations.",
      buttonText: "Discover",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [next, setNext] = useState(null);
  const [isSliding, setIsSliding] = useState(false);
  const [paused, setPaused] = useState(false);

  // Auto slide
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [current, paused]);

  const handleNext = () => {
    const nextIndex = (current + 1) % slides.length;
    setNext(nextIndex);
    setIsSliding(true);
    setTimeout(() => {
      setCurrent(nextIndex);
      setIsSliding(false);
      setNext(null);
    }, 800);
  };

  const handlePrev = () => {
    const prevIndex = (current - 1 + slides.length) % slides.length;
    setNext(prevIndex);
    setIsSliding(true);
    setTimeout(() => {
      setCurrent(prevIndex);
      setIsSliding(false);
      setNext(null);
    }, 800);
  };

  return (
    <section className="w-screen overflow-hidden bg-white relative">
      {/* ---------- IMAGE SECTION ---------- */}
      <div className="relative w-full h-[99vh] overflow-hidden">
        {/* Current image */}
        <img
          src={slides[current].image}
          alt={slides[current].title}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-transform ease-in-out ${
            isSliding ? "-translate-x-full" : "translate-x-0"
          }`}
        />
        {/* Next image */}
        {next !== null && (
          <img
            src={slides[next].image}
            alt={slides[next].title}
            className={`absolute top-0 left-0 w-full h-full object-cover transition-transform duration-[800ms] ease-in-out ${
              isSliding ? "translate-x-0" : "translate-x-full"
            }`}
          />
        )}
      </div>

      {/* ---------- TEXT SECTION ---------- */}
      <div className="flex flex-col items-center justify-center text-center py-14 bg-white">
        <h1 className="text-5xl md:text-7xl font-extrabold uppercase mb-4 tracking-tight font-[font2]">
          {slides[current].title}
        </h1>
        <p className="text-gray-600 text-sm md:text-lg max-w-2xl mb-6">
          {slides[current].subtitle}
        </p>
        <button className="bg-black text-white px-8 py-3 rounded-full font-semibold text-sm hover:bg-gray-800 transition-all">
          {slides[current].buttonText}
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2 mt-6">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full transition-all ${
                i === current ? "bg-black w-4" : "bg-gray-400"
              }`}
            ></div>
          ))}
        </div>
      </div>

      <div className="absolute right-8 bottom-8 flex items-center gap-4 bg-white/90 rounded-full px-4 py-2 shadow-md">
        <button
          onClick={handlePrev}
          className="p-2 rounded-full hover:bg-gray-200 transition"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => setPaused((p) => !p)}
          className="p-2 rounded-full hover:bg-gray-200 transition"
        >
          {paused ? <Play size={20} /> : <Pause size={20} />}
        </button>
        <button
          onClick={handleNext}
          className="p-2 rounded-full hover:bg-gray-200 transition"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
