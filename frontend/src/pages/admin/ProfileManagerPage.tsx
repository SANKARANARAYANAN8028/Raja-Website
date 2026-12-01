import { FormEvent, useEffect, useState } from "react";
import { api } from "../../api/client";
import { createResource, deleteResource, listResource, toFormData, updateResource } from "../../api/admin";
import { Button } from "../../components/ui/Button";
import type { Profile, SocialLink } from "../../types";

export function ProfileManagerPage() {
  const [profile, setProfile] = useState<Partial<Profile>>({});
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [link, setLink] = useState({ platform: "", url: "", display_order: 0 });
  const [message, setMessage] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  async function loadProfile() {
    const data = await api.get<Profile>("/api/profiles/me/");
    setProfile(data);
    setLinks(data.social_links || []);
    setPhotoFile(null);
    setResumeFile(null);
  }

  useEffect(() => {
    loadProfile();
  }, []);

  async function saveProfile(event: FormEvent) {
    event.preventDefault();
    if (!profile.id) return;
    const { social_links: _s, photograph: _p, resume: _r, ...rest } = profile;
    const payload = toFormData({
      ...rest,
      photograph: photoFile || undefined,
      resume: resumeFile || undefined,
    });
    await updateResource(`/api/profiles/${profile.id}/`, payload);
    await loadProfile();
    setMessage("Profile saved.");
  }

  async function removeFile(field: "clear_photograph" | "clear_resume") {
    if (!profile.id) return;
    await updateResource(`/api/profiles/${profile.id}/`, { [field]: true });
    await loadProfile();
    setMessage(field === "clear_photograph" ? "Photograph removed. The site will show initials instead." : "Resume removed.");
  }

  async function addLink(event: FormEvent) {
    event.preventDefault();
    if (!profile.id) return;
    await createResource("/api/social-links/", { ...link, profile: profile.id });
    setLinks(await listResource<SocialLink>("/api/social-links/"));
    setLink({ platform: "", url: "", display_order: 0 });
  }

  return (
    <div>
      <h1>Profile Management</h1>
      <form className="admin-form card" style={{ padding: 20 }} onSubmit={saveProfile}>
        {["full_name", "greeting", "designation", "tagline", "location", "years_of_experience", "email", "phone"].map((name) => (
          <label key={name}>
            {name}
            <input value={String(profile[name as keyof Profile] ?? "")} onChange={(e) => setProfile({ ...profile, [name]: e.target.value })} />
          </label>
        ))}
        {["short_intro", "biography", "career_objectives", "achievements", "interests"].map((name) => (
          <label key={name}>
            {name}
            <textarea rows={4} value={String(profile[name as keyof Profile] ?? "")} onChange={(e) => setProfile({ ...profile, [name]: e.target.value })} />
          </label>
        ))}
        <div>
          <label>Photograph<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} /></label>
          {typeof profile.photograph === "string" && profile.photograph ? (
            <p className="muted">
              Current photo is on the site.
              <button type="button" onClick={() => removeFile("clear_photograph")}>Remove photograph</button>
            </p>
          ) : (
            <p className="muted">No photograph. The public site shows your initials and still works.</p>
          )}
        </div>
        <div>
          <label>Resume<input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResumeFile(e.target.files?.[0] || null)} /></label>
          {typeof profile.resume === "string" && profile.resume ? (
            <p className="muted">
              A resume is attached.
              <button type="button" onClick={() => removeFile("clear_resume")}>Remove resume</button>
            </p>
          ) : (
            <p className="muted">No resume. The Download Resume button stays hidden until you upload one.</p>
          )}
        </div>
        <Button type="submit">Save profile</Button>
        {message ? <p>{message}</p> : null}
      </form>
      <h2>Social links</h2>
      <form className="admin-form" onSubmit={addLink}>
        <input placeholder="Platform" value={link.platform} onChange={(e) => setLink({ ...link, platform: e.target.value })} />
        <input placeholder="URL" value={link.url} onChange={(e) => setLink({ ...link, url: e.target.value })} />
        <Button type="submit">Add link</Button>
      </form>
      {links.filter((item) => !profile.id || item.profile === profile.id || true).map((item) => (
        <p key={item.id}>{item.platform}: {item.url} <button onClick={() => deleteResource(`/api/social-links/${item.id}/`).then(() => setLinks(links.filter((row) => row.id !== item.id)))}>Remove</button></p>
      ))}
    </div>
  );
}
