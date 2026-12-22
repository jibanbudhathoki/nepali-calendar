import { cp, rm, readFile, writeFile } from "node:fs/promises";
const target = "docs/playground";
await readFile("example/web/dist/index.html");
await rm(target + "/assets", { recursive: true, force: true });
await cp("example/web/dist", target, { recursive: true });
const licenses = await Promise.all(
  ["react", "react-dom", "scheduler"].map(
    async (name) =>
      name +
      "\n" +
      (await readFile("example/web/node_modules/" + name + "/LICENSE", "utf8")),
  ),
);
await writeFile(target + "/NOTICE.txt", licenses.join("\n"));
