// workers.ts — BullMQ worker bootstrap (run as a separate process from the API).
//   bun run src/workers.ts
//
// Registers: acq-sample, acq-distill (Phase 1), add, reflect, prune (Phase 3).
import { Worker } from "bullmq";
import { redis } from "./lib/redis";

const connection = redis;

// TODO: register workers here, e.g.
// new Worker("acq-sample", sampleProcessor, { connection, concurrency: 4 });
// new Worker("acq-distill", distillProcessor, { connection });
// new Worker("add", addProcessor, { connection });
// new Worker("reflect", reflectProcessor, { connection });
// new Worker("prune", pruneProcessor, { connection });

console.log("ReMe workers up", { connection: !!connection });
