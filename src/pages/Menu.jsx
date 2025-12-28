import { useState } from "react";
import PageLayout from "../components/PageLayout";
import { menuData } from "../data/menuData";

export default function Menu() {
  const [search, setSearch] = useState("");

  const filteredMenu = menuData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Menu">
      <input
        type="text"
        placeholder="Search dishes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchStyle}
      />

      <div style={{ marginTop: "24px", display: "grid", gap: "16px" }}>
        {filteredMenu.length === 0 && <p>No dishes found.</p>}

        {filteredMenu.map((item) => (
          <div key={item.id} style={cardStyle}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <small>{item.category}</small>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}

const searchStyle = {
  padding: "10px",
  width: "100%",
  maxWidth: "400px",
  fontSize: "16px"
};

const cardStyle = {
  padding: "16px",
  border: "1px solid #ddd",
  borderRadius: "4px"
};
