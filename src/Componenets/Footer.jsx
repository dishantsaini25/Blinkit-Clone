import { useState } from "react";
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

const usefulCol1 = ["Blog", "Privacy", "Terms", "FAQs", "Security", "Contact"];
const usefulCol2 = ["Partner", "Franchise", "Seller", "Warehouse", "Deliver", "Resources"];
const usefulCol3 = ["Recipes", "Bistro", "District"];

const catCol1 = [
  "Vegetables & Fruits",
  "Cold Drinks & Juices",
  "Bakery & Biscuits",
  "Dry Fruits, Masala & Oil",
  "Paan Corner",
  "Pharma & Wellness",
  "Personal Care",
  "Kitchen & Dining",
  "Stationery Needs",
  "Print Store",
];

const catCol2 = [
  "Dairy & Breakfast",
  "Instant & Frozen Food",
  "Sweet Tooth",
  "Sauces & Spreads",
  "Organic & Premium",
  "Cleaning Essentials",
  "Pet Care",
  "Fashion & Accessories",
  "Books",
  "E-Gift Cards",
];

const catCol3 = [
  "Munchies",
  "Tea, Coffee & Milk Drinks",
  "Atta, Rice & Dal",
  "Chicken, Meat & Fish",
  "Baby Care",
  "Home Furnishing & Decor",
  "Beauty & Cosmetics",
  "Electronics & Electricals",
  "Toys & Games",
  "Rakhi Gifts"
];

const catCol4 = [
  "Vegetables & Fruits",
  "Munchies",
  "Instant & Frozen Food",
  "Bakery & Biscuits",
  "Atta, Rice & Dal",
  "Sauces & Spreads",
  "Paan Corner",
  "Baby Care",
  "Cleaning Essentials",
  "Personal Care",
  "Beauty & Cosmetics",
  "Fashion & Accessories",
  "Toys & Games",
  "E-Gift Cards",
];

const catCol5 = [
  "Dairy & Breakfast",
  "Cold Drinks & Juices",
  "Tea, Coffee & Milk Drinks",
  "Sweet Tooth",
  "Dry Fruits, Masala & Oil",
  "Chicken, Meat & Fish",
  "Organic & Premium",
  "Pharma & Wellness",
  "Pet Care",
  "Kitchen & Dining",
  "Electronics & Electricals",
  "Books",
  "Print Store",
  "Rakhi Gifts"
];

