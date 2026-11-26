import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";
import { SITE } from "../data/siteInfo";
import logo from "../assets/logo.png";

const stats = [
  { num: "+500", label: "عميل سعيد" },
  { num: "8", label: "أطباق مميزة" },
  { num: "100%", label: "صنع بحب" },
];

export default function About() {
  return (
    <section className="container section-space page-top">
      <SectionTitle title="من نحن" />
      <div className="row align-items-center g-5">
        <div className="col-lg-6">
          <Reveal>
            <h3 className="fw-bold mb-3">حكاية {SITE.name}</h3>
            <p className="lh-lg text-muted">
              بدأنا من مطبخ البيت بشغف بسيط: نقدم أكل بيتي أصيل بنفس الطعم اللي بنحبه في لمّة العيلة.
              كل طبق بيتحضّر بعناية ومن مكونات طازجة، وبنفس الاهتمام اللي بنقدمه لأهلنا.
            </p>
            <p className="lh-lg text-muted">
              هدفنا إنك تحس إن الأكل جاي من بيتك، وإن كل طلب بيوصلك ساخن وبنفس الجودة في كل مرة.
            </p>
          </Reveal>
        </div>
        <div className="col-lg-6 text-center">
          <Reveal>
            <div className="about-logo">
              <img src={logo} alt={SITE.name} />
            </div>
          </Reveal>
        </div>
      </div>

      <div className="row g-3 mt-5 text-center">
        {stats.map((s, i) => (
          <div className="col-4" key={s.label}>
            <Reveal delay={i * 120}>
              <div className="stat-box">
                <div className="stat-num">{s.num}</div>
                <div className="text-muted small">{s.label}</div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}