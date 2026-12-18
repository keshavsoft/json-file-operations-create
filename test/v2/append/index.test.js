import test from "node:test";
import { fileURLToPath } from "node:url";
import { append } from "../../../src/index.js";
import { readAll } from "json-file-operations-read";

test("append V1", async () => {
  const fixture = fileURLToPath(new URL("./input/json/sample.json", import.meta.url));

  try {
    const result = await append(fixture, { name: "Gamma" });
    console.log("aaaaaaa : ", result);


    const read = await readAll(fixture);
    console.log("read : ", read);

  } finally { }
});
