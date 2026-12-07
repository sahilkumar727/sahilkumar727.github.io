import { access, cp, mkdir, rename, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const distDirectory = resolve("dist");
const candidates = [
  resolve(distDirectory, "client"),
  resolve(".output/public"),
  distDirectory,
];

let staticDirectory;
for (const candidate of candidates) {
  try {
    await access(join(candidate, "index.html"));
    staticDirectory = candidate;
    break;
  } catch {
    // Continue until a static client directory with a root page is found.
  }
}

if (!staticDirectory) {
  throw new Error("Static build output is missing index.html; GitHub Pages files were not prepared.");
}

const stagingDirectory = resolve(".static-site-staging");
await rm(stagingDirectory, { recursive: true, force: true });
await mkdir(stagingDirectory, { recursive: true });
await cp(staticDirectory, stagingDirectory, { recursive: true });
await writeFile(join(stagingDirectory, ".nojekyll"), "");
await rm(distDirectory, { recursive: true, force: true });
await rename(stagingDirectory, distDirectory);

console.log(`Prepared static GitHub Pages files in ${distDirectory}`);