import { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { FaTimes } from "react-icons/fa";
import { LuClock3 } from "react-icons/lu";

const CartModal = ({ isOpen, onClose }) => {
  const { state, dispatch } = useContext(CartContext);
  const [removingId, setRemovingId] = useState(null);

  if (!isOpen) return null;

  const handleRemoveItem = (product_id) => {
    setRemovingId(product_id);
    setTimeout(() => {
      dispatch({ type: "REMOVE_FROM_CART", payload: product_id });
      setRemovingId(null);
    }, 300);
  };

  const handleQuantityChange = (product_id, newQuantity) => {
    if (newQuantity > 0) {
      dispatch({
        type: "UPDATE_QUANTITY",
        payload: { product_id, quantity: newQuantity },
      });
    } else if (newQuantity === 0) {
      handleRemoveItem(product_id);
    }
  };

  // Cart calculations
  const deliveryCharge = 25;
  const handlingCharge = 2;
  const smallCartCharge = 20;
  const subtotal = state.totalPrice;
  const savedAmount = state.items.reduce((sum, item) => {
    const saved = (item.mrp - item.price) * item.quantity;
    return sum + saved;
  }, 0);
  const grandTotal =
    subtotal + deliveryCharge + handlingCharge + smallCartCharge;

  return (
    <>
      {/* Semi-transparent Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-10 z-40"
        onClick={onClose}
      />

      {/* Modal - Right side */}
      <div className="fixed inset-y-0 right-0 z-50 w-96 bg-white shadow-2xl overflow-hidden flex flex-col">
        {/* Header - Fixed */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between flex-shrink-0 bg-white">
          <h2 className="text-2xl font-bold text-gray-900">My Cart</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-900 cursor-pointer text-2xl"
          >
            <FaTimes />
          </button>
        </div>

        {/* Body - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {state.items.length === 0 ? (
            <p className="text-center text-gray-600 font-semibold">
              Your cart is empty
            </p>
          ) : (
            <div className="space-y-6">
              {/* Delivery Info */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-start gap-3">
                <LuClock3 className="text-[#0c831f] text-2xl flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">
                    Delivery in 10 minutes
                  </h3>
                  <p className="text-sm text-gray-600">
                    Shipment of {state.items.length} item
                    {state.items.length > 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-4">
                {state.items.map((item) => (
                  <div
                    key={item.product_id}
                    className={`flex gap-4 p-4 bg-white border border-gray-200 rounded-lg transition-opacity ${
                      removingId === item.product_id ? "opacity-50" : ""
                    }`}
                  >
                    {/* Image */}
                    <div className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col">
                      <h4 className="font-semibold text-gray-900 line-clamp-2 text-sm">
                        {item.name}
                      </h4>
                      <div className="mt-auto flex items-center justify-between">
                        <div>
                          {item.mrp && item.mrp !== item.price && (
                            <p className="text-xs text-gray-500 line-through">
                              ₹{item.mrp}
                            </p>
                          )}
                          <p className="font-bold text-gray-900">
                            ₹{item.price}
                          </p>
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-2 bg-[#0c831f] rounded-lg">
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item.product_id,
                                item.quantity - 1
                              )
                            }
                            className="text-white px-2.5 py-1 font-bold text-sm"
                          >
                            −
                          </button>
                          <span className="text-white font-bold px-3 py-1 text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item.product_id,
                                item.quantity + 1
                              )
                            }
                            className="text-white px-2.5 py-1 font-bold text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Delete */}
                    <button
                      onClick={() => handleRemoveItem(item.product_id)}
                      className="text-red-500 hover:text-red-700 flex-shrink-0"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>

              {/* Bill Details */}
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <h3 className="font-bold text-gray-900 text-lg">
                  Bill details
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">📦 Items total</span>
                    <div className="text-right">
                      {savedAmount > 0 && (
                        <p className="text-[#0c831f] font-semibold text-xs">
                          Saved ₹{savedAmount}
                        </p>
                      )}
                      <div className="font-semibold">
                        <span className="line-through text-gray-400 text-xs">
                          ₹{subtotal + savedAmount}
                        </span>
                        <p>₹{subtotal}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">🚚 Delivery charge</span>
                    <span className="font-semibold">₹{deliveryCharge}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">🔒 Handling charge</span>
                    <span className="font-semibold">₹{handlingCharge}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">🛒 Small cart charge</span>
                    <span className="font-semibold">₹{smallCartCharge}</span>
                  </div>

                  <div className="border-t border-gray-200 pt-3 mt-3 flex items-center justify-between text-base font-bold">
                    <span>Grand total</span>
                    <span className="text-[#0c831f]">₹{grandTotal}</span>
                  </div>
                </div>
              </div>

              {/* Policy */}
              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-bold text-gray-900 text-sm mb-2">
                  Cancellation Policy
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Orders cannot be cancelled once packed for delivery. In case
                  of unexpected delays, a refund will be provided, if
                  applicable.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Button - Fixed */}
        {state.items.length > 0 && (
          <div className="border-t border-gray-200 px-6 py-4 flex-shrink-0 bg-white">
            <button className="w-full bg-[#0c831f] hover:bg-[#096b1a] text-white font-bold py-3 rounded-lg transition flex items-center justify-between px-6">
              <span>₹{grandTotal}</span>
              <div className="flex items-center gap-2">
                <span>Login to Proceed</span>
                <svg
                  className="w-5 h-5"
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
      </div>
    </>
  );
};

export default CartModal;
