import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import * as operations from "../../src/index.js";

const testRoot = await mkdtemp(path.join(os.tmpdir(), "create-v3-"));
const filePath = path.join(testRoot, "sample.json");

async function show(label, value) {
  console.log(`\n--- ${label} ---`);
  console.log(value);
}

try {
  await writeFile(filePath, JSON.stringify([
    { id: 1, name: "Alpha", group: "A" },
    { id: 2, name: "Beta", group: "B" },
    { id: 3, name: "Gamma", group: "A" }
  ], null, 2));

  console.log("V3 exports:", Object.keys(operations));
  await show("append", await operations.append(filePath, { name: "Delta" }));
  await show("appendWithTimeStamp", await operations.appendWithTimeStamp(filePath, { name: "Epsilon" }));
  await show("appendWithTSToken", await operations.appendWithTSToken(filePath, { name: "Zeta" }));
  await show("appendMany", await operations.appendMany(filePath, [{ name: "Eta" }, { name: "Theta" }]));
  await show("prepend", await operations.prepend(filePath, { name: "First" }));
  await show("insertAt", await operations.insertAt(filePath, 1, { name: "Inserted" }));
  const finalContent = await readFile(filePath, "utf8");
  await show("Final JSON file content", JSON.parse(finalContent));
} finally {
  await rm(testRoot, { recursive: true, force: true });
}
