import React from "react";
import HeroKidsSection from "../components/Kids/HeroKidsSection";
import FeaturedKids from "../components/Kids/FeaturedKids";
import LatestShoes from "../components/Kids/LatestShoes";
import ReadySetRun from "../components/Kids/ReadySetRun";
import GearUp from "../components/Kids/GearUp";
import ShopByAge from "../components/Kids/ShopByAge";

function Kids() {
  return (
    <div className="h-screen w-screen">
      <HeroKidsSection />
      <FeaturedKids />
      <LatestShoes />
      <ReadySetRun />
      <GearUp />
      <ShopByAge />
    </div>
  );
}

export default Kids;
