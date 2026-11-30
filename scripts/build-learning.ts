import {
  readFileSync,
  readdirSync,
  mkdirSync,
  writeFileSync,
  cpSync,
} from "node:fs";
import { build } from "esbuild";
import path from "node:path";
const roots = ["src", "prisma", "tests", "scripts", "docs"];
const files: string[] = [];
function walk(dir: string) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = `${dir}/${entry.name}`;
    if (
      file.startsWith("src/generated") ||
      file === "scripts/build-learning.ts"
    )
      continue;
    if (entry.isDirectory()) walk(file);
    else if (/\.(tsx?|sql|prisma|sh|md)$/.test(file)) files.push(file);
  }
}
roots.forEach(walk);
files.push(
  "Dockerfile",
  "docker-compose.yml",
  "next.config.ts",
  "package.json",
);
const sources = Object.fromEntries(
  files.map((file) => [file, readFileSync(file, "utf8")]),
);
const schema = readFileSync("prisma/schema.prisma", "utf8");
const models = [...schema.matchAll(/model (\w+) \{([\s\S]*?)\n\}/g)].map(
  (match) => ({
    name: match[1],
    code: match[0],
    relations: [...match[2].matchAll(/^\s+\w+\s+(\w+)(?:\[\]|\?)?/gm)].map(
      (m) => m[1],
    ),
  }),
);
mkdirSync("learning-artifact", { recursive: true });
await build({
  entryPoints: ["learning-artifact/src/main.ts"],
  bundle: true,
  format: "iife",
  target: "es2022",
  outfile: "learning-artifact/app.js",
  define: {
    __SOURCES__: JSON.stringify(sources),
    __MODELS__: JSON.stringify(models),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
});
writeFileSync(
  "learning-artifact/source-manifest.json",
  JSON.stringify(
    { generatedAt: new Date().toISOString(), files: Object.keys(sources) },
    null,
    2,
  ),
);
mkdirSync("public/learn", { recursive: true });
cpSync("learning-artifact/fonts", "public/learn/fonts", { recursive: true });
for (const file of [
  "index.html",
  "style.css",
  "app.js",
  "source-manifest.json",
])
  cpSync(path.join("learning-artifact", file), path.join("public/learn", file));
console.log(
  `Offline course built with ${Object.keys(sources).length} real source files and ${models.length} models.`,
);
