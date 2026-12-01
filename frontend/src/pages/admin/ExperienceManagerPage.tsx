import { CrudManager } from "./CrudManager";

export function ExperienceManagerPage() {
  return (
    <CrudManager
      title="Experience Management"
      path="/api/experience/"
      fields={[
        { name: "company_name", label: "Company" },
        { name: "company_logo", label: "Logo", type: "file" },
        { name: "designation", label: "Designation" },
        { name: "employment_type", label: "Employment type" },
        { name: "start_date", label: "Start date", type: "date" },
        { name: "end_date", label: "End date", type: "date" },
        { name: "is_current", label: "Current role", type: "checkbox" },
        { name: "responsibilities", label: "Responsibilities", type: "textarea" },
        { name: "achievements", label: "Achievements", type: "textarea" },
        { name: "skills_used", label: "Skills used" },
        { name: "display_order", label: "Order", type: "number" },
      ]}
      columns={[{ key: "designation", label: "Role" }, { key: "company_name", label: "Company" }]}
      defaults={{ is_current: false, display_order: 0 }}
    />
  );
}
