import React from "react";

export default function Contact() {
  return (
    <div style={{ marginTop: 20 }}>
      <div className="card">
        <h2>Contact</h2>
        <p>
          Email me at the email in the Home section or use this simple contact
          form:
        </p>
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("This demo does not send emails.");
          }}
        >
          <input className="input" placeholder="Name" />
          <input className="input" placeholder="Email" />
          <textarea className="input" placeholder="Message" rows="4"></textarea>
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}
