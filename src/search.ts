import { buildIndex, embed } from "./embbed.ts";

// multiply the numbers in the same position, then add them all up
function score(a: number[], b: number[]): number {
  let total = 0;
  for (let i = 0; i < a.length; i++) {
    total += a[i] * b[i];
  }
  return total;
}

export async function search(question: string) {
  // 1. give every chunk its numbers
  const index = await buildIndex("data/notes.txt");

  // 2. give the question its numbers
  const questionVector = await embed(question);

  // 3. compare the question with every chunk
  const results = index.map((item) => ({
    text: item.text,
    score: score(questionVector, item.vector),
  }));

  // 4. biggest score first, keep the top 3
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 3);
}

if (import.meta.main) {
  console.log(await search("What is my pet called?"));
}
