import "server-only";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

const FILE = path.join(process.cwd(), "data", "exclude.json");

export function getExcluded(): Set<string> {
  if (!existsSync(FILE)) return new Set();
  return new Set(JSON.parse(readFileSync(FILE, "utf8")));
}

export function addExcluded(id: string) {
  const ids = getExcluded();
  ids.add(id);
  writeFileSync(FILE, JSON.stringify([...ids].sort(), null, 2) + "\n");
}
