export function cleanQueryParams<T extends object>(
  params: T,
): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) continue;
      clean[key] = trimmed;
    } else if (typeof value === "number" || typeof value === "boolean") {
      clean[key] = value;
    }
  }
  return clean;
}
