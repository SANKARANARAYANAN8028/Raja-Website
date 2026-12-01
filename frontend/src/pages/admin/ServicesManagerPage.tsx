import { CrudManager } from "./CrudManager";

export function ServicesManagerPage() {
  return (
    <CrudManager
      title="Services Management"
      path="/api/services/"
      fields={[
        { name: "title", label: "Title" },
        { name: "icon", label: "Icon" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "deliverables", label: "Deliverables (one per line)", type: "textarea" },
        { name: "starting_price", label: "Starting price" },
        { name: "is_enabled", label: "Enabled", type: "checkbox" },
        { name: "display_order", label: "Order", type: "number" },
      ]}
      columns={[{ key: "title", label: "Service" }, { key: "starting_price", label: "Price" }, { key: "is_enabled", label: "Enabled" }]}
      defaults={{ is_enabled: true, display_order: 0, icon: "megaphone" }}
    />
  );
}
