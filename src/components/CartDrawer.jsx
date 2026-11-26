import { useCart } from "../context/CartContext";
import { openWhatsApp, cartMessage } from "../utils/whatsapp";

export default function CartDrawer() {
  const { items, total, add, decrease, remove, clear, isOpen, closeCart } = useCart();

  return (
    <>
      <div className={`drawer-backdrop ${isOpen ? "open" : ""}`} onClick={closeCart} />
      <aside className={`cart-drawer ${isOpen ? "open" : ""}`}>
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="m-0 fw-bold">سلة الطلبات</h5>
          <button className="btn-close" onClick={closeCart} aria-label="إغلاق" />
        </div>

        <div className="flex-grow-1 overflow-auto p-3">
          {items.length === 0 ? (
            <div className="text-center text-muted mt-5">
              <i className="bi bi-bag fs-1" />
              <p className="mt-2">السلة فارغة، ابدأ بإضافة أطباقك المفضلة</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item d-flex gap-3 align-items-center">
                <img src={item.image} alt={item.name} />
                <div className="flex-grow-1">
                  <div className="fw-bold small">{item.name}</div>
                  <div className="text-muted small">{item.price * item.qty} ج.م</div>
                  <div className="qty-box">
                    <button onClick={() => decrease(item.id)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => add(item.id)}>+</button>
                  </div>
                </div>
                <button className="btn btn-sm text-danger" onClick={() => remove(item.id)} aria-label="حذف">
                  <i className="bi bi-trash3" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-3 border-top">
            <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
              <span>الإجمالي</span>
              <span>{total} ج.م</span>
            </div>
            <button className="btn btn-whatsapp w-100 mb-2" onClick={() => openWhatsApp(cartMessage(items, total))}>
              <i className="bi bi-whatsapp ms-1" /> إرسال الطلب عبر واتساب
            </button>
            <button className="btn btn-outline-secondary w-100 btn-sm" onClick={clear}>
              تفريغ السلة
            </button>
          </div>
        )}
      </aside>
    </>
  );
}