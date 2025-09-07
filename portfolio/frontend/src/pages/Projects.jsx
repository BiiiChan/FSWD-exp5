import React, { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    apiFetch("/projects")
      .then(setProjects)
      .catch(() => {});
  }, []);
  return (
    <div style={{ marginTop: 20 }}>
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p) => (
          <div key={p._id} className="card">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.repoLink && (
              <a href={p.repoLink} target="_blank" rel="noreferrer">
                Repo
              </a>
            )}
            {p.demoLink && (
              <span style={{ marginLeft: 8 }}>
                {" "}
                |{" "}
                <a href={p.demoLink} target="_blank" rel="noreferrer">
                  Demo
                </a>
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
