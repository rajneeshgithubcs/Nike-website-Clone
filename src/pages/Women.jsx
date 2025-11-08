import React from "react";
import WomenHeroSection from "../components/women/WomenHeroSection";
import Trending from "../components/women/Trending";
import Featured from "../components/women/Featured";
import ShopByCollection from "../components/women/ShopByCollection";
import Discover from "../components/women/Discover";

function Women() {
  return (
    <div className="h-screen w-full">
      <WomenHeroSection />
      <Trending />
      <Featured />
      <ShopByCollection />
      <Discover />
    </div>
  );
}

export default Women;
