import { readRows } from "./file.js";
export default async function readLast(filePath) { const rows = await readRows(filePath); return rows.at(-1) ?? null; }
