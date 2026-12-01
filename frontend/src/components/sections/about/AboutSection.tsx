import { Button } from "../../ui/Button";
import { SectionHeading } from "../../ui/SectionHeading";
import { useSite } from "../../../context/SiteContext";
import "./AboutSection.css";

export function AboutSection() {
  const profile = useSite()?.profile;
  if (!profile) return null;
  const achievements = profile.achievements.split("\n").filter(Boolean);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading kicker="About" title={`Who is ${profile.full_name}?`} text={profile.career_objectives} />
        <div className="grid-2 about-grid">
          <div className="card about-card">
            <p>{profile.biography}</p>
            <ul>
              <li><strong>Designation:</strong> {profile.designation}</li>
              <li><strong>Location:</strong> {profile.location}</li>
              <li><strong>Experience:</strong> {profile.years_of_experience}</li>
              <li><strong>Interests:</strong> {profile.interests}</li>
            </ul>
            <div className="about-actions">
              {profile.resume ? <Button href={profile.resume}>Download Resume</Button> : null}
              {profile.social_links.map((link) => (
                <Button key={link.id} href={link.url} variant="ghost">{link.platform}</Button>
              ))}
            </div>
          </div>
          <div className="card about-card">
            <h3>Highlights</h3>
            <ul className="achievements">
              {achievements.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
