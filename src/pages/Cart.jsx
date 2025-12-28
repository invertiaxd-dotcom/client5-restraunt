import PageLayout from "../components/PageLayout";
import { cartData } from "../data/cartData";

export default function Cart() {
  const total = cartData.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <PageLayout title="Your Cart">
      {cartData.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div style={{ display: "grid", gap: "12px", maxWidth: "500px" }}>
            {cartData.map((item) => (
              <div key={item.id} style={itemStyle}>
                <div>
                  <strong>{item.name}</strong>
                  <p style={{ fontSize: "14px" }}>
                    ₹{item.price} × {item.qty}
                  </p>
                </div>
                <div>₹{item.price * item.qty}</div>
              </div>
            ))}
          </div>

          <hr style={{ margin: "24px 0" }} />

          <h3>Total: ₹{total}</h3>

          <a href="/payment" style={checkoutBtn}>
            Proceed to Payment
          </a>
        </>
      )}
    </PageLayout>
  );
}

const itemStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px",
  border: "1px solid #ddd"
};

const checkoutBtn = {
  display: "inline-block",
  marginTop: "16px",
  padding: "12px 18px",
  background: "#111",
  color: "white",
  textDecoration: "none"
};
