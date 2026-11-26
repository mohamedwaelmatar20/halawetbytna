import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { SITE } from "../data/siteInfo";
import logo from "../assets/logo.png";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/menu", label: "المنيو" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count, openCart } = useCart();

  return (
    <nav className="navbar navbar-expand-lg site-nav sticky-top">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2" onClick={() => setOpen(false)}>
          <img src={logo} alt={SITE.name} height="46" />
          <span className="brand-name">{SITE.name}</span>
        </Link>

        <div className="d-flex align-items-center gap-2 order-lg-3">
          <button className="btn cart-btn position-relative" onClick={openCart} aria-label="السلة">
            <i className="bi bi-bag-heart-fill fs-5" />
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>
          <button className="navbar-toggler border-0" onClick={() => setOpen(!open)} aria-label="القائمة">
            <i className="bi bi-list fs-1" />
          </button>
        </div>

        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto gap-lg-3">
            {links.map((l) => (
              <li className="nav-item" key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}