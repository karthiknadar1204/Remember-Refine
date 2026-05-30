// phase2/index.ts — Experience Reuse (synchronous, on the request path).
//
//   embed query → Pinecone topK=5 (cosine on ω) → hydrate from Redis
//   → f += 1 (HINCRBY) → record task:{id}:used
//   → rerank (Table 14, optional) → rewrite (Table 15, optional)
//   → inject guidance → rollout → return result + hand off to Phase 3
//
// See ReMe-build-guide.md "PHASE 2".

import type { Domain } from "../types";

export async function solve(_taskId: string, _taskQuery: string, _domain: Domain) {
  // TODO: steps 2.1–2.9
  throw new Error("solve not implemented");
}
