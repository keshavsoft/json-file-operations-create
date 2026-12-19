import { readRows, writeRows } from "./file.js";
export default async function appendMany(filePath, items) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array");
  const rows = await readRows(filePath);
  const createdRows = items.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new TypeError(`items[${index}] must be an object`);
    return { ...item, id: item.id ?? `${Date.now()}-${index}` };
  });
  rows.push(...createdRows);
  await writeRows(filePath, rows);
  return createdRows;
}