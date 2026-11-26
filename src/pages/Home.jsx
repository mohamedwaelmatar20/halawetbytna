import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import products from "../data/products";
import { SITE } from "../data/siteInfo";
import back from "../assets/back.png";

const features = [
  { icon: "bi-house-heart", title: "صنع في البيت", text: "كل طبق بيتحضر بنفس طريقة البيت وبمكونات طازجة." },
  { icon: "bi-lightning-charge", title: "توصيل سريع", text: "اطلب بضغطة زر على واتساب ويوصلك طلبك ساخن." },
  { icon: "bi-stars", title: "جودة بلا مساومة", text: "بنختار المكونات بعناية عشان الطعم يفضل في بالك." },
];

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="hero" style={{ backgroundImage: `url(${back})` }}>
        <div className="hero-overlay" />
        <div className="container position-relative text-center text-white">
          <span className="hero-badge">أكل بيتي أصيل</span>
          <h1 className="hero-title">أهلًا بيك في <span>{SITE.name}</span></h1>
          <p className="hero-sub">{SITE.tagline}</p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/menu" className="btn btn-brand btn-lg px-5">اطلب الآن</Link>
            <Link to="/about" className="btn btn-outline-light btn-lg px-5">تعرف علينا</Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container features-strip">
        <div className="row g-3">
          {features.map((f, i) => (
            <div className="col-md-4" key={f.title}>
              <Reveal delay={i * 120} className="h-100">
                <div className="feature-box h-100">
                  <i className={`bi ${f.icon}`} />
                  <h5>{f.title}</h5>
                  <p className="m-0 text-muted small">{f.text}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container section-space">
        <SectionTitle title="أبرز أطباقنا" subtitle="اختيارات عملائنا المفضلة" />
        <div className="row g-4">
          {featured.map((p, i) => (
            <div className="col-sm-6 col-lg-4" key={p.id}>
              <Reveal delay={(i % 3) * 120} className="h-100">
                <ProductCard product={p} />
              </Reveal>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <Link to="/menu" className="btn btn-outline-brand btn-lg px-5">شاهد المنيو كاملًا</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band text-center text-white">
        <div className="container">
          <h2 className="fw-bold">جاهز تجرب طعم البيت؟</h2>
          <p className="opacity-75">اطلب دلوقتي ويوصلك أحلى أكل بيتي.</p>
          <Link to="/menu" className="btn btn-light btn-lg px-5">اطلب الآن</Link>
        </div>
      </section>
    </>
  );
}