// redis.ts — single ioredis connection shared by ioredis ops + BullMQ.
//
// Redis key schema (used by all phases):
//   exp:{id}            HASH — full Experience JSON + f, u counters
//   exp:index           SET  — all live experience ids (for the prune sweep)
//   task:{taskId}:used  SET  — experience ids retrieved for a task (credit utility on success)
//
// BullMQ requires `maxRetriesPerRequest: null` on its connection.

import { Redis } from "ioredis";

export const redis = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379", {
  maxRetriesPerRequest: null,
});

// Key builders — one place that knows the schema (keep in sync with the comment above).
export const keys = {
  exp: (id: string) => `exp:${id}`,
  index: "exp:index",
  taskUsed: (taskId: string) => `task:${taskId}:used`,
} as const;
