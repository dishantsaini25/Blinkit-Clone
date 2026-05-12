const CategoryCard = ({ name, image }) => {
  return (
    <div className="block md:hidden px-3">
      <div className="w-[160px] h-[190px] flex flex-col items-center">
        <div className="w-full h-[140px] rounded-2xl overflow-hidden bg-[
#e5f3f3] flex items-center justify-center">
          <img
            src={image}
            alt={name}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        <p className="mt-2 text-md font-semibold text-gray-900 text-center leading-tight">
          {name}
        </p>
      </div>
    </div>
  );
};

export default CategoryCard;
