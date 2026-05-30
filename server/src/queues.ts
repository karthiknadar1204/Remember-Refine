// queues.ts — BullMQ queues + the Phase 1 fan-out flow.
import { Queue, FlowProducer } from "bullmq";
import { redis } from "./lib/redis";

const connection = redis;

// Phase 1: acquisition (sample ×N → distill).
export const flow = new FlowProducer({ connection });

// Phase 3: triggered after each Phase 2 task + scheduled prune.
export const addQueue = new Queue("add", { connection });
export const reflectQueue = new Queue("reflect", { connection });
export const pruneQueue = new Queue("prune", { connection });
