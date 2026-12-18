import { readRows } from "./file.js";
export default async function readFirst(filePath) { return (await readRows(filePath))[0] ?? null; }
