import { readRows } from "./file.js";
export default async function readByPath(filePath, propertyPath, value) {
  if (typeof propertyPath !== "string" || !propertyPath) throw new TypeError("propertyPath must be a non-empty string");
  const keys = propertyPath.split(".");
  return (await readRows(filePath)).filter(row => keys.reduce((current, key) => current == null ? undefined : current[key], row) === value);
}
