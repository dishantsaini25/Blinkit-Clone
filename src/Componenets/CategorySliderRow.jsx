import { useRef, useState } from "react";
import Slider from "react-slick";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "./ProductCard";

const CategorySliderRow = ({ categoryName, products }) => {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  if (!products?.length) return null;

  const slidesToShowDesktop = 6;
  const total = products.length;
  const lastIndex = Math.max(total - slidesToShowDesktop, 0);

  const settings = {
    dots: false,
    infinite: false,
    speed: 1000,
    swipe: true,
    swipeToSlide: true,
    draggable: true,
    touchMove: true,
    slidesToShow: slidesToShowDesktop,
    slidesToScroll: slidesToShowDesktop,
    arrows: false,
    afterChange: (index) => setCurrentIndex(index),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2.3,
          slidesToScroll: 2,
        },
      },
    ],
  };

  const handleNext = () => {
    if (!sliderRef.current) return;
    sliderRef.current.slickNext();
  };

  const handlePrev = () => {
    if (!sliderRef.current) return;
    sliderRef.current.slickPrev();
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    setTouchEnd(e.changedTouches[0].clientX);
    handleSwipe();
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) return;

    e.preventDefault();

    if (e.deltaX > 0) {
      handleNext();
    } else if (e.deltaX < 0) {
      handlePrev();
    }
  };

  const handleSwipe = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    }
    if (isRightSwipe) {
      handlePrev();
    }
  };

  const showPrev = currentIndex > 0;
  const showNext = currentIndex < lastIndex;

  return (
    <div className="mt-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
          {categoryName}
        </h2>
        <button className="text-sm font-semibold text-green-700">
          See all
        </button>
      </div>
      <div className="relative">
        {showPrev && (
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-0 top-1/2 z-10 hidden md:flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-md hover:shadow-lg transition-shadow"
          >
            <FiChevronLeft size={18} />
          </button>
        )}
        {showNext && (
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-0 top-1/2 z-10 hidden md:flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-md hover:shadow-lg transition-shadow"
          >
            <FiChevronRight size={18} />
          </button>
        )}
        <div
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <Slider ref={sliderRef} {...settings}>
            {products.map((product) => (
              <div key={product.product_id} className="px-2">
                <ProductCard product={product} />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default CategorySliderRow;
