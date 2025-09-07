import React, { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

export default function AdminDashboard() {
  const [bio, setBio] = useState({
    name: "",
    title: "",
    summary: "",
    contactEmail: "",
  });
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [projForm, setProjForm] = useState({
    title: "",
    description: "",
    repoLink: "",
    demoLink: "",
    tags: "",
  });
  const [skillForm, setSkillForm] = useState({ name: "", level: "" });

  const loadAll = async () => {
    try {
      const [bioData, projs, sks] = await Promise.all([
        apiFetch("/bio"),
        apiFetch("/projects"),
        apiFetch("/skills"),
      ]);
      setBio(bioData || { name: "", title: "", summary: "", contactEmail: "" });
      setProjects(projs || []);
      setSkills(sks || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const saveBio = async () => {
    await apiFetch("/bio", { method: "POST", body: JSON.stringify(bio) });
    alert("Saved bio");
    loadAll();
  };

  const createProject = async () => {
    const payload = {
      ...projForm,
      tags: projForm.tags
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    await apiFetch("/projects", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    setProjForm({
      title: "",
      description: "",
      repoLink: "",
      demoLink: "",
      tags: "",
    });
    loadAll();
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Delete project?")) return;
    await apiFetch(`/projects/${id}`, { method: "DELETE" });
    loadAll();
  };

  const createSkill = async () => {
    await apiFetch("/skills", {
      method: "POST",
      body: JSON.stringify(skillForm),
    });
    setSkillForm({ name: "", level: "" });
    loadAll();
  };

  const deleteSkill = async (id) => {
    if (!window.confirm("Delete skill?")) return;
    await apiFetch(`/skills/${id}`, { method: "DELETE" });
    loadAll();
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Admin Dashboard</h2>

      {/* Bio Section */}
      <div className="card" style={{ marginTop: 12 }}>
        <h3>Edit Bio</h3>
        <div className="form">
          <input
            className="input"
            placeholder="Name"
            value={bio.name || ""}
            onChange={(e) => setBio({ ...bio, name: e.target.value })}
          />
          <input
            className="input"
            placeholder="Title"
            value={bio.title || ""}
            onChange={(e) => setBio({ ...bio, title: e.target.value })}
          />
          <textarea
            className="input"
            placeholder="Summary"
            value={bio.summary || ""}
            onChange={(e) => setBio({ ...bio, summary: e.target.value })}
            rows="4"
          />
          <input
            className="input"
            placeholder="Contact Email"
            value={bio.contactEmail || ""}
            onChange={(e) => setBio({ ...bio, contactEmail: e.target.value })}
          />
          <button onClick={saveBio}>Save Bio</button>
        </div>
      </div>

      {/* Projects Section */}
      <div className="card" style={{ marginTop: 12 }}>
        <h3>Projects</h3>
        <div className="form">
          <input
            className="input"
            placeholder="Title"
            value={projForm.title}
            onChange={(e) =>
              setProjForm({ ...projForm, title: e.target.value })
            }
          />
          <textarea
            className="input"
            placeholder="Description"
            value={projForm.description}
            onChange={(e) =>
              setProjForm({ ...projForm, description: e.target.value })
            }
          />
          <input
            className="input"
            placeholder="Repo link"
            value={projForm.repoLink}
            onChange={(e) =>
              setProjForm({ ...projForm, repoLink: e.target.value })
            }
          />
          <input
            className="input"
            placeholder="Demo link"
            value={projForm.demoLink}
            onChange={(e) =>
              setProjForm({ ...projForm, demoLink: e.target.value })
            }
          />
          <input
            className="input"
            placeholder="Tags (comma separated)"
            value={projForm.tags}
            onChange={(e) => setProjForm({ ...projForm, tags: e.target.value })}
          />
          <button onClick={createProject}>Add Project</button>
        </div>

        {/* Display Projects */}
        <div style={{ marginTop: 12 }}>
          {projects.map((p) => (
            <div className="card" key={p._id} style={{ marginTop: 8 }}>
              <strong>{p.title}</strong>
              <div style={{ marginTop: 6 }}>{p.description}</div>
              <div style={{ marginTop: 6 }}>
                <button onClick={() => deleteProject(p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="card" style={{ marginTop: 12 }}>
        <h3>Skills</h3>
        <div className="form">
          <input
            className="input"
            placeholder="Name"
            value={skillForm.name}
            onChange={(e) =>
              setSkillForm({ ...skillForm, name: e.target.value })
            }
          />
          <input
            className="input"
            placeholder="Level"
            value={skillForm.level}
            onChange={(e) =>
              setSkillForm({ ...skillForm, level: e.target.value })
            }
          />
          <button onClick={createSkill}>Add Skill</button>
        </div>

        {/* Display Skills */}
        <div style={{ marginTop: 12 }}>
          {skills.map((s) => (
            <div className="card" key={s._id} style={{ marginTop: 8 }}>
              <strong>{s.name}</strong>
              <div>{s.level}</div>
              <div style={{ marginTop: 6 }}>
                <button onClick={() => deleteSkill(s._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
