import { FormEvent, useEffect, useState } from "react";
import { api } from "../../api/client";
import { updateResource } from "../../api/admin";
import { Button } from "../../components/ui/Button";
import type { SiteSettings } from "../../types";

export function SettingsManagerPage() {
  const [form, setForm] = useState<Partial<SiteSettings>>({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get<SiteSettings>("/api/settings/current/").then(setForm);
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!form.id) return;
    await updateResource(`/api/settings/${form.id}/`, form);
    if (form.accent_color) document.documentElement.style.setProperty("--accent", form.accent_color);
    setMessage("Settings saved.");
  }

  return (
    <form className="admin-form" onSubmit={save}>
      <h1>Website Settings</h1>
      {["site_name", "logo_text", "accent_color", "theme", "footer_note", "whatsapp_number", "seo_title", "seo_description"].map((name) => (
        <label key={name}>
          {name}
          <input value={String(form[name as keyof SiteSettings] ?? "")} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
        </label>
      ))}
      <Button type="submit">Save settings</Button>
      {message ? <p>{message}</p> : null}
    </form>
  );
}
