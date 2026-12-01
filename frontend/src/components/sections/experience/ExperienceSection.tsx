import { SectionHeading } from "../../ui/SectionHeading";
import { useSite } from "../../../context/SiteContext";
import "./ExperienceSection.css";

export function ExperienceSection() {
  const items = useSite()?.experience || [];
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading kicker="Experience" title="Internships and professional work" />
        <div className="timeline">
          {items.map((item) => (
            <article key={item.id} className="card timeline-card">
              <p className="kicker">{item.employment_type}</p>
              <h3>{item.designation}</h3>
              <strong>{item.company_name}</strong>
              <p className="muted">
                {item.start_date} — {item.is_current ? "Present" : item.end_date || ""}
              </p>
              <p>{item.responsibilities}</p>
              {item.achievements ? <p className="muted">{item.achievements}</p> : null}
              <p className="muted">Skills: {item.skills_used}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
