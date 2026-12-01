import { useState } from "react";
import { NavLink, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./admin.css";

const items = [
  ["/admin", "Admin Dashboard"],
  ["/admin/profile", "Profile Management"],
  ["/admin/skills", "Skills Management"],
  ["/admin/projects", "Projects Management"],
  ["/admin/services", "Services Management"],
  ["/admin/experience", "Experience Management"],
  ["/admin/education", "Education Management"],
  ["/admin/certifications", "Certifications Management"],
  ["/admin/custom-sections", "Custom Sections"],
  ["/admin/media", "Media Library"],
  ["/admin/enquiries", "Contact Enquiries"],
  ["/admin/settings", "Website Settings"],
  ["/admin/security", "Admin & Security"],
];

export function AdminLayout() {
  const { user, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  if (loading) return <div className="loading-screen">Checking session…</div>;
  if (!user) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin-shell">
      <div className="admin-topbar">
        <button className="admin-menu-btn" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen}>
          {menuOpen ? "Close menu" : "Admin menu"}
        </button>
        <strong>ER Admin</strong>
      </div>
      <aside className={menuOpen ? "admin-sidebar open" : "admin-sidebar"}>
        <strong className="sidebar-title">ER Admin</strong>
        {items.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/admin"} onClick={() => setMenuOpen(false)}>
            {label}
          </NavLink>
        ))}
        <button onClick={logout}>Secure logout</button>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
