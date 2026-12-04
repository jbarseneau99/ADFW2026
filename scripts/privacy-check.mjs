import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const textExt = new Set([".ts", ".tsx", ".css", ".html", ".svg", ".mjs", ".yml", ".json", ".js"]);
const skipDirs = new Set(["node_modules", ".git"]);

const rules = [
  { name: "email", re: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i },
  { name: "phone", re: /(?:\+\d{1,3}[\s.-])?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/ },
  { name: "passport", re: /passport/i },
  { name: "pnr", re: /\bPNR\b/ },
  { name: "record-locator", re: /record locator/i },
  { name: "eticket-number", re: /e-?ticket number/i },
  { name: "booking-code", re: /booking (?:ref|reference|code)\s*[:=#]/i },
  { name: "mailto", re: /mailto:/i },
  { name: "hotlink", re: /upload\.wikimedia\.org|images\.unsplash\.com|i\.imgur\.com/i },
];

function quotedLongNumber(line) {
  const strings = line.match(/["'`][^"'`]{0,240}["'`]/g) ?? [];
  return strings.some((value) => /\b\d{6,}\b/.test(value.replace(/#[0-9a-f]{3,8}/gi, "")));
}

const files = [];
function walk(dir, { includeDist }) {
  for (const entry of readdirSync(dir)) {
    if (skipDirs.has(entry)) continue;
    if (entry === "dist" && !includeDist) continue;
    if (entry === "package-lock.json") continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path, { includeDist });
    else if (textExt.has(extname(path))) files.push(path);
  }
}

walk(join(root, "src"), { includeDist: false });
walk(join(root, "public"), { includeDist: false });
for (const name of ["index.html", "README.md"]) {
  files.push(join(root, name));
}
const dist = join(root, "dist");
try {
  if (statSync(dist).isDirectory()) walk(dist, { includeDist: true });
} catch {
  /* dist is created before this script in the build. */
}

/**
 * Public facts this site may name. Personal mail, phones, and booking numbers stay blocked.
 * julien@sparkle.vc is Julien Pageaud's published professional address.
 * 7333791460011540482 is the public LinkedIn activity id for the MBZUAI Palmside Chat (May 29, 2025).
 * speakers@adfw.com is the official ADFW speaker support address, not a personal mailbox.
 * Brant approved publishing it on Dec 4, 2026.
 */
function redactAllowedPublic(line) {
  return line
    .replace(/julien@sparkle\.vc/gi, "")
    .replace(/7333791460011540482/g, "")
    .replace(/speakers@adfw\.com/gi, "");
}

const hits = [];
for (const file of files) {
  if (file.endsWith("privacy-check.mjs")) continue;
  const inDist = file.split(/[/\\]/).includes("dist");
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    if (file.endsWith("README.md") && /passport|email address|phone number/i.test(line)) return;
    const visible = redactAllowedPublic(line);
    for (const rule of rules) {
      if (rule.re.test(visible)) hits.push(`${file}:${index + 1} [${rule.name}] ${line.trim().slice(0, 180)}`);
    }
    if (!inDist && quotedLongNumber(visible)) {
      hits.push(`${file}:${index + 1} [long-number] ${line.trim().slice(0, 180)}`);
    }
  });
}

const images = readdirSync(join(root, "public/images"))
  .filter((name) => /\.jpe?g$/i.test(name))
  .sort()
  .map((name) => join("public/images", name));
for (const image of images) {
  const path = join(root, image);
  const size = statSync(path).size;
  if (size < 20000) hits.push(`${image} is only ${size} bytes`);
  const distImage = join(root, "dist", image.replace(/^public\//, ""));
  try {
    if (statSync(distImage).size < 20000) hits.push(`${distImage} was not copied into the build`);
  } catch {
    hits.push(`${distImage} is missing from the build`);
  }
}

if (hits.length) {
  console.error("Privacy or asset check failed:");
  for (const hit of hits) console.error(hit);
  process.exit(1);
}

console.log(`Privacy check passed (${files.length} text files, ${images.length} bundled photos).`);
