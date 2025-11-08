import React from "react";
import MenHeroSection from "../components/Men/MenHeroSection";
import ShopBySport from "../components/Men/ShopBySport";
import NewArrivals from "../components/Men/NewArrivals";
import ShopTheClassics from "../components/Men/ShopTheClassics";

function Men() {
  return (
    <div>
      <MenHeroSection />
      <ShopBySport />
      <NewArrivals />
      <ShopTheClassics />
    </div>
  );
}

export default Men;
