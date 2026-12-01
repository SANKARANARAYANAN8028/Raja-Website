import { useMemo } from "react";
import { Button } from "../../ui/Button";
import { Typewriter } from "../../ui/Typewriter";
import { useSite } from "../../../context/SiteContext";
import "./HeroSection.css";

export function HeroSection() {
  const site = useSite();
  const profile = site?.profile;
  const roles = useMemo(
    () => (profile?.designation || "Digital Marketing Specialist").split("|").map((item) => item.trim()),
    [profile?.designation],
  );

  return (
    <section id="home" className="section hero">
      <div className="orb orb-a float" />
      <div className="orb orb-b float" />
      <div className="container hero-grid">
        <div className="hero-copy fade-up">
          <p className="kicker">Digital Marketing Portfolio</p>
          <h1>{profile?.greeting || "Hello, I'm Raja."}</h1>
          <p className="roles"><Typewriter words={roles} /></p>
          <p className="intro">{profile?.tagline}</p>
          <p className="muted">{profile?.short_intro}</p>
          <div className="hero-actions">
            <Button href="#projects">View My Work</Button>
            <Button href="#contact" variant="ghost">Contact Me</Button>
          </div>
          <div className="socials">
            {profile?.social_links.map((link) => (
              <a key={link.id} href={link.url} target="_blank" rel="noreferrer">{link.platform}</a>
            ))}
          </div>
        </div>
        <div className="portrait-wrap fade-up">
          {profile?.photograph ? (
            <img src={profile.photograph} alt={profile.full_name} className="portrait" />
          ) : (
            <div className="portrait placeholder">{site?.settings.logo_text || "ER"}</div>
          )}
        </div>
      </div>
    </section>
  );
}
