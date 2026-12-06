import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const FILE = path.join(process.cwd(), "data", "exclude.json");

export function getExcluded(): Set<string> {
  if (!existsSync(FILE)) return new Set();
  return new Set(JSON.parse(readFileSync(FILE, "utf8")));
}
