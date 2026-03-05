import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import QuickViewModal from "./QuickViewModal";
import toast from "react-hot-toast";
import { formatPKR } from "../../utils/currency";

const ProductCard = ({ product, onAdd }) => {
  const finalPrice = product.discountPrice || product.price;
  const [quickOpen, setQuickOpen] = useState(false);
  const discountPercent =
    product.discountPrice && product.price > product.discountPrice
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

  return (
    <>
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className="card group overflow-hidden"
    >
      <div className="relative overflow-hidden rounded-xl">
        {discountPercent > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-semibold text-white">
            -{discountPercent}%
          </span>
        )}
        <img
          src={product.images?.[0] || product.image || "https://via.placeholder.com/400x250"}
          alt={product.name}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <button
          className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-900 opacity-0 transition duration-300 group-hover:opacity-100"
          onClick={() => setQuickOpen(true)}
        >
          Quick View
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="line-clamp-2 text-xl font-semibold">{product.name}</h3>
        {product.isBestSeller && (
          <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700">Best Seller</span>
        )}
      </div>
      <p className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        {product.category}
      </p>
      <p className="mt-2 flex items-center gap-2">
        <span className="text-lg font-bold text-brand-700 dark:text-brand-100">{formatPKR(finalPrice)}</span>
        {product.discountPrice && (
          <span className="text-sm text-slate-400 line-through">{formatPKR(product.price)}</span>
        )}
      </p>
      <div className="btn-stack mt-4">
        <Link className="btn-secondary w-full text-center" to={`/products/${product._id}`}>
          View
        </Link>
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="btn-primary w-full"
          onClick={() => {
            onAdd(product);
            toast.success("Added to cart");
          }}
          disabled={product.countInStock < 1}
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.article>
    <QuickViewModal open={quickOpen} product={product} onClose={() => setQuickOpen(false)} onAdd={onAdd} />
    </>
  );
};

export default ProductCard;
