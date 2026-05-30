// openai.ts — single OpenAI SDK client shared by embeddings + chat.
import OpenAI from "openai";

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
  // Optional: point at a compatible gateway / proxy.
  baseURL: process.env.OPENAI_BASE_URL,
});
