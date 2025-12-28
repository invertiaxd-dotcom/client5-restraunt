import { useState } from "react";
import PageLayout from "../components/PageLayout";

const ADMIN_CODE = "admin123"; // demo passcode

export default function Admin() {
  const [code, setCode] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (code === ADMIN_CODE) {
      setAuthorized(true);
      setError("");
    } else {
      setError("Invalid passcode");
    }
  };

  if (!authorized) {
    return (
      <PageLayout title="Admin Login">
        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: "320px",
            display: "flex",
            flexDirection: "column",
            gap: "12px"
          }}
        >
          <label>
            Admin Passcode
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter passcode"
              style={inputStyle}
              required
            />
          </label>

          <button type="submit" style={buttonStyle}>
            Enter Admin Panel
          </button>

          {error && (
            <p style={{ color: "red", fontSize: "14px" }}>{error}</p>
          )}
        </form>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Admin Panel">
      <div style={{ maxWidth: "600px", display: "grid", gap: "20px" }}>
        
        <section style={cardStyle}>
          <h3>Orders</h3>
          <p>Order #1023 — Preparing</p>
          <p>Order #1024 — Out for delivery</p>
          <p>Order #1025 — Completed</p>
        </section>

        <section style={cardStyle}>
          <h3>Admin Actions</h3>
          <ul>
            <li>Update order status</li>
            <li>View payment details</li>
            <li>Manage menu items</li>
          </ul>
        </section>

      </div>
    </PageLayout>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "4px",
  fontSize: "14px"
};

const buttonStyle = {
  padding: "10px",
  fontSize: "16px",
  cursor: "pointer"
};

const cardStyle = {
  padding: "16px",
  border: "1px solid #ddd",
  borderRadius: "4px"
};
