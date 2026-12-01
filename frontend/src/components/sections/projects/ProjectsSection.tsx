import { Link } from "react-router-dom";
import { SectionHeading } from "../../ui/SectionHeading";
import { useSite } from "../../../context/SiteContext";
import "./ProjectsSection.css";

export function ProjectsSection() {
  const projects = useSite()?.projects || [];
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading kicker="Projects" title="Selected work and campaign case studies" />
        <div className="grid-3">
          {projects.map((project) => (
            <article key={project.id} className="card project-card">
              <div className="cover">
                {project.cover_image ? <img src={project.cover_image} alt={project.title} /> : <div className="cover-fallback">{project.category}</div>}
              </div>
              <div className="project-body">
                <p className="kicker">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.short_description}</p>
                <p className="muted">{project.tools}</p>
                <Link to={`/projects/${project.slug}`}>View Details →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
