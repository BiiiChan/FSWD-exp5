import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUser, logout, isAdmin } from "../utils/auth";

export default function NavBar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="container">
      <div className="nav">
        <div className="logo">
          <div className="dot">B</div>
          <div>
            <div>Bibina</div>
            <small style={{ fontWeight: 400 }}>Portfolio</small>
          </div>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/contact">Contact</Link>
          {user ? (
            <>
              {isAdmin() && <Link to="/admin">Dashboard</Link>}
              <a onClick={handleLogout} style={{ cursor: "pointer" }}>
                Logout
              </a>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
