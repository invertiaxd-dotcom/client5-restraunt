import PageLayout from "../components/PageLayout";

export default function Login() {
  return (
    <PageLayout title="Login">
      <form
        style={{
          maxWidth: "360px",
          display: "flex",
          flexDirection: "column",
          gap: "14px"
        }}
        onSubmit={(e) => {
          e.preventDefault();
          alert("Login clicked (frontend only)");
        }}
      >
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
          Login
        </button>

        <p style={{ fontSize: "14px" }}>
          New user? <a href="/signup">Sign up</a>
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
