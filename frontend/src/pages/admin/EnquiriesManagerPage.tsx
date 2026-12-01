import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { deleteResource, listResource } from "../../api/admin";
import { Button } from "../../components/ui/Button";
import type { Enquiry } from "../../types";

export function EnquiriesManagerPage() {
  const [rows, setRows] = useState<Enquiry[]>([]);
  async function refresh() {
    setRows(await listResource<Enquiry>("/api/enquiries/"));
  }
  useEffect(() => { refresh(); }, []);

  return (
    <div>
      <h1>Contact Enquiries</h1>
      <div className="card table-scroll" style={{ padding: 12 }}>
      <table className="table">
        <thead>
          <tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th></th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.name}</td>
              <td>{row.email}</td>
              <td>{row.subject}{row.is_read ? "" : " · new"}</td>
              <td>{row.message}</td>
              <td className="row-actions">
                <Button variant="ghost" onClick={() => api.post(`/api/enquiries/${row.id}/mark_read/`, {}, true).then(refresh)}>Mark read</Button>
                <Button onClick={() => deleteResource(`/api/enquiries/${row.id}/`).then(refresh)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
