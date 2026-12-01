import { FormEvent, useEffect, useState } from "react";
import { createResource, deleteResource, listResource, toFormData, updateResource } from "../../api/admin";
import { Button } from "../../components/ui/Button";
import type { Project, ProjectLink, ProjectMedia } from "../../types";

const empty = {
  title: "",
  short_description: "",
  detailed_description: "",
  objective: "",
  client_name: "",
  challenges: "",
  strategy: "",
  results: "",
  category: "",
  tools: "",
  completed_on: "",
  is_featured: false,
  is_published: true,
  display_order: 0,
};

export function ProjectsManagerPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<Record<string, unknown>>(empty);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [media, setMedia] = useState<ProjectMedia[]>([]);
  const [links, setLinks] = useState<ProjectLink[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [kind, setKind] = useState("image");
  const [caption, setCaption] = useState("");
  const [link, setLink] = useState({ label: "", url: "" });
  const [message, setMessage] = useState("");

  async function refresh() {
    setProjects(await listResource<Project>("/api/projects/"));
  }
  useEffect(() => { refresh(); }, []);

  async function save(event: FormEvent) {
    event.preventDefault();
    const payload = toFormData(form);
    const saved = editingSlug
      ? await updateResource<Project>(`/api/projects/${editingSlug}/`, payload)
      : await createResource<Project>("/api/projects/", payload);
    setEditingSlug(saved.slug);
    setMessage("Project saved. Upload media below.");
    await refresh();
  }

  async function loadProject(project: Project) {
    const detail = await (await fetch(`/api/projects/${project.slug}/`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("er_access")}` },
    })).json() as Project;
    setEditingSlug(detail.slug);
    setForm({ ...detail, cover_image: undefined });
    setMedia(detail.media || []);
    setLinks(detail.links || []);
  }

  async function uploadMedia(event: FormEvent) {
    event.preventDefault();
    if (!editingSlug || !file) return;
    const project = projects.find((item) => item.slug === editingSlug);
    const payload = toFormData({ project: project?.id, kind, caption, file, display_order: media.length });
    await createResource("/api/project-media/", payload);
    const detail = await (await fetch(`/api/projects/${editingSlug}/`)).json() as Project;
    setMedia(detail.media || []);
    setFile(null);
  }

  async function addLink(event: FormEvent) {
    event.preventDefault();
    const project = projects.find((item) => item.slug === editingSlug);
    if (!project) return;
    await createResource("/api/project-links/", { ...link, project: project.id, display_order: links.length });
    const detail = await (await fetch(`/api/projects/${editingSlug}/`)).json() as Project;
    setLinks(detail.links || []);
    setLink({ label: "", url: "" });
  }

  return (
    <div>
      <h1>Projects Management</h1>
      <p className="muted">Add a project, then attach images, videos, PDFs and links. Each project keeps its own gallery.</p>
      <div className="grid-2" style={{ alignItems: "start" }}>
        <form className="admin-form card" style={{ padding: 20 }} onSubmit={save}>
          {Object.keys(empty).filter((key) => key !== "is_featured" && key !== "is_published").map((key) => (
            <label key={key}>
              {key}
              {["short_description", "detailed_description", "objective", "challenges", "strategy", "results"].includes(key) ? (
                <textarea rows={3} value={String(form[key] ?? "")} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              ) : (
                <input type={key === "completed_on" ? "date" : key === "display_order" ? "number" : "text"} value={String(form[key] ?? "")} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              )}
            </label>
          ))}
          <label>Cover image <input type="file" onChange={(e) => setForm({ ...form, cover_image: e.target.files?.[0] })} /></label>
          <label><input type="checkbox" checked={Boolean(form.is_featured)} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /> Featured</label>
          <label><input type="checkbox" checked={Boolean(form.is_published)} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} /> Published</label>
          <Button type="submit">{editingSlug ? "Update project" : "Save / Publish"}</Button>
          {message ? <p>{message}</p> : null}
        </form>
        <div>
          <div className="card" style={{ padding: 12 }}>
            {projects.map((project) => (
              <p key={project.id}>
                {project.title} {project.is_published ? "" : "(draft)"}
                <span className="row-actions">
                  <Button variant="ghost" onClick={() => loadProject(project)}>Edit</Button>
                  <Button onClick={() => deleteResource(`/api/projects/${project.slug}/`).then(refresh)}>Delete</Button>
                </span>
              </p>
            ))}
          </div>
          {editingSlug ? (
            <div className="card" style={{ padding: 16, marginTop: 16 }}>
              <h3>Project media</h3>
              <form className="admin-form" onSubmit={uploadMedia}>
                <select value={kind} onChange={(e) => setKind(e.target.value)}>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                  <option value="document">Document</option>
                </select>
                <input placeholder="Caption" value={caption} onChange={(e) => setCaption(e.target.value)} />
                <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                <Button type="submit">Upload file</Button>
              </form>
              {media.map((item) => (
                <p key={item.id}>{item.kind}: {item.caption || item.file} <button onClick={() => deleteResource(`/api/project-media/${item.id}/`).then(() => setMedia(media.filter((row) => row.id !== item.id)))}>Remove</button></p>
              ))}
              <h3>External links</h3>
              <form className="admin-form" onSubmit={addLink}>
                <input placeholder="Label" value={link.label} onChange={(e) => setLink({ ...link, label: e.target.value })} />
                <input placeholder="https://" value={link.url} onChange={(e) => setLink({ ...link, url: e.target.value })} />
                <Button type="submit">Add link</Button>
              </form>
              {links.map((item) => <p key={item.id}>{item.label}</p>)}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
