import { createServer } from "node:http";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const FILE = "data/exclude.json";
const ORIGIN = "http://localhost:3000";   // your dev site's address

createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", ORIGIN);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") return void res.writeHead(204).end();

  // only accept requests from your own dev site, not other websites you have open
  if (req.headers.origin !== ORIGIN) return void res.writeHead(403).end();

  const match = req.method === "POST" && req.url?.match(/^\/exclude\/(\d+)$/);
  if (!match) return void res.writeHead(404).end();

  const ids = new Set<string>(existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : []);
  ids.add(match[1]);
  writeFileSync(FILE, JSON.stringify([...ids].sort(), null, 2) + "\n");
  res.writeHead(200).end("ok");
}).listen(3001, "127.0.0.1", () => console.log("exclude server on http://127.0.0.1:3001"));
