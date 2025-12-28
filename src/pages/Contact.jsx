import PageLayout from "../components/PageLayout";

export default function Contact() {
  return (
    <PageLayout title="Contact Us">
      <form
        style={{
          maxWidth: "420px",
          display: "flex",
          flexDirection: "column",
          gap: "14px"
        }}
        onSubmit={(e) => {
          e.preventDefault();
          alert("Message submitted (frontend only)");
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
          Message
          <textarea
            placeholder="Write your message..."
            rows="4"
            required
            style={textareaStyle}
          />
        </label>

        <button type="submit" style={buttonStyle}>
          Send Message
        </button>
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

const textareaStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "4px",
  fontSize: "14px",
  resize: "vertical"
};

const buttonStyle = {
  padding: "10px",
  fontSize: "16px",
  cursor: "pointer"
};
