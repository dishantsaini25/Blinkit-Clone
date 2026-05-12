import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const DATASET_ID = process.env.REACT_APP_APIFY_DATASET_ID;
const API_TOKEN = process.env.REACT_APP_APIFY_TOKEN;

// ✅ FIXED: Construct the API URL properly
const API_URL = `https://api.apify.com/v2/datasets/${DATASET_ID}/items?token=${API_TOKEN}`;

const ProductsGrid = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        // ✅ FIXED: Use API_URL instead of undefined 'API'
        const res = await fetch(API_URL);
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error("Failed to load products:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  // ✅ Loading state
  if (loading) {
    return (
      <section className="mt-8 bg-[#f9fafb]">
        <div className="mx-auto w-full max-w-[1264px] px-3 sm:px-4 lg:px-0">
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-500">Loading products...</div>
          </div>
        </div>
      </section>
    );
  }

  // ✅ Error state
  if (error) {
    return (
      <section className="mt-8 bg-[#f9fafb]">
        <div className="mx-auto w-full max-w-[1264px] px-3 sm:px-4 lg:px-0">
          <div className="flex justify-center items-center h-64">
            <div className="text-red-500">Error: {error}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-8 bg-[#f9fafb]">
      <div className="mx-auto w-full max-w-[1264px] px-3 sm:px-4 lg:px-0">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-3xl font-semibold text-gray-900">
            Wafer Chocolates
          </h2>
          <button className="text-xl font-bold text-green-700 hover:text-green-800 transition-colors">
            See all
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {products.length === 0 ? (
            <div className="text-center py-8 text-gray-400 w-full">
              No products available
            </div>
          ) : (
            products.map((item) => (
              <div key={item.product_id || item.id || Math.random()} className="shrink-0">
                <ProductCard product={item} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductsGrid;