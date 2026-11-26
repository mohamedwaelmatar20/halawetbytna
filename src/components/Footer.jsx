import { Link } from "react-router-dom";
import { SITE } from "../data/siteInfo";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <img src={logo} alt={SITE.name} height="60" className="mb-3" />
            <p className="opacity-75">{SITE.tagline}</p>
            <div className="d-flex gap-3 fs-4">
              <a href={SITE.social.facebook} target="_blank" rel="noreferrer"><i className="bi bi-facebook" /></a>
              <a href={SITE.social.instagram} target="_blank" rel="noreferrer"><i className="bi bi-instagram" /></a>
              <a href={SITE.social.tiktok} target="_blank" rel="noreferrer"><i className="bi bi-tiktok" /></a>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="fw-bold mb-3">روابط سريعة</h6>
            <ul className="list-unstyled d-grid gap-2">
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/menu">المنيو</Link></li>
              <li><Link to="/about">من نحن</Link></li>
              <li><Link to="/contact">تواصل معنا</Link></li>
            </ul>
          </div>
          <div className="col-6 col-lg-5">
            <h6 className="fw-bold mb-3">معلومات التواصل</h6>
            <ul className="list-unstyled d-grid gap-2 opacity-75">
              <li><i className="bi bi-telephone ms-2" />{SITE.phoneDisplay}</li>
              <li><i className="bi bi-envelope ms-2" />{SITE.email}</li>
              <li><i className="bi bi-geo-alt ms-2" />{SITE.address}</li>
              <li><i className="bi bi-clock ms-2" />{SITE.hours}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom text-center py-3 small">
        © {new Date().getFullYear()} {SITE.name} — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}