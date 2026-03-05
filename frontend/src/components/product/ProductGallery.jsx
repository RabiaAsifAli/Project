import { useState } from "react";

const ProductGallery = ({ images = [] }) => {
  const [active, setActive] = useState(images[0]);
  const safeImages = images.length ? images : ["https://via.placeholder.com/900x900"];

  return (
    <div>
      <img src={active || safeImages[0]} alt="Product" className="h-[420px] w-full rounded-2xl object-cover" />
      <div className="mt-3 grid grid-cols-4 gap-2">
        {safeImages.map((img) => (
          <button
            key={img}
            className={`overflow-hidden rounded-xl border ${active === img ? "border-brand-600" : "border-slate-200 dark:border-slate-700"}`}
            onClick={() => setActive(img)}
          >
            <img src={img} alt="Thumbnail" className="h-20 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
