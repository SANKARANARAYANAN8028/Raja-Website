import { useEffect, useState } from "react";
import { listResource } from "../../api/admin";
import { CrudManager } from "./CrudManager";
import type { CustomSection } from "../../types";

export function CustomSectionsManagerPage() {
  const [sections, setSections] = useState<CustomSection[]>([]);
  useEffect(() => {
    listResource<CustomSection>("/api/custom-sections/").then(setSections);
  }, []);

  return (
    <div>
      <CrudManager
        title="Custom sections"
        path="/api/custom-sections/"
        fields={[
          { name: "title", label: "Title" },
          { name: "slug", label: "Slug" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "is_enabled", label: "Enabled", type: "checkbox" },
          { name: "display_order", label: "Order", type: "number" },
        ]}
        columns={[{ key: "title", label: "Title" }, { key: "slug", label: "Slug" }]}
        defaults={{ is_enabled: true, display_order: 0 }}
      />
      <CrudManager
        title="Custom section items"
        path="/api/custom-section-items/"
        fields={[
          { name: "section", label: "Section", type: "select", options: sections.map((s) => ({ value: String(s.id), label: s.title })) },
          { name: "title", label: "Title" },
          { name: "content", label: "Content", type: "textarea" },
          { name: "image", label: "Image", type: "file" },
          { name: "video_url", label: "Video URL" },
          { name: "link_url", label: "Link URL" },
          { name: "display_order", label: "Order", type: "number" },
        ]}
        columns={[{ key: "title", label: "Title" }, { key: "section", label: "Section" }]}
        defaults={{ display_order: 0 }}
      />
    </div>
  );
}
