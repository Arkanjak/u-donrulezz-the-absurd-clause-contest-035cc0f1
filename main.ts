import { mkdirSync, writeFileSync } from "node:fs";

const clause =
  "By continuing to use the Service, you agree that any dispute arising under this Section shall be settled by a best-of-three thumb war, refereed by the nearest available grandmother.";

if ([...clause].length > 200) {
  throw new Error("clause exceeds 200 characters");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, clause, "utf8");
