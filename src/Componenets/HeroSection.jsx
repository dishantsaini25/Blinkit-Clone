import React from "react";
import { paan } from "./Image";
import PromoRow from "./PromoRow";
import CategoryGrid from "./Promo3";

const HeroSection = () => {
  return (
    <section className="hidden md:block mx-auto mt-4 w-full max-w-[1265px] px-3 lg:px-0 space-y-4">
      <div className="overflow-hidden rounded-2xl cursor-pointer mx-auto w-full lg:w-[1263px] h-auto lg:h-[232px]">
        <img
          src={paan[0].img}
          alt="Paan corner"
          className="w-full h-full object-cover"
        />
      </div>
      <PromoRow />
      <CategoryGrid />
    </section>
  );
};

export default HeroSection;
