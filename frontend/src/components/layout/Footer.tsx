import { useSite } from "../../context/SiteContext";
import "./Footer.css";

export function Footer() {
  const site = useSite();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <strong>{site?.settings.site_name || "Esakki Raja"}</strong>
        <p>{site?.settings.footer_note}</p>
        <small>© {new Date().getFullYear()} · All content is managed from the admin dashboard.</small>
      </div>
    </footer>
  );
}
