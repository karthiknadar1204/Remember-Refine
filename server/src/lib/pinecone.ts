// pinecone.ts — the experience pool (replaces the paper's Elasticsearch).
// 1024-d cosine index, queried/indexed on the ω (when_to_use) vector.

import { Pinecone } from "@pinecone-database/pinecone";
import { CFG, RESOURCES } from "../config";

export const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY! });

// The handle used everywhere for query/upsert/delete.
export const pool = pc.index(RESOURCES.PINECONE_INDEX);

// Run once (idempotent) to provision the index. Call from a setup script,
// not on every boot.
export async function ensureIndex(): Promise<void> {
  const existing = await pc.listIndexes();
  if (existing.indexes?.some((i) => i.name === RESOURCES.PINECONE_INDEX)) return;

  await pc.createIndex({
    name: RESOURCES.PINECONE_INDEX,
    dimension: CFG.EMBEDDING_DIM, // 1024
    metric: CFG.EMBEDDING_METRIC, // cosine
    spec: { serverless: { cloud: "aws", region: "us-east-1" } },
    waitUntilReady: true,
  });
}
