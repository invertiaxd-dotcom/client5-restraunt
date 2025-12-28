import PageLayout from "../components/PageLayout";
import { galleryData } from "../data/galleryData";

export default function Gallery() {
  return (
    <PageLayout title="Gallery">
      <div style={gridStyle}>
        {galleryData.map((item) => (
          <div key={item.id} style={cardStyle}>
            <div style={imagePlaceholder}>
              Image
            </div>
            <p style={{ marginTop: "8px" }}>{item.title}</p>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
  gap: "16px"
};

const cardStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "center"
};

const imagePlaceholder = {
  height: "100px",
  background: "#eee",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "14px",
  color: "#666"
};
