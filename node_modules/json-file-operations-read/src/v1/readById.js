import { readRows } from "./file.js";
export default async function readById(filePath, id) { return (await readRows(filePath)).find(row => row.id === id) ?? null; }
