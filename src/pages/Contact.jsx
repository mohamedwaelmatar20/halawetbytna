import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { SITE } from "../data/siteInfo";
import { openWhatsApp } from "../utils/whatsapp";

// Validation rules in one place
const validate = ({ name, phone, message }) => {
  const errors = {};
  if (name.trim().length < 3) errors.name = "من فضلك اكتب اسمك (٣ حروف على الأقل)";
  if (!/^01[0125]\d{8}$/.test(phone.trim())) errors.phone = "اكتب رقم موبايل مصري صحيح (مثال: 01012345678)";
  if (message.trim().length < 10) errors.message = "الرسالة قصيرة جدًا (١٠ حروف على الأقل)";
  return errors;
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    openWhatsApp(`مرحبًا ${SITE.name} 👋\nالاسم: ${form.name}\nالموبايل: ${form.phone}\nالرسالة: ${form.message}`);
    setForm({ name: "", phone: "", message: "" });
    setSent(true);
  };

  const field = (name, label, props = {}) => (
    <div className="mb-3">
      <label className="form-label fw-bold">{label}</label>
      {props.as === "textarea" ? (
        <textarea name={name} rows="4" value={form[name]} onChange={handleChange}
          className={`form-control ${errors[name] ? "is-invalid" : ""}`} />
      ) : (
        <input name={name} type={props.type || "text"} value={form[name]} onChange={handleChange}
          className={`form-control ${errors[name] ? "is-invalid" : ""}`} />
      )}
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <section className="container section-space page-top">
      <SectionTitle title="تواصل معنا" subtitle="يسعدنا استقبال طلباتك واستفساراتك" />
      <div className="row g-4">
        <div className="col-lg-6">
          <form className="contact-card" onSubmit={handleSubmit} noValidate>
            {field("name", "الاسم")}
            {field("phone", "رقم الموبايل", { type: "tel" })}
            {field("message", "رسالتك", { as: "textarea" })}
            <button className="btn btn-whatsapp w-100 btn-lg" type="submit">
              <i className="bi bi-whatsapp ms-1" /> إرسال عبر واتساب
            </button>
            {sent && <div className="alert alert-success mt-3 mb-0">تم فتح واتساب لإرسال رسالتك 🎉</div>}
          </form>
        </div>

        <div className="col-lg-6">
          <div className="contact-card mb-4">
            <ul className="list-unstyled d-grid gap-3 m-0">
              <li><i className="bi bi-telephone-fill ms-2" />{SITE.phoneDisplay}</li>
              <li><i className="bi bi-envelope-fill ms-2" />{SITE.email}</li>
              <li><i className="bi bi-geo-alt-fill ms-2" />{SITE.address}</li>
              <li><i className="bi bi-clock-fill ms-2" />{SITE.hours}</li>
            </ul>
            <div className="d-flex gap-3 fs-3 mt-3 social-row">
              <a href={SITE.social.facebook} target="_blank" rel="noreferrer"><i className="bi bi-facebook" /></a>
              <a href={SITE.social.instagram} target="_blank" rel="noreferrer"><i className="bi bi-instagram" /></a>
              <a href={SITE.social.tiktok} target="_blank" rel="noreferrer"><i className="bi bi-tiktok" /></a>
            </div>
          </div>
          <div className="map-wrap">
            <iframe title="الموقع على الخريطة" src={SITE.mapEmbed} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}