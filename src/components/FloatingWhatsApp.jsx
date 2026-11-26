import { SITE } from "../data/siteInfo";

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating-wa"
      href={`https://wa.me/${SITE.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
    >
      <i className="bi bi-whatsapp" />
    </a>
  );
}