import React, { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  useEffect(() => {
    apiFetch("/skills")
      .then(setSkills)
      .catch(() => {});
  }, []);
  return (
    <div style={{ marginTop: 20 }}>
      <h2>Skills</h2>
      <div className="grid">
        {skills.map((s) => (
          <div className="card" key={s._id}>
            <h4>{s.name}</h4>
            <div>{s.level}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
