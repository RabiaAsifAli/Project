import { Link } from "react-router-dom";
import Reveal from "../common/Reveal";

const categories = ["Shalwar Kameez", "T-Shirts", "Hoodies", "Pants", "Shirts", "Jackets"];

const CategoryQuickLinks = () => (
  <section className="section-shell bg-white/60 dark:bg-slate-950/50">
    <div className="app-container">
      <Reveal>
        <h2 className="mb-4 text-4xl font-bold">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center font-medium shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              {category}
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default CategoryQuickLinks;
