// phase1/index.ts — Experience Acquisition (BullMQ background flow).
//
//   enqueue → flow: { children: sample ×N=8 (temp 0.9), parent: distill }
//   distill: select best+worst → summarize ×3 lenses → validate(≥0.3)
//            → dedup(cosine) → upsert(Pinecone vec + Redis record + f=0,u=0)
//
// See ReMe-build-guide.md "PHASE 1".

import type { Domain } from "../types";

export async function enqueueAcquire(
  _taskId: string,
  _query: string,
  _domain: Domain,
): Promise<void> {
  // TODO: flow.add({ name: "distill", children: N=8 "sample" jobs })
  throw new Error("enqueueAcquire not implemented");
}
