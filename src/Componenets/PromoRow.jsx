import React from "react";
import { promo2 } from "./Image";

const PromoRow = () => {
  return (
    <div className="mx-auto w-full max-w-[1263px] px-4 md:px-6 lg:px-8 grid gap-3 sm:grid-cols-3">
      {promo2.map((item, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl cursor-pointer w-full h-auto lg:h-[232px]"
        >
          <img
            src={item.img}
            alt={`Promo ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
};

export default PromoRow;
