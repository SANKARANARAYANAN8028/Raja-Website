import { FormEvent, useEffect, useState } from "react";
import { createResource, deleteResource, listResource, toFormData, updateResource } from "../../api/admin";
import { Button } from "../../components/ui/Button";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "date" | "checkbox" | "file" | "select";
  options?: { value: string; label: string }[];
};

type Props = {
  title: string;
  path: string;
  fields: Field[];
  columns: { key: string; label: string }[];
  idKey?: string;
  defaults?: Record<string, unknown>;
};

export function CrudManager({ title, path, fields, columns, idKey = "id", defaults = {} }: Props) {
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>(defaults);
  const [message, setMessage] = useState("");

  async function refresh() {
    const data = await listResource<Record<string, unknown>>(path);
    setRows(Array.isArray(data) ? data : []);
  }

  useEffect(() => {
    refresh().catch((error) => setMessage(String(error)));
  }, [path]);

  function startEdit(row: Record<string, unknown>) {
    setEditing(row);
    setForm({ ...row });
  }

  function startCreate() {
    setEditing(null);
    setForm({ ...defaults });
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const payload = toFormData(form);
    try {
      if (editing) {
        await updateResource(`${path}${editing[idKey]}/`, payload);
      } else {
        await createResource(path, payload);
      }
      setMessage("Saved. Public website will show this after refresh.");
      startCreate();
      await refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Save failed");
    }
  }

  async function remove(id: unknown) {
    await deleteResource(`${path}${id}/`);
    await refresh();
  }

  return (
    <div>
      <h1>{title}</h1>
      <Button onClick={startCreate} variant="ghost">New entry</Button>
      <div className="grid-2" style={{ marginTop: 20, alignItems: "start" }}>
        <form className="admin-form card" style={{ padding: 20 }} onSubmit={onSubmit}>
          {fields.map((field) => (
            <label key={field.name}>
              {field.label}
              {field.type === "textarea" ? (
                <textarea
                  rows={4}
                  value={String(form[field.name] ?? "")}
                  onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                />
              ) : field.type === "checkbox" ? (
                <input
                  type="checkbox"
                  checked={Boolean(form[field.name])}
                  onChange={(e) => setForm({ ...form, [field.name]: e.target.checked })}
                />
              ) : field.type === "file" ? (
                <input type="file" onChange={(e) => setForm({ ...form, [field.name]: e.target.files?.[0] })} />
              ) : field.type === "select" ? (
                <select value={String(form[field.name] ?? "")} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}>
                  <option value="">Select</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || "text"}
                  value={field.type === "file" ? undefined : String(form[field.name] ?? "")}
                  onChange={(e) => setForm({ ...form, [field.name]: field.type === "number" ? Number(e.target.value) : e.target.value })}
                />
              )}
            </label>
          ))}
          <Button type="submit">{editing ? "Update" : "Create"}</Button>
          {message ? <p className="muted">{message}</p> : null}
        </form>
        <div className="card table-scroll" style={{ padding: 12 }}>
          <table className="table">
            <thead>
              <tr>
                {columns.map((col) => <th key={col.key}>{col.label}</th>)}
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={String(row[idKey])}>
                  {columns.map((col) => <td key={col.key}>{String(row[col.key] ?? "")}</td>)}
                  <td className="row-actions">
                    <Button onClick={() => startEdit(row)} variant="ghost">Edit</Button>
                    <Button onClick={() => remove(row[idKey])}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
