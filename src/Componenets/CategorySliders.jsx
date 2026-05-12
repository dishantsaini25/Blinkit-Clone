import { useEffect, useState } from "react";
import CategorySliderRow from "./CategorySliderRow";

// ✅ SECURE: Using environment variables (no hardcoded secrets)
const DATASET_ID = process.env.REACT_APP_APIFY_DATASET_ID;
const API_TOKEN = process.env.REACT_APP_APIFY_TOKEN;

const API_URL = `https://api.apify.com/v2/datasets/${DATASET_ID}/items?token=${API_TOKEN}`;

const CategorySliders = () => {
  const [grouped, setGrouped] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();

        const byCategory = {};
        data.forEach((item) => {
          const cat = item.category || item.categoryName || "Others";
          if (!byCategory[cat]) byCategory[cat] = [];
          byCategory[cat].push(item);
        });

        setGrouped(byCategory);
        setError(null);
      } catch (err) {
        console.error("Failed to load products", err);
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
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading products...</div>
      </div>
    );
  }

  // ✅ Error state
  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  const categoryNames = Object.keys(grouped);

  return (
    <section className="mt-6 bg-[#f9fafb]">
      <div className="mx-auto w-full max-w-[1264px] px-3 sm:px-4 lg:px-0">
        {categoryNames.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            No products found
          </div>
        ) : (
          categoryNames.map((name) => (
            <CategorySliderRow
              key={name}
              categoryName={name}
              products={grouped[name]}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default CategorySliders;