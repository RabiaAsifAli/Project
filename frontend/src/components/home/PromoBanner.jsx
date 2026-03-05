const PromoBanner = () => (
  <section className="section-shell">
    <div className="app-container">
      <div className="grid gap-6 rounded-3xl bg-gradient-to-r from-brand-900 via-brand-700 to-brand-500 p-8 text-white shadow-card md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-sand-100">Spring Signature Drop</p>
          <h3 className="mt-3 text-3xl font-bold md:text-4xl">Shalwar Kameez Collection 2026</h3>
          <p className="mt-3 max-w-xl text-sand-100">
            Premium fabrics, refined tailoring, and elegant festive silhouettes inspired by South Asian heritage.
          </p>
        </div>
        <div className="rounded-2xl border border-white/25 bg-white/10 p-6 backdrop-blur">
          <p className="text-sm text-sand-100">Limited Time</p>
          <p className="mt-1 text-2xl font-bold">Up to 30% Off</p>
          <p className="mt-2 text-sm text-sand-100">On selected festive and formal arrivals.</p>
        </div>
      </div>
    </div>
  </section>
);

export default PromoBanner;
