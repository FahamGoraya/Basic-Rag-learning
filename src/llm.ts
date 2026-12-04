import OpenAI from "openai";
import { search } from "./search.ts";
const model = process.env.OPENAI_MODEL;
if (!process.env.OPENAI_API_KEY || !model) {
  throw new Error(
    "Set OPENAI_API_KEY and OPENAI_MODEL in .env, then run: node --env-file=.env src/llm.ts",
  );
}

const client = new OpenAI(); 

export async function askLLM(question: string): Promise<string> {
  // 1. find the paragraphs closest to the question
  const results = await search(question);

  // 2. join their text into one string
  const context = results.map((result) => result.text).join("\n\n");

  // 3. put the context and the question into one prompt
  const input = `Answer using only the context below. If the answer isn't there, say you don't know.

Context:
${context}

Question: ${question}`;

  // 4. send it to the model
  const response = await client.responses.create({ model, input });
  return response.output_text;
}

console.log(await askLLM("What is my cat's name?"));
