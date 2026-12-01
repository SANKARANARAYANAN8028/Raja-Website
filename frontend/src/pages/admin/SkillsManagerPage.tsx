import { useEffect, useState } from "react";
import { listResource } from "../../api/admin";
import { CrudManager } from "./CrudManager";
import type { SkillCategory } from "../../types";

export function SkillsManagerPage() {
  const [categories, setCategories] = useState<SkillCategory[]>([]);
  useEffect(() => {
    listResource<SkillCategory>("/api/skill-categories/").then(setCategories);
  }, []);

  return (
    <div>
      <CrudManager
        title="Skill categories"
        path="/api/skill-categories/"
        fields={[
          { name: "name", label: "Name" },
          { name: "display_order", label: "Order", type: "number" },
        ]}
        columns={[{ key: "name", label: "Name" }, { key: "display_order", label: "Order" }]}
        defaults={{ display_order: 0 }}
      />
      <CrudManager
        title="Skills"
        path="/api/skills/"
        fields={[
          { name: "category", label: "Category ID", type: "select", options: categories.map((c) => ({ value: String(c.id), label: c.name })) },
          { name: "name", label: "Skill" },
          { name: "icon", label: "Icon key" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "proficiency", label: "Proficiency", type: "number" },
          { name: "display_order", label: "Order", type: "number" },
        ]}
        columns={[{ key: "name", label: "Skill" }, { key: "category", label: "Category" }, { key: "proficiency", label: "%" }]}
        defaults={{ proficiency: 70, display_order: 0, icon: "spark" }}
      />
    </div>
  );
}
