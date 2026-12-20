#!/usr/bin/env node
// data.json update helper — nayi video jodne / views-credits badalne ke liye.
// Usage:
//   node scripts/update-data.mjs add-video kahani-tola "Ep4 — Title" 2026-12-21 Short "YouTube=https://..." "Instagram=https://..." "Facebook=https://..."
//   node scripts/update-data.mjs set-views kahani-tola 0 1234        (video index 0 se)
//   node scripts/update-data.mjs set-followers hearty-tails YouTube 25
//   node scripts/update-data.mjs set-credits 0 960                  (account index 0 se)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const file = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "data.json");
const data = JSON.parse(readFileSync(file, "utf8"));
const [cmd, ...args] = process.argv.slice(2);
const channel = (id) => {
  const ch = data.channels.find((c) => c.id === id);
  if (!ch) throw new Error(`Channel nahi mila: ${id} (kahani-tola | hearty-tails | sagebrush-nights)`);
  return ch;
};

if (cmd === "add-video") {
  const [id, title, date, type, ...linkArgs] = args;
  const links = {};
  for (const a of linkArgs) { const i = a.indexOf("="); links[a.slice(0, i)] = a.slice(i + 1); }
  channel(id).videos.push({ title, date, type, links, views: null });
} else if (cmd === "set-views") {
  const [id, idx, views] = args;
  channel(id).videos[Number(idx)].views = Number(views);
} else if (cmd === "set-followers") {
  const [id, platform, n] = args;
  const p = channel(id).platforms.find((x) => x.name === platform);
  if (!p) throw new Error(`Platform nahi mila: ${platform}`);
  p.followers = Number(n);
} else if (cmd === "set-credits") {
  const [idx, n] = args;
  data.flowCredits[Number(idx)].remaining = Number(n);
} else {
  console.log("Commands: add-video | set-views | set-followers | set-credits (upar usage dekho)");
  process.exit(1);
}

data.updatedAt = new Date().toISOString().slice(0, 10);
writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
console.log("data.json update ho gaya:", file);
