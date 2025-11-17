import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import {
  nextSlide,
  prevSlide,
  completeSlide,
  togglePause,
} from "../../redux/slices/heroSlice";

const HeroSection = () => {
  const dispatch = useDispatch();
  const { slides, current, next, isSliding, paused } = useSelector(
    (state) => state.hero
  );

  // Auto slide effect
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      dispatch(nextSlide());
      setTimeout(() => dispatch(completeSlide()), 800);
    }, 6000);
    return () => clearInterval(interval);
  }, [dispatch, paused, current]);

  const handleNext = () => {
    dispatch(nextSlide());
    setTimeout(() => dispatch(completeSlide()), 800);
  };

  const handlePrev = () => {
    dispatch(prevSlide());
    setTimeout(() => dispatch(completeSlide()), 800);
  };

  return (
    <section className="w-screen overflow-hidden bg-white relative">
      <div className="relative w-full h-[99vh] overflow-hidden">
        <img
          src={slides[current].image}
          alt={slides[current].title}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-transform ease-in-out ${
            isSliding ? "-translate-x-full" : "translate-x-0"
          }`}
        />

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
          onClick={() => dispatch(togglePause())}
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
