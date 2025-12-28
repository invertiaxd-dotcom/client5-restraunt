import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "16px",
        padding: "16px 24px",
        background: "#111",
        color: "white",
        alignItems: "center"
      }}
    >
      <span style={{ fontWeight: "bold" }}>🍽️ Restaurant</span>

      <Link style={link} to="/">Home</Link>
      <Link style={link} to="/menu">Menu</Link>
      <Link style={link} to="/gallery">Gallery</Link>
      <Link style={link} to="/contact">Contact</Link>

      <span style={{ marginLeft: "auto" }} />

      <Link style={link} to="/cart">Cart</Link>
      <Link style={link} to="/dashboard">Dashboard</Link>
      <Link style={link} to="/login">Login</Link>
    </nav>
  );
}

const link = {
  color: "white",
  textDecoration: "none"
};
