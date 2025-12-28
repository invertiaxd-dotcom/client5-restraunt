import PageLayout from "../components/PageLayout";
import { cartData } from "../data/cartData";

export default function Bill() {
  const total = cartData.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const orderId = "ORD" + Math.floor(Math.random() * 100000);

  return (
    <PageLayout title="Bill / Receipt">
      <div style={{ maxWidth: "480px" }}>
        <p><strong>Order ID:</strong> {orderId}</p>
        <p><strong>Status:</strong> Payment Successful</p>

        <hr style={{ margin: "16px 0" }} />

        <h3>Order Details</h3>

        <div style={{ display: "grid", gap: "8px", marginTop: "12px" }}>
          {cartData.map((item) => (
            <div key={item.id} style={rowStyle}>
              <span>
                {item.name} × {item.qty}
              </span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
        </div>

        <hr style={{ margin: "16px 0" }} />

        <h3>Total Paid: ₹{total}</h3>

        <button
          style={printBtn}
          onClick={() => window.print()}
        >
          Download / Print Bill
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

const printBtn = {
  marginTop: "20px",
  padding: "12px",
  fontSize: "16px",
  cursor: "pointer"
};
