import { Hono } from "hono";
import { enqueueAcquire } from "./phase1";
import { solve } from "./phase2";

const app = new Hono();

app.get("/", (c) => c.text("ReMe — Remember Me, Refine Me"));

// Phase 1 — Acquisition: build the experience pool.
app.post("/acquire", async (c) => {
  const { tasks, domain } = await c.req.json(); // tasks: {taskId, query}[]
  for (const t of tasks) await enqueueAcquire(t.taskId, t.query, domain);
  return c.json({ enqueued: tasks.length });
});

// Phase 2 — Reuse: solve a new task with adapted memory (hands off to Phase 3).
app.post("/solve", async (c) => {
  const { taskId, taskQuery, domain } = await c.req.json();
  const result = await solve(taskId, taskQuery, domain);
  return c.json(result);
});

export default app;
