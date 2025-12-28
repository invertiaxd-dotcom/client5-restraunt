export default function PageLayout({ title, children }) {
  return (
    <div style={{ padding: "32px" }}>
      <h1>{title}</h1>
      <div style={{ marginTop: "16px" }}>
        {children}
      </div>
    </div>
  );
}
