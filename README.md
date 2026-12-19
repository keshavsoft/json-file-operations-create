# json-file-operations-create

Version 3 of the create operations for JSON-array files in Node.js.

[![npm version](https://img.shields.io/npm/v/json-file-operations-create)](https://www.npmjs.com/package/json-file-operations-create) [![GitHub](https://img.shields.io/badge/GitHub-KeshavSoft-181717?logo=github)](https://github.com/keshavsoft/json-file-operations-create)

## Install

```bash
npm install json-file-operations-create
```

Requires Node.js 20 or newer.

## Import

```js
import { append, appendWithTimeStamp } from "json-file-operations-create";
```

The package root exports the V3 implementation. The explicit V3 entry is also available:

```js
import { append, appendWithTimeStamp } from "json-file-operations-create/v3";
```

## Example

```js
const created = await append("./data/receipts.json", { name: "Receipt A" });
console.log("Created row:", created);
```

All operations work with a JSON file containing an array of objects. A missing file is treated as an empty array by the shared file helper. Invalid JSON and unexpected data shapes are surfaced as errors.

## Exports

- `append`
- `appendWithTimeStamp`
- `appendWithTSToken`
- `appendMany`
- `prepend`
- `insertAt`

## Test

```bash
npm test
```

The V3 test runner uses readable `console.log` output and temporary JSON files; it does not use assertions.

## Documentation and links

- [Documentation](https://keshavsoft.github.io/json-file-operations-docs/create.html)
- [GitHub repository](https://github.com/keshavsoft/json-file-operations-create)
- [npm package](https://www.npmjs.com/package/json-file-operations-create)
- [JSON File Operations documentation home](https://keshavsoft.github.io/json-file-operations-docs/)

## License

MIT — KeshavSoft.
