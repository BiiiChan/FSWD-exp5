import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import { getUser } from "./utils/auth";

function ProtectedRoute({ children }) {
  const user = getUser();
  if (!user) return <Navigate to="/login" />;
  return children;
}

function AdminOnly({ children }) {
  const user = getUser();
  if (!user?.isAdmin) return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <Router>
      <NavBar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminOnly>
                  <AdminDashboard />
                </AdminOnly>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}
