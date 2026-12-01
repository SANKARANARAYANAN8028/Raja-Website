import { Icon } from "../../ui/Icon";
import { SectionHeading } from "../../ui/SectionHeading";
import { useSite } from "../../../context/SiteContext";
import "./SkillsSection.css";

export function SkillsSection() {
  const categories = useSite()?.skill_categories || [];
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading kicker="Skills" title="Capabilities across marketing and technology" text="Categories and proficiency can be updated from Skills Management without touching code." />
        <div className="skill-groups">
          {categories.map((category) => (
            <div key={category.id} className="card skill-group">
              <h3>{category.name}</h3>
              <div className="skill-list">
                {category.skills.map((skill) => (
                  <article key={skill.id} className="skill-card">
                    <div className="skill-icon"><Icon name={skill.icon} /></div>
                    <div>
                      <strong>{skill.name}</strong>
                      <p>{skill.description}</p>
                      <div className="bar"><span style={{ width: `${skill.proficiency}%` }} /></div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
