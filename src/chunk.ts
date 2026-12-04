import { readFile } from "node:fs/promises";   // what you need
export async function loadChunks(path: string): Promise<string[]> {
  const text = await readFile(path, "utf-8")
  const parts = text.split(/\r?\n\s*\r?\n/);  
  const trimed = parts.map((part) => part.trim())
  return trimed.filter((part)=>part.length>0)
}

if (import.meta.main) {
  const chunks = await loadChunks("data/notes.txt");
  console.log(chunks.length);
  console.log(chunks);
}