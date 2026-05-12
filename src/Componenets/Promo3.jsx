import React from "react";
import { image } from "./Image";

const CategoryGrid = () => {
  return (
    <div className="mx-auto w-full max-w-[1265px] bg-white rounded-2xl px-3 py-4">
      <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-10 gap-y-4 gap-x-0">
        {image.slice(0, 20).map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-center cursor-pointer w-full lg:w-[128px] h-[120px] lg:h-[188px]"
          >
            <img
              src={item.img}
              className="object-contain max-w-full max-h-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
