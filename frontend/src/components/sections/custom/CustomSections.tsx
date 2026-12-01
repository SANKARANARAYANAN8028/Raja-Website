import { SectionHeading } from "../../ui/SectionHeading";
import { useSite } from "../../../context/SiteContext";
import "./CustomSections.css";

export function CustomSections() {
  const sections = useSite()?.custom_sections || [];
  return (
    <>
      {sections.map((section) => (
        <section id={section.slug} key={section.id} className="section">
          <div className="container">
            <SectionHeading kicker="More" title={section.title} text={section.description} />
            <div className="grid-3">
              {section.items.map((item) => (
                <article key={item.id} className="card custom-card">
                  {item.image ? <img src={item.image} alt={item.title} /> : null}
                  <h3>{item.title}</h3>
                  <p>{item.content}</p>
                  {item.link_url ? <a href={item.link_url}>Open link</a> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
