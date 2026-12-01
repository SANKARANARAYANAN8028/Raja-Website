import { CrudManager } from "./CrudManager";

export function CertificationsManagerPage() {
  return (
    <CrudManager
      title="Certifications Management"
      path="/api/certifications/"
      fields={[
        { name: "title", label: "Title" },
        { name: "issuer", label: "Issuer" },
        { name: "year", label: "Year" },
        { name: "document", label: "Document", type: "file" },
        { name: "display_order", label: "Order", type: "number" },
      ]}
      columns={[{ key: "title", label: "Title" }, { key: "issuer", label: "Issuer" }]}
      defaults={{ display_order: 0 }}
    />
  );
}
