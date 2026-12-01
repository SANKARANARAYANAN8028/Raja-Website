import { CrudManager } from "./CrudManager";

export function EducationManagerPage() {
  return (
    <CrudManager
      title="Education Management"
      path="/api/education/"
      fields={[
        { name: "institution_name", label: "Institution" },
        { name: "institution_logo", label: "Logo", type: "file" },
        { name: "qualification", label: "Qualification" },
        { name: "department", label: "Department" },
        { name: "start_year", label: "Start year" },
        { name: "graduation_year", label: "Graduation year" },
        { name: "grade", label: "Grade" },
        { name: "achievements", label: "Achievements", type: "textarea" },
        { name: "document", label: "Document", type: "file" },
        { name: "display_order", label: "Order", type: "number" },
      ]}
      columns={[{ key: "qualification", label: "Qualification" }, { key: "institution_name", label: "Institution" }]}
      defaults={{ display_order: 0 }}
    />
  );
}
