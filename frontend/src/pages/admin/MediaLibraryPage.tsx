import { CrudManager } from "./CrudManager";

export function MediaLibraryPage() {
  return (
    <CrudManager
      title="Media Library"
      path="/api/media/"
      fields={[
        { name: "title", label: "Title" },
        { name: "kind", label: "Kind" },
        { name: "alt_text", label: "Alt text" },
        { name: "file", label: "File", type: "file" },
      ]}
      columns={[{ key: "title", label: "Title" }, { key: "kind", label: "Kind" }, { key: "file", label: "File" }]}
      defaults={{ kind: "file" }}
    />
  );
}
