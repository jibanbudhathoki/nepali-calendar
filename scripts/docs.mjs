import { copyFile, mkdir } from "node:fs/promises";
await mkdir("docs/core", { recursive: true });
for (const name of ["index", "months", "holidays"])
  for (const ext of ["js", "js.map"]) {
    const file = name + "." + ext;
    await copyFile("dist/module/core/" + file, "docs/core/" + file);
  }
await copyFile("NOTICE", "docs/NOTICE.txt");
