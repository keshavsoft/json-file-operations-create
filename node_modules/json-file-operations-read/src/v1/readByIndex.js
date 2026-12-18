import { readRows } from "./file.js";
export default async function readByIndex(filePath, index) { if (!Number.isInteger(index)) throw new TypeError("index must be an integer"); return (await readRows(filePath))[index] ?? null; }
