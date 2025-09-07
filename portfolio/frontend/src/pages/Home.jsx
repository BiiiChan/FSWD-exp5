import React, { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

export default function Home() {
  const [bio, setBio] = useState(null);

  useEffect(() => {
    apiFetch("/bio")
      .then(setBio)
      .catch(() => {});
  }, []);

  return (
    <div style={{ marginTop: 20 }}>
      <div className="hero card">
        <div className="hero-left">
          <h1 style={{ fontSize: 28 }}>
            Hello, I'm {bio?.name || "Your Name"}
          </h1>
          <p style={{ marginTop: 12 }}>
            {bio?.summary || "A short intro about you..."}
          </p>
          <div style={{ marginTop: 12 }}>
            <strong>{bio?.title}</strong>
          </div>
        </div>
        <div className="hero-right">
          <div style={{ fontWeight: 700 }}>Contact</div>
          <div style={{ marginTop: 8 }}>
            {bio?.contactEmail || "your@email.com"}
          </div>
        </div>
      </div>

      <div className="grid" style={{ marginTop: 18 }}>
        <div className="card">Quick links or highlights</div>
        <div className="card">Latest project: ...</div>
      </div>
    </div>
  );
}
