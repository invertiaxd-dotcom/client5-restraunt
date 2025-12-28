import PageLayout from "../components/PageLayout";
import { cartData } from "../data/cartData";

export default function Payment() {
  const total = cartData.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <PageLayout title="Payment">
      <div style={{ maxWidth: "420px" }}>
        <h3>Order Summary</h3>

        <div style={{ marginTop: "12px", display: "grid", gap: "8px" }}>
          {cartData.map((item) => (
            <div key={item.id} style={rowStyle}>
              <span>{item.name}</span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
        </div>

        <hr style={{ margin: "16px 0" }} />

        <h3>Total Amount: ₹{total}</h3>

        <div style={qrBox}>
          QR Code Placeholder
        </div>

        <button
          style={confirmBtn}
          onClick={() => alert("Payment confirmed (frontend only)")}
        >
          Confirm Payment
        </button>
      </div>
    </PageLayout>
  );
}

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "14px"
};

const qrBox = {
  marginTop: "20px",
  height: "160px",
  border: "1px dashed #999",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#666"
};

const confirmBtn = {
  marginTop: "20px",
  padding: "12px",
  fontSize: "16px",
  cursor: "pointer"
};
