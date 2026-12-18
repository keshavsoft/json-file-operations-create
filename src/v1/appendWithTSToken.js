import { readRows, writeRows } from "./file.js";
export default async function appendWithTSToken(filePath, row) {
  if (!row || typeof row !== "object" || Array.isArray(row)) throw new TypeError("row must be an object");
  const rows = await readRows(filePath);
  const maxToken = rows.reduce((max, item) => { const n = Number(item?.tokenNumber); return Number.isFinite(n) && n > max ? n : max; }, 0);
  const created = { ...row, id: row.id ?? Date.now(), createdAt: row.createdAt ?? new Date().toISOString(), tokenNumber: row.tokenNumber ?? maxToken + 1 };
  rows.push(created); await writeRows(filePath, rows); return created;
}
