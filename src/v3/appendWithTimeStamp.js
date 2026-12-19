import { readRows, writeRows } from "./file.js";
export default async function appendWithTimeStamp(filePath, row) {
  if (!row || typeof row !== "object" || Array.isArray(row)) throw new TypeError("row must be an object");
  const rows = await readRows(filePath);
  const createdRow = { ...row, id: row.id ?? Date.now(), createdAt: row.createdAt ?? new Date().toISOString() };
  rows.push(createdRow);
  await writeRows(filePath, rows);
  return createdRow;
}