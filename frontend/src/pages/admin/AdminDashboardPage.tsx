import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api/client";
import type { DashboardStats } from "../../types";
import { Button } from "../../components/ui/Button";

export function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  useEffect(() => {
    api.get<DashboardStats>("/api/dashboard/", true).then(setStats);
  }, []);

  const cards = [
    ["Total Projects", stats?.projects, "/admin/projects"],
    ["Total Skills", stats?.skills, "/admin/skills"],
    ["Total Services", stats?.services, "/admin/services"],
    ["Experience", stats?.experience, "/admin/experience"],
    ["Education", stats?.education, "/admin/education"],
    ["Certifications", stats?.certifications, "/admin/certifications"],
    ["Enquiries", stats?.enquiries, "/admin/enquiries"],
    ["Unread enquiries", stats?.unread_enquiries, "/admin/enquiries"],
  ] as const;

  return (
    <div>
      <h1>Overview</h1>
      <p className="muted">Changes saved here appear on the public website immediately.</p>
      <div className="admin-grid">
        {cards.map(([label, value, href]) => (
          <Link key={label} to={href} className="card stat-card">
            <p className="muted">{label}</p>
            <h2>{value ?? "—"}</h2>
          </Link>
        ))}
      </div>
      <div className="hero-actions" style={{ marginTop: 24 }}>
        <Button to="/admin/projects">Add project</Button>
        <Button to="/admin/enquiries" variant="ghost">Review enquiries</Button>
      </div>
    </div>
  );
}