const Footer = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <footer className="mt-12 bg-white border-t border-gray-100">
      <div className="w-full px-3 sm:px-4 md:px-0">
        <div className="mx-auto max-w-[1264px] py-2 md:py-6">
          <div className="hidden md:grid  md:grid-cols-2 mb-8 px-4">
  <div>
    <h3 className="text-[18px] font-semibold text-gray-900 mb-5">
      Useful Links
    </h3>
    <div className="grid md:grid-cols-3 gap-4">
      <ul className="space-y-2 text-[14px] text-[#666666] font-normal">
        {usefulCol1.map((item) => (
          <li key={item} className="cursor-pointer hover:text-gray-900">
            {item}
          </li>
        ))}
      </ul>
      <ul className="space-y-2 text-[14px] text-[#666666] font-normal">
        {usefulCol2.map((item) => (
          <li key={item} className="cursor-pointer hover:text-gray-900">
            {item}
          </li>
        ))}
      </ul>
      <ul className="space-y-2 text-[14px] text-[#666666] font-normal">
        {usefulCol3.map((item) => (
          <li key={item} className="cursor-pointer hover:text-gray-900">
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>

  <div>
    <div className="flex items-center gap-2 mb-5">
      <h3 className="text-[18px] font-semibold text-gray-900">
        Categories
      </h3>
      <span className="text-[18px] font-normal text-[#0c831f]">
        see all
      </span>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      <ul className="space-y-2 text-[14px] text-[#666666] font-normal">
        {catCol1.map((item) => (
          <li key={item} className="cursor-pointer hover:text-gray-900">
            {item}
          </li>
        ))}
      </ul>
      <ul className="space-y-2 text-[14px] text-[#666666] font-normal">
        {catCol2.map((item) => (
          <li key={item} className="cursor-pointer hover:text-gray-900">
            {item}
          </li>
        ))}
      </ul>
      <ul className="space-y-2 text-[14px] text-[#666666] font-normal">
        {catCol3.map((item) => (
          <li key={item} className="cursor-pointer hover:text-gray-900">
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>
</div>


          <div className="hidden md:block">
            <div className="py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-[rgb(252,252,252)]">
              <p className="text-[14px] text-gray-500 mx-auto">
                © Blink Commerce Private Limited, 2016–2026
              </p>

              <div className="flex flex-col gap-3 md:flex-row md:items-center mx-auto">
                <span className="text-[14px] md:text-[14px] text-gray-400 font-medium">
                  Download App
                </span>

                <div className="flex items-center gap-2">
                  <a href="#" className="h-8 md:h-9 overflow-hidden rounded-lg">
                    <img
                      src="http://blinkit.com/d61019073b700ca49d22.png"
                      alt="Download on the App Store"
                      className="h-full"
                    />
                  </a>

                  <a href="#" className="h-8 md:h-9 overflow-hidden rounded-lg">
                    <img
                      src="https://blinkit.com/8ed033800ea38f24c4f0.png"
                      alt="Get it on Google Play"
                      className="h-full"
                    />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-3 text-white mx-auto">
                <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
                  <FaFacebookF size={18} />
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
                  <FaXTwitter size={18} />
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
                  <FaInstagram size={18} />
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
                  <FaLinkedinIn size={18} />
                </button>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-[15px] md:text-[15px] px-2 leading-relaxed text-gray-500 text-center md:text-left">
                "Blinkit" is owned & managed by "Blink Commerce Private Limited" and
                is not related, linked or interconnected in whatsoever manner or
                nature, to "GROFFR.COM" which is a real estate services business
                operated by "Redstone Consultancy Services Private Limited".
              </p>
            </div>
          </div>

          <div className="md:hidden ">
            <button
              className="flex w-full items-center justify-between "
              onClick={() => setExpanded(!expanded)}
            >
              <h2 className="text-[14px] font-medium text-gray-700">
                India's last minute app - blinkit
              </h2>
              <span className="text-[24px] text-gray-600">
                {expanded ? "−" : "+"}
              </span>
            </button>

            {expanded && (
              <div className="space-y-6 mt-4">
                <div>
                  <h3 className="text-[16px] font-semibold text-gray-900 mb-3">
                    Useful Links
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <ul className="space-y-2 text-[14px] text-gray-700">
                      {usefulCol1.map((item) => (
                        <li key={item} className="cursor-pointer hover:text-gray-900">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-2 text-[14px] text-gray-700">
                      {usefulCol2.map((item) => (
                        <li key={item} className="cursor-pointer hover:text-gray-900">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-2 text-[14px] text-gray-700">
                      {usefulCol3.map((item) => (
                        <li key={item} className="cursor-pointer hover:text-gray-900">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-[16px] font-semibold text-gray-900">
                      Categories
                    </h3>
                    <span className="text-[18px] ms-2 font-normal text-[#0c831f]">
                      see all
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <ul className="space-y-2 text-[13px] text-gray-700">
                      {catCol4.map((item) => (
                        <li key={item} className="cursor-pointer hover:text-gray-900">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-2 text-[13px] text-gray-700">
                      {catCol5.map((item) => (
                        <li key={item} className="cursor-pointer hover:text-gray-900">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 ">
                  <div className="py-6 flex flex-col gap-4 bg-[rgb(252,252,252)]">
                    <p className="text-[12px] text-gray-500 mx-auto">
                      © Blink Commerce Private Limited, 2016–2026
                    </p>

                    <div className="flex flex-col gap-3 mx-auto">
                      <span className="text-[12px] text-gray-700 font-medium mx-auto">
                        Download App
                      </span>

                      <div className="flex items-center gap-2">
                        <a href="#" className="h-8 overflow-hidden rounded-lg">
                          <img
                            src="http://blinkit.com/d61019073b700ca49d22.png"
                            alt="Download on the App Store"
                            className="h-full"
                          />
                        </a>

                        <a href="#" className="h-8 overflow-hidden rounded-lg">
                          <img
                            src="https://blinkit.com/8ed033800ea38f24c4f0.png"
                            alt="Get it on Google Play"
                            className="h-full"
                          />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-white mx-auto">
                      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
                        <FaFacebookF size={18} />
                      </button>
                      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
                        <FaXTwitter size={18} />
                      </button>
                      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
                        <FaInstagram size={18} />
                      </button>
                      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
                        <FaLinkedinIn size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-[15px] leading-relaxed text-gray-500 text-center ">
                      "Blinkit" is owned & managed by "Blink Commerce Private Limited" and
                      is not related, linked or interconnected in whatsoever manner or
                      nature, to "GROFFR.COM" which is a real estate services business
                      operated by "Redstone Consultancy Services Private Limited".
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
