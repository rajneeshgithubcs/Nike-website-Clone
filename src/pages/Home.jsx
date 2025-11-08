import React from "react";
import HeroSection from "../components/Home/HeroSection";
import Featured from "../components/Home/Featured";
import CardComponent from "../components/Home/Card";
import Footer from "../Navbar/Footer";

function Home() {
  return (
    <div className=" h-screen w-full">
      <HeroSection />
      <Featured />
      <CardComponent />
    </div>
  );
}

export default Home;
