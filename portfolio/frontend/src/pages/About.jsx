import React, { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

export default function About() {
  const [bio, setBio] = useState(null);
  useEffect(() => {
    apiFetch("/bio")
      .then(setBio)
      .catch(() => {});
  }, []);
  return (
    <div style={{ marginTop: 20 }}>
      <div className="card">
        <h2>About</h2>
        <p style={{ marginTop: 10 }}>
          {bio?.summary || "Write about yourself..."}
        </p>
      </div>
    </div>
  );
}
