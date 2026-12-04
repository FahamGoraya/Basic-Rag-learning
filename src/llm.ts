import OpenAI from "openai";

const model = process.env.OPENAI_MODEL;
if (!process.env.OPENAI_API_KEY || !model) {
  throw new Error(
    "Set OPENAI_API_KEY and OPENAI_MODEL in .env, then run: node --env-file=.env src/llm.ts",
  );
}

const client = new OpenAI(); 

export async function askLLM(input: string): Promise<string> {
  // Send the text to the model and wait for its reply
  const response = await client.responses.create({ model, input });
  // output_text is the reply as a plain string
  return response.output_text;
}

console.log(await askLLM("What is my cat's name?"));
