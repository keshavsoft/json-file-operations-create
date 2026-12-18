import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { append } from "../../../src/index.js";
import { readRows } from "../../../src/v2/file.js";

test("append V1", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "ks-json-create-"));
  const file = path.join(directory, "data.json");
  const fixture = new URL("./input/json/sample.json", import.meta.url);
  await writeFile(file, await readFile(fixture));
  try {
    const result = await append(file, { name: "Gamma" }); assert.equal(result.name, "Gamma"); assert.ok(result.id != null);
    const persisted = await readRows(file); assert.equal(persisted.length, 3);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
