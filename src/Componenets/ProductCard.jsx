import { LuClock3 } from "react-icons/lu";
import { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext";  // यह सही है

const ProductCard = ({ product }) => {
  if (!product) return null;

  const { dispatch } = useContext(CartContext);
  const [isAdding, setIsAdding] = useState(false);

  const title = product.name;
  const image = product.images?.[0];
  const price = product.price;
  const mrp = product.mrp;
  const quantity = product.quantity;

  const hasDiscount =
    typeof mrp === "number" &&
    typeof price === "number" &&
    mrp !== price;

  const handleAddToCart = () => {
    setIsAdding(true);

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        product_id: product.product_id,
        name: product.name,
        price: product.price,
        image: image,
        mrp: product.mrp,
      },
    });

    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  return (
    <div className="w-full max-w-[170px] h-[280px] rounded-2xl border border-gray-100 bg-white p-3 shadow-sm hover:shadow-md transition cursor-pointer flex-shrink-0">
      <div className="h-32 rounded-xl flex items-center justify-center overflow-hidden ">
        {image && (
          <img
            src={image}
            alt={title}
            className="max-w-full max-h-full object-contain"
          />
        )}
      </div>
      <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-gray-700">
        <LuClock3 className="text-[#0c831f]" size={12} />
        <span>10 MINS</span>
      </div>
      <p className="mt-1 text-[14px] font-semibold text-gray-900 leading-snug line-clamp-2">
        {title}
      </p>
      {quantity && (
        <p className="mt-1 text-[12px] text-gray-500">
          {quantity}
        </p>
      )}
      <div className="mt-2 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[13px] font-semibold text-gray-900">
            ₹{price}
          </span>

          {hasDiscount && (
            <span className="text-[11px] text-gray-400 line-through">
              ₹{mrp}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="rounded-lg border border-[#0c831f] px-4 py-1 text-[12px] font-semibold text-[#0c831f] hover:bg-[#e8f5e9] cursor-pointer disabled:opacity-60 transition-all"
        >
          {isAdding ? "..." : "ADD"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
