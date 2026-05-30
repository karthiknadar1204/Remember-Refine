// embed.ts — MUST output 1024 dims (paper §4.1: text-embedding-v4, dim 1024).
//
// We use the OpenAI SDK. text-embedding-3-* supports the `dimensions` param,
// so we pin it to CFG.EMBEDDING_DIM to stay paper-faithful and match the
// Pinecone index dimension exactly.

import { openai } from "./openai";
import { CFG, RESOURCES } from "../config";

export async function embed(text: string): Promise<number[]> {
  const res = await openai.embeddings.create({
    model: RESOURCES.EMBEDDING_MODEL,
    input: text,
    dimensions: CFG.EMBEDDING_DIM, // force 1024
  });
  return res.data[0]!.embedding;
}
