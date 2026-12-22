import { copyFile } from "node:fs/promises";

await copyFile("src/web/themes/calendar.css", "dist/calendar.css");
