// phase3/index.ts — Experience Refinement.
//
//   3.0 creditUtility: on success, u += 1 for every exp in task:{id}:used
//   3A  add:     distill from successful trajectory only → validate → dedup → upsert
//   3B  reflect: analyze failure → retry with lesson → save iff retry succeeds (≤3)
//   3C  prune:   delete iff f ≥ α(5) AND u/f < β(0.5)  (scheduled sweep)
//
// See ReMe-build-guide.md "PHASE 3".

import { keys, redis } from "../lib/redis";

// 3.0 — credit utility for every experience that fed a successful task.
export async function creditUtility(taskId: string): Promise<void> {
  const ids = await redis.smembers(keys.taskUsed(taskId));
  if (ids.length === 0) return;
  const pipe = redis.pipeline();
  for (const id of ids) pipe.hincrby(keys.exp(id), "u", 1);
  await pipe.exec();
}
