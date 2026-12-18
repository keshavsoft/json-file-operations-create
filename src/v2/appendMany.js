import { readRows, writeRows } from "./file.js";
export default async function appendMany(filePath, items) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array");
  const rows = await readRows(filePath); const added = items.map((item, i) => ({ ...item, id: item.id ?? `${Date.now()}-${i}` }));
  rows.push(...added); await writeRows(filePath, rows); return added;
}
