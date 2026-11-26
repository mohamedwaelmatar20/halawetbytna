import { useCart } from "../context/CartContext";
import { openWhatsApp, productMessage } from "../utils/whatsapp";

export default function ProductCard({ product }) {
  const { add } = useCart();

  return (
    <div className="card product-card h-100">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="price-tag">{product.price} ج.م</span>
      </div>
      <div className="card-body d-flex flex-column">
        <h3 className="h6 fw-bold">{product.name}</h3>
        <p className="small text-muted flex-grow-1">{product.desc}</p>
        <div className="d-grid gap-2">
          <button className="btn btn-brand" onClick={() => add(product.id)}>
            <i className="bi bi-bag-plus ms-1" /> أضف للسلة
          </button>
          <button className="btn btn-whatsapp" onClick={() => openWhatsApp(productMessage(product))}>
            <i className="bi bi-whatsapp ms-1" /> اطلب عبر واتساب
          </button>
        </div>
      </div>
    </div>
  );
}