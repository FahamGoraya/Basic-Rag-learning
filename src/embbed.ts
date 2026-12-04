import { pipeline } from "@huggingface/transformers";
import { loadChunks } from "./chunk.ts";

const extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");

// text in, numbers out
export async function embed(text: string): Promise<number[]> {
  const output = await extractor(text, { pooling: "mean", normalize: true });
  return Array.from(output.data) as number[];
}

// give every chunk its numbers
export async function buildIndex(path: string) {
  const chunks = await loadChunks(path);
  const index = [];
  for (const chunk of chunks) {
    index.push({ text: chunk, vector: await embed(chunk) });
  }
  return index;
}
