import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSite } from "../../context/SiteContext";
import "./Navbar.css";

const links = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const site = useSite();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === "/";

  return (
    <header className="navbar">
      {open ? <button className="nav-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} /> : null}
      <div className="container navbar-inner">
        <a href="/#home" className="logo" onClick={() => setOpen(false)}>{site?.settings.logo_text || "ER"}</a>
        <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? "✕" : "☰"}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <a key={link.href} href={onHome ? link.href.replace("/", "") : link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <Link className="admin-link" to="/admin/login" onClick={() => setOpen(false)}>Admin Login</Link>
        </nav>
      </div>
    </header>
  );
}
