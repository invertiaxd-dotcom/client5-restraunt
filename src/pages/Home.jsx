import PageLayout from "../components/PageLayout";

export default function Home() {
  return (
    <PageLayout title="Welcome to Our Restaurant">
      <section style={{ maxWidth: "600px" }}>
        <p>
          Enjoy freshly prepared meals, curated menus, and seamless online
          ordering.
        </p>

        <div style={{ marginTop: "24px", display: "flex", gap: "16px" }}>
          <a href="/menu" style={primaryBtn}>
            View Menu
          </a>

          <a href="/login" style={secondaryBtn}>
            Login
          </a>
        </div>
      </section>
    </PageLayout>
  );
}

const primaryBtn = {
  padding: "12px 18px",
  background: "#111",
  color: "white",
  textDecoration: "none"
};

const secondaryBtn = {
  padding: "12px 18px",
  border: "1px solid #111",
  color: "#111",
  textDecoration: "none"
};
