import { Button } from "../../ui/Button";
import { Icon } from "../../ui/Icon";
import { SectionHeading } from "../../ui/SectionHeading";
import { useSite } from "../../../context/SiteContext";
import "./ServicesSection.css";

export function ServicesSection() {
  const services = useSite()?.services || [];
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading kicker="Services" title="How I can help a brand grow" />
        <div className="grid-3">
          {services.map((service) => (
            <article key={service.id} className="card service-card">
              <div className="skill-icon"><Icon name={service.icon} /></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.deliverables.split("\n").filter(Boolean).map((item) => <li key={item}>{item}</li>)}
              </ul>
              {service.starting_price ? <p className="price">{service.starting_price}</p> : null}
              <Button href="#contact">Enquire</Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
