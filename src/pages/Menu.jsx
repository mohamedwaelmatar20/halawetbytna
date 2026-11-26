import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import products, { categories } from "../data/products";

export default function Menu() {
  const [active, setActive] = useState("all");

  // Filtering happens instantly in memory, so the page never reloads
  const visible = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section className="container section-space page-top">
      <SectionTitle title="المنيو" subtitle="اختر طبقك المفضل وأضفه للسلة أو اطلبه مباشرة" />

      <div className="filter-bar">
        {categories.map((c) => (
          <button
            key={c.key}
            className={`filter-btn ${active === c.key ? "active" : ""}`}
            onClick={() => setActive(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="row g-4">
        {visible.map((p) => (
          <div className="col-sm-6 col-lg-4 col-xl-3" key={p.id}>
            <Reveal className="h-100">
              <ProductCard product={p} />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}