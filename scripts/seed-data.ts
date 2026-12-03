import { promises as fs } from "node:fs";
import path from "node:path";
import { MOCK_CLOSED, MOCK_SIGNALS } from "../src/lib/mock-signals";
import { serializeSignalsFile, signalsJson } from "../src/lib/signals-schema";

async function main() {
  const output = path.resolve(
    process.argv[2] ?? "../rzzlab-data/data/signals.json"
  );
  const file = serializeSignalsFile([...MOCK_SIGNALS, ...MOCK_CLOSED]);
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, signalsJson(file), "utf8");
  console.log(
    `Wrote ${file.signals.length} signals to ${output} (${file.updatedAt})`
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
