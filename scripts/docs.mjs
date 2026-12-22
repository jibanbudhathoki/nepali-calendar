import { copyFile, cp } from "node:fs/promises";

// Preserve the compiled module paths so the playground runs the same code as npm.
for (const dir of ["core", "data", "locales", "utils"]) {
  await cp("dist/module/" + dir, "docs/" + dir, { recursive: true });
}
await copyFile("NOTICE", "docs/NOTICE.txt");
await copyFile("src/web/themes/calendar.css", "dist/calendar.css");
