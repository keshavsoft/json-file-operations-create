import { readRows, writeRows } from "./file.js";
export default async function appendWithTSToken(filePath, row) {
  if (!row || typeof row !== "object" || Array.isArray(row)) throw new TypeError("row must be an object");
  const rows = await readRows(filePath);
  const maxToken = rows.reduce((maximum, item) => {
    const token = Number(item?.tokenNumber);
    return Number.isFinite(token) && token > maximum ? token : maximum;
  }, 0);
  const createdRow = {
    ...row,
    id: row.id ?? Date.now(),
    createdAt: row.createdAt ?? new Date().toISOString(),
    tokenNumber: row.tokenNumber ?? maxToken + 1
  };
  rows.push(createdRow);
  await writeRows(filePath, rows);
  return createdRow;
}