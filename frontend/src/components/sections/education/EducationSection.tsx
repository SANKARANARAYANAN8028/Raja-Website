import { SectionHeading } from "../../ui/SectionHeading";
import { useSite } from "../../../context/SiteContext";
import "./EducationSection.css";

export function EducationSection() {
  const site = useSite();
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading kicker="Education" title="Academic qualifications" />
        <div className="grid-3">
          {site?.education.map((item) => (
            <article key={item.id} className="card edu-card">
              <h3>{item.qualification}</h3>
              <p>{item.institution_name}</p>
              <p className="muted">{[item.department, item.start_year, item.graduation_year].filter(Boolean).join(" · ")}</p>
              {item.grade ? <p>Grade: {item.grade}</p> : null}
              {item.achievements ? <p className="muted">{item.achievements}</p> : null}
            </article>
          ))}
        </div>
        <h3 className="certs-title">Certifications</h3>
        <div className="grid-3">
          {site?.certifications.map((item) => (
            <article key={item.id} className="card edu-card">
              <h3>{item.title}</h3>
              <p className="muted">{item.issuer} {item.year ? `· ${item.year}` : ""}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
