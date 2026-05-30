// config.ts — values taken directly from the ReMe paper.
// One file so the whole system is provably faithful to the paper's constants.

export const CFG = {
  // ---- Phase 1: Acquisition ----
  N_SAMPLES: 8, // §4.1 / B.4.1: sample N=8 trajectories per task
  TEMPERATURE: 0.9, // §4.1: temperature=0.9 for diverse sampling
  SUCCESS_THRESHOLD: 1.0, // B.4.1: success = reward > 1.0
  MAX_AGENT_ITERATIONS: 30, // §4.1: agent terminates after 30 iterations
  VALIDATION_MIN_SCORE: 0.3, // Table 13: mark invalid if judge score < 0.3
  DEFAULT_CONFIDENCE: 0.8, // Tables 10-12: default confidence in prompts
  DEDUP_SIMILARITY: 0.92, // §3.2: "predefined threshold" — NUMBER NOT GIVEN, tunable

  // ---- Phase 2: Reuse ----
  K_RETRIEVE: 5, // §4.1: top-K=5 experiences per task

  // ---- Phase 3: Refinement ----
  ALPHA: 5, // Eq.1: only consider deletion after ≥5 retrievals
  BETA: 0.5, // Eq.1: delete if utility rate u/f < 0.5
  MAX_REFLECTIONS: 3, // §3.4: cap failure-aware reflection at 3 trials

  // ---- Embeddings ----
  EMBEDDING_DIM: 1024, // §4.1: text-embedding-v4, dim 1024
  EMBEDDING_METRIC: "cosine", // §3.2: cosine similarity for dedup + indexing
} as const;

// Names/IDs of external resources. Centralised so they are referenced once.
export const RESOURCES = {
  PINECONE_INDEX: "reme-experience-pool",
  // OpenAI models — swap freely; embedding MUST resolve to 1024 dims (see embed.ts).
  EMBEDDING_MODEL: process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small",
  CHAT_MODEL: process.env.OPENAI_CHAT_MODEL ?? "gpt-4o-mini",
} as const;
