import { readRows } from "./file.js";
export default async function readByIds(filePath, ids) { if (!Array.isArray(ids)) throw new TypeError("ids must be an array"); const wanted = new Set(ids); return (await readRows(filePath)).filter(row => wanted.has(row.id)); }
