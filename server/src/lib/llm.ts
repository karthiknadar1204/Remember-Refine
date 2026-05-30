// llm.ts — one wrapper serves executor, 3 summarizers, judge, reranker, rewriter.
//
// Paper sets LLMsumm = LLMexecute (same model for execution + summarizing).
// Abstracting this lets you later swap a bigger summarizer (§4.4 shows that helps).

import { openai } from "./openai";
import { RESOURCES } from "../config";

export async function llm(opts: {
  system: string;
  user: string;
  temperature?: number;
  thinking?: boolean; // BFCL: true, AppWorld: false (acquisition). Reserved for reasoning models.
  json?: boolean; // force JSON object output
  model?: string;
}): Promise<string> {
  const res = await openai.chat.completions.create({
    model: opts.model ?? RESOURCES.CHAT_MODEL,
    temperature: opts.temperature ?? 0,
    response_format: opts.json ? { type: "json_object" } : undefined,
    messages: [
      { role: "system", content: opts.system },
      { role: "user", content: opts.user },
    ],
  });
  return res.choices[0]?.message?.content ?? "";
}
