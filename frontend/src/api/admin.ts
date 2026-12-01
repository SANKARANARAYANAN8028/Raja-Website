import { api } from "./client";

export function listResource<T>(path: string) {
  return api.get<T[]>(path, true);
}

export function getResource<T>(path: string) {
  return api.get<T>(path, true);
}

export function createResource<T>(path: string, body: unknown) {
  return api.post<T>(path, body, true);
}

export function updateResource<T>(path: string, body: unknown) {
  return api.patch<T>(path, body, true);
}

export function deleteResource(path: string) {
  return api.delete(path, true);
}

export function toFormData(values: Record<string, unknown>) {
  const data = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    if (value instanceof File) data.append(key, value);
    else if (typeof value === "boolean") data.append(key, value ? "true" : "false");
    else data.append(key, String(value));
  });
  return data;
}
