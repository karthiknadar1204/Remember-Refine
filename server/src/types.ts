// types.ts — the shared data model.
//
// The formal definition is E = ⟨ω, e, κ, c, τ⟩, but the prompt templates
// (Tables 10–12) also emit `task_query` and `generalized_query`. We build the
// full record.

export type ExperienceSource =
  | "success"
  | "failure"
  | "comparative"
  | "reflection";

export interface Experience {
  id: string; // exp_<uuid>
  when_to_use: string; // ω — usage scenario  (WE INDEX/RETRIEVE ON THIS)
  experience: string; // e — the core lesson content
  task_query: string; // exact original task query the lesson came from
  generalized_query: string; // abstracted version of that query
  tags: string[]; // κ — keywords
  confidence: number; // c — 0..1
  tools_used: string[]; // τ — tools involved
  source: ExperienceSource;
  // counters f, u live alongside in Redis (Phase 3)
}

// A candidate is an Experience before it has an id / has been persisted.
export type ExperienceCandidate = Omit<Experience, "id">;

// ---- Trajectories (Phase 1 sampling + Phase 2/3 rollouts) ----

export interface Step {
  action: string; // raw model action (tool call / final answer)
  result: string; // environment result for that action
}

export interface Trajectory {
  query: string;
  steps: Step[];
  tools_used: string[];
  reward: number; // environment score; success = reward > CFG.SUCCESS_THRESHOLD
}

export type Domain = "bfcl" | "appworld";
