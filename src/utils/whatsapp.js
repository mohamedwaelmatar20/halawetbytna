import { SITE } from "../data/siteInfo";

// Opens WhatsApp with a ready-made message
export const openWhatsApp = (message) => {
  const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

// Message for ONE product
export const productMessage = (product) =>
  `مرحبًا ${SITE.name} 👋\nأرغب في طلب:\n• ${product.name}\nالسعر: ${product.price} جنيه`;

// Message for the WHOLE cart (full invoice)
export const cartMessage = (items, total) => {
  const lines = items.map(
    (i) => `• ${i.name} × ${i.qty} = ${i.price * i.qty} جنيه`
  );
  return `مرحبًا ${SITE.name} 👋\nأرغب في تأكيد الطلب التالي:\n\n${lines.join("\n")}\n\n*الإجمالي: ${total} جنيه*`;
};