import { FormEvent, useState } from "react";
import { submitEnquiry } from "../../../api/public";
import { useSite } from "../../../context/SiteContext";
import { Button } from "../../ui/Button";
import { SectionHeading } from "../../ui/SectionHeading";
import "./ContactSection.css";

export function ContactSection() {
  const site = useSite();
  const profile = site?.profile;
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus("Please fill name, email, subject and message.");
      return;
    }
    try {
      await submitEnquiry(form);
      setStatus("Thanks. Your enquiry has been received.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      return;
    } catch {
      const body = new URLSearchParams({ "form-name": "enquiry", ...form });
      try {
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        });
        if (!response.ok) throw new Error("Netlify form was not accepted.");
        setStatus("Thanks. Your enquiry has been received.");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
        return;
      } catch {
        const email = profile?.email || "resakkiraja125@gmail.com";
        const details = `${form.name}\n${form.email}\n${form.phone}\n\n${form.message}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(details)}`;
        setStatus("Opening your email app so this message can still be sent.");
      }
    }
  }

  const whatsapp = site?.settings.whatsapp_number?.replace(/[^\d]/g, "");

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading kicker="Contact" title="Let’s talk about your next campaign" />
        <div className="grid-2">
          <div className="card contact-card">
            <p><strong>{profile?.full_name}</strong></p>
            <p>{profile?.email}</p>
            <p>{profile?.phone}</p>
            <p>{profile?.location}</p>
            <div className="hero-actions">
              {profile?.email ? <Button href={`mailto:${profile.email}`}>Email</Button> : null}
              {whatsapp ? <Button href={`https://wa.me/${whatsapp}`} variant="ghost">WhatsApp</Button> : null}
            </div>
          </div>
          <form className="card contact-card" onSubmit={onSubmit}>
            <input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <textarea rows={5} placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <Button type="submit">Send enquiry</Button>
            {status ? <p className="muted">{status}</p> : null}
          </form>
        </div>
      </div>
    </section>
  );
}
