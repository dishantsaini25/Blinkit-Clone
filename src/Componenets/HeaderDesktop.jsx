import { useEffect, useState, useContext } from "react";
import { FaSearch, FaChevronDown } from "react-icons/fa";
import { CartContext } from "../contexts/CartContext";
import CartModal from "./CartModal";

const placeholders = [
  'Search "curd"',
  'Search "bread"',
  'Search "butter"',
  'Search "chocolate"',
  'Search "paneer"',
  'Search "rice"',
  'Search "egg"',
];

const HeaderDesktop = () => {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const { state } = useContext(CartContext);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setFadeOut(true);
      setTimeout(() => {
        setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        setFadeOut(false);
      }, 350);
    }, 3500);

    return () => clearInterval(intervalId);
  }, []);

  const handleChange = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <>
      <header className="hidden md:block bg-white shadow-sm sticky top-0 z-30 border-b border-gray-300">
        <div className="flex items-center justify-between gap-6 px-4">
          {/* Logo Section */}
          <div className="flex items-center">
            <div className="flex items-center p-0 border-r border-gray-200 m-0">
              <img
                src="/src/assets/blinkit-logo.png"
                alt="Blinkit"
                className="cursor-pointer"
                style={{ width: "178px", height: "86px" }}
              />
            </div>

            <div className="pl-8 flex flex-col text-xs">
              <span className="text-xl text-gray-900 font-bold">
                Delivery in 10 minutes
              </span>
              <button className="mt-1 flex items-center gap-1 text-sm text-gray-500 cursor-pointer">
                Jaipur, Rajasthan
                <FaChevronDown className="text-[14px] text-gray-900 ms-2 mt-1" />
              </button>
            </div>
          </div>

          {/* Search Section */}
          <div className="flex-1 flex justify-center">
            <div
              className="flex items-center gap-2 rounded-lg bg-gray-100 px-3"
              style={{ width: "445px", height: "45px" }}
            >
              <FaSearch className="text-gray-900 text-lg" />
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchValue}
                  onChange={handleChange}
                  className="w-full bg-transparent text-sm outline-none text-gray-900"
                />
                {searchValue === "" && (
                  <span
                    className={`
                      pointer-events-none absolute left-0 text-sm text-gray-400
                      transition-opacity duration-700 ease-in-out
                      ${fadeOut ? "opacity-0" : "opacity-100"}
                    `}
                    style={{ top: "50%", transform: "translateY(-50%)" }}
                  >
                    {placeholders[placeholderIndex]}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button className="text-gray-900 text-xl hover:text-gray-900 cursor-pointer pr-7">
              Login
            </button>

            {/* Cart Badge */}
            {state.items.length > 0 ? (
              <button
                onClick={() => setIsCartModalOpen(true)}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#0c831f] px-6 py-1 text-white cursor-pointer hover:bg-[#096b1a] transition min-w-max"
              >
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-normal">
                    {state.items.length} items
                  </span>
                  <span className="text-base font-bold">₹{state.totalPrice}</span>
                </div>
              </button>
            ) : (
              // Empty Cart Button
              <button className="flex items-center gap-2 rounded-lg bg-[#0c831f] px-5 py-3 text-white cursor-pointer hover:bg-[#096b1a] transition font-semibold text-sm">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
                <span>My Cart</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Cart Modal */}
      <CartModal isOpen={isCartModalOpen} onClose={() => setIsCartModalOpen(false)} />
    </>
  );
};

export default HeaderDesktop;
