import { updateSignalStatuses } from "../src/lib/status-updater";

async function main() {
  const result = await updateSignalStatuses({
    dryRun: process.env.DRY_RUN === "1",
  });
  console.log(JSON.stringify(result, null, 2));
  if (result.errors.length > 0) process.exitCode = 1;
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
