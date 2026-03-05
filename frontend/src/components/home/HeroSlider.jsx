import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
  {
    title: "Festive Elegance, Reimagined",
    subtitle: "Discover premium Shalwar Kameez edits crafted for weddings, Eid, and intimate soirees.",
    image:
      "https://images.unsplash.com/photo-1506629905607-d9f2e62d91b2?auto=format&fit=crop&w=1800&q=80"
  },
  {
    title: "Desi Streetwear with a Modern Soul",
    subtitle: "From relaxed kurtas to layered jackets, curated for daily confidence.",
    image:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=1800&q=80"
  },
  {
    title: "Timeless Drapes, Contemporary Cuts",
    subtitle: "Signature silhouettes inspired by South Asian heritage and refined minimalism.",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1800&q=80"
  }
];

const fallbackImage =
  "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1800&q=80";

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % slides.length), 3500);
    return () => clearInterval(timer);
  }, []);

  const active = slides[index];

  return (
    <section className="relative min-h-[82vh] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={active.image}
          src={active.image}
          alt={active.title}
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackImage;
          }}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.1 }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

      <div className="app-container relative flex min-h-[82vh] items-center">
        <div className="max-w-3xl py-16 text-white">
          <p className="mb-4 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em]">
            Premium South Asian Edit
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">{active.title}</h1>
          <p className="mt-5 max-w-2xl text-base text-slate-100 sm:text-lg">{active.subtitle}</p>
          <div className="btn-row mt-8">
            <Link to="/products" className="btn-primary inline-block">
              Browse New Arrivals
            </Link>
            <Link
              to="/products?sort=price_asc"
              className="btn-secondary inline-block border-white/40 bg-white/10 text-white hover:border-white/60 hover:bg-white/20"
            >
              Budget Picks (PKR 1,000-5,000)
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
