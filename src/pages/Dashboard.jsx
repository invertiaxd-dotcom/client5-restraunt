import PageLayout from "../components/PageLayout";

export default function Dashboard() {
  return (
    <PageLayout title="User Dashboard">
      <div style={{ maxWidth: "600px", display: "grid", gap: "20px" }}>
        
        {/* Order Status */}
        <section style={cardStyle}>
          <h3>Current Order</h3>
          <p><strong>Status:</strong> Preparing 🍳</p>
          <p><strong>Estimated Time:</strong> 20 minutes</p>
        </section>

        {/* Special Instructions */}
        <section style={cardStyle}>
          <h3>Special Instructions</h3>
          <textarea
            placeholder="bhaiya teekha banaiye 🌶️"
            rows="3"
            style={textareaStyle}
          />
          <p style={{ fontSize: "13px", color: "#666" }}>
            Instructions are sent with your order.
          </p>
        </section>

        {/* Quick Actions */}
        <section style={cardStyle}>
          <h3>Quick Actions</h3>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="/menu" style={linkBtn}>Order More</a>
            <a href="/track" style={linkBtn}>Track Order</a>
            <a href="/bill" style={linkBtn}>View Bill</a>
          </div>
        </section>

      </div>
    </PageLayout>
  );
}

const cardStyle = {
  padding: "16px",
  border: "1px solid #ddd",
  borderRadius: "4px"
};

const textareaStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "8px",
  fontSize: "14px"
};

const linkBtn = {
  padding: "10px 14px",
  border: "1px solid #111",
  textDecoration: "none",
  color: "#111",
  fontSize: "14px"
};
