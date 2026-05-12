import { useEffect, useState, useContext } from "react";
import { FaRegUserCircle, FaSearch, FaChevronDown } from "react-icons/fa";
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

const NavbarMobile = () => {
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

  const handleCartClick = () => {
    setIsCartModalOpen(true);
  };

  return (
    <>
      <header className="md:hidden bg-white sticky top-0 z-30">
        <div className="px-3 pt-2 pb-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[24px] font-extrabold text-gray-900">
                Delivery in 10 minutes
              </span>
              <button className="flex items-center gap-1 text-[16px] font-normal text-gray-900 cursor-pointer">
                Jaipur, Rajasthan
                <FaChevronDown className="text-[12px] text-gray-900" />
              </button>
            </div>
            <button className="cursor-pointer flex items-center">
              <FaRegUserCircle size={30} className="text-gray-900" />
            </button>
          </div>

          <div className="mt-2">
            <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
              <FaSearch className="text-gray-900 text-md" />
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none text-gray-900"
                />
                {searchValue === "" && (
                  <span
                    className={`
                      pointer-events-none absolute left-0 text-[12px] text-gray-400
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
        </div>

        {/* Floating Cart Badge at Bottom */}
        {state.items.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 z-50 px-4 py-3 bg-white border-t border-gray-200">
            <button
              onClick={handleCartClick}
              className="w-full flex items-center justify-between gap-3 rounded-2xl bg-[#0c831f] px-5 py-3.5 text-white cursor-pointer hover:bg-[#096b1a] transition font-semibold"
            >
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
                <span className="text-sm">{state.items.length} item</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-lg font-bold">₹{state.totalPrice}</span>
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </button>
          </div>
        )}
      </header>

      {/* Cart Modal */}
      <CartModal isOpen={isCartModalOpen} onClose={() => setIsCartModalOpen(false)} />
    </>
  );
};

export default NavbarMobile;
