import PageLayout from "../components/PageLayout";

export default function Signup() {
  return (
    <PageLayout title="Sign Up">
      <form
        style={{
          maxWidth: "360px",
          display: "flex",
          flexDirection: "column",
          gap: "14px"
        }}
        onSubmit={(e) => {
          e.preventDefault();
          alert("Signup clicked (frontend only)");
        }}
      >
        <label>
          Name
          <input
            type="text"
            placeholder="Your name"
            required
            style={inputStyle}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            placeholder="you@example.com"
            required
            style={inputStyle}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            placeholder="••••••••"
            required
            style={inputStyle}
          />
        </label>

        <button type="submit" style={buttonStyle}>
          Create Account
        </button>

        <p style={{ fontSize: "14px" }}>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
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
