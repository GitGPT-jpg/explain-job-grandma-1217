import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Grandma, I'm a cloud engineer: I rent invisible shelves in other people's computers, ";
const punch = "then get called when your photos fall off them.";
function validate(text: string): void {
  const words = text.trim().split(/\s+/).length;
  if (!text.trim()) throw new Error("entry is empty");
  if (text.length > 200) throw new Error(`entry length ${text.length} over 200`);
  if (words > 25) throw new Error(`entry has ${words} words, over 25`);
}
const entry = opener + punch;
validate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters`);
