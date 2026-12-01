import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProject } from "../../api/public";
import { Footer } from "../../components/layout/Footer";
import { Navbar } from "../../components/layout/Navbar";
import type { Project } from "../../types";
import "./ProjectDetailPage.css";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) return;
    fetchProject(slug).then(setProject).catch(() => setError("Project not found."));
  }, [slug]);

  return (
    <>
      <Navbar />
      <div className="nav-offset" />
      <main className="section">
        <div className="container project-detail">
          <Link to="/#projects">← Back to projects</Link>
          {error ? <p>{error}</p> : null}
          {project ? (
            <>
              <p className="kicker">{project.category}</p>
              <h1>{project.title}</h1>
              {project.cover_image ? <img className="hero-cover" src={project.cover_image} alt={project.title} /> : null}
              <div className="detail-grid">
                <section>
                  <h2>Overview</h2>
                  <p>{project.detailed_description || project.short_description}</p>
                  <h2>Objective</h2>
                  <p>{project.objective}</p>
                  <h2>Challenges</h2>
                  <p>{project.challenges}</p>
                  <h2>Strategy & execution</h2>
                  <p>{project.strategy}</p>
                  <h2>Results</h2>
                  <p>{project.results}</p>
                </section>
                <aside className="card meta">
                  <p><strong>Client</strong><br />{project.client_name || "—"}</p>
                  <p><strong>Tools</strong><br />{project.tools}</p>
                  <p><strong>Completed</strong><br />{project.completed_on || "—"}</p>
                  {project.links?.map((link) => (
                    <p key={link.id}><a href={link.url} target="_blank" rel="noreferrer">{link.label}</a></p>
                  ))}
                </aside>
              </div>
              <h2>Gallery & files</h2>
              <div className="media-grid">
                {project.media?.map((item) => (
                  <div key={item.id} className="card media-item">
                    {item.kind === "image" ? <img src={item.file} alt={item.caption} /> : null}
                    {item.kind === "video" ? <video src={item.file} controls /> : null}
                    {item.kind === "document" ? <a href={item.file} target="_blank" rel="noreferrer">Download {item.caption || "document"}</a> : null}
                    {item.caption ? <p>{item.caption}</p> : null}
                  </div>
                ))}
              </div>
            </>
          ) : !error ? <p>Loading…</p> : null}
        </div>
      </main>
      <Footer />
    </>
  );
}
