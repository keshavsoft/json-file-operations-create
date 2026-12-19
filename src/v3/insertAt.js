import { readRows, writeRows } from "./file.js";
export default async function insertAt(filePath, index, row) {
  if (!Number.isInteger(index) || index < 0) throw new RangeError("index must be a non-negative integer");
  if (!row || typeof row !== "object" || Array.isArray(row)) throw new TypeError("row must be an object");
  const rows = await readRows(filePath);
  if (index > rows.length) throw new RangeError("index exceeds array length");
  const createdRow = { ...row, id: row.id ?? Date.now() };
  rows.splice(index, 0, createdRow);
  await writeRows(filePath, rows);
  return createdRow;
}