import type { NodeOutput, PipleNodeType } from "./flow.ts";

export type NodeRunStatus =
  | "idle"
  | "pending"
  | "running"
  | "success"
  | "error"
  | "skipped"
  | "cancelled";

export interface NodeRunState {
  status: NodeRunStatus;
  startedAt: string | null;
  completedAt: string | null;
  error: string | null;
  durationMs: number | null;
}

// RunCheckpoint — durable mid-run snapshot for resumption
export interface RunCheckpoint {
  runId: string;
  flowId: string;
  flowVersion: number;
  createdAt: string;
  completedOutputs: Record<string, NodeOutput>;
  interruptedNodeId: string | null;
  expiresAt: string;
}

// TraceEntry — append-only audit trail per node execution
export interface TraceEntry {
  nodeId: string;
  nodeType: PipleNodeType;
  startedAt: string;
  completedAt: string;
  durationMs: number;
  status: NodeRunStatus;
  error: string | null;
}
