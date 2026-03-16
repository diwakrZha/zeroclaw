// NodeErrorPolicy — per-node error handling strategy
export type NodeErrorPolicy =
  | { strategy: "stop" }
  | { strategy: "skip" }
  | { strategy: "retry"; maxRetries: number; backoffMs: number }
  | { strategy: "fallback"; fallbackOutput: string };

export interface NodeErrorConfig {
  errorPolicy: NodeErrorPolicy;
  timeoutMs: number;
}

export interface InputNodeData extends NodeErrorConfig {
  type: "input";
  label: string;
  triggerSource: "manual" | "cron" | "webhook" | "channel";
  cronExpression?: string;
  cronPreset?: "hourly" | "daily" | "weekly" | "custom";
  channelName?: string;
  schema?: Record<string, unknown>;
}

export interface PromptNodeData extends NodeErrorConfig {
  type: "prompt";
  label: string;
  provider: string;
  model: string;
  systemPrompt: string;
  userPromptTemplate: string;
  temperature: number;
  refinementPasses: number;
  refinementTemplate: string;
  tools: string[];
}

export interface ActionNodeData extends NodeErrorConfig {
  type: "action";
  label: string;
  toolName: string;
  paramBindings: Record<string, string>;
  guardLevel: "allow" | "approve" | "deny";
}

export interface ConditionBranch {
  label: string;
  handleId: string;
  isDefault: boolean;
}

export interface ConditionNodeData extends NodeErrorConfig {
  type: "condition";
  label: string;
  mode: "expression" | "jsonpath" | "regex" | "llm" | "status";
  expression?: string;
  jsonPath?: string;
  jsonPathOperator?: "exists" | "equals" | "gt" | "lt" | "contains";
  jsonPathExpectedValue?: unknown;
  regexPattern?: string;
  regexFlags?: string;
  llmClassificationPrompt?: string;
  statusCheck?: "success" | "failure";
  branches: ConditionBranch[];
}

export interface MergePolicy {
  mode: "wait_all" | "wait_any";
  mergeTimeoutMs: number;
}

export interface TransformNodeData extends NodeErrorConfig {
  type: "transform";
  label: string;
  transformType: "template" | "json_map" | "split" | "merge" | "script";
  expression: string;
  mergePolicy?: MergePolicy;
}

export interface OutputNodeData extends NodeErrorConfig {
  type: "output";
  label: string;
  destination: "channel_reply" | "channel_send" | "memory" | "webhook" | "push" | "log";
  channelName?: string;
  channelTarget?: string;
  memoryKey?: string;
  memoryCategory?: string;
  webhookUrl?: string;
  messageTemplate?: string;
}

export type PipleNodeData =
  | InputNodeData
  | PromptNodeData
  | ActionNodeData
  | ConditionNodeData
  | TransformNodeData
  | OutputNodeData;

export type PipleNodeType = PipleNodeData["type"];

// NodeOutputKind — canonical discriminated union for inter-node data
export type NodeOutputKind =
  | {
      type: "input";
      text: string;
      payload: unknown;
      trigger: { source: string; channel?: string };
    }
  | {
      type: "prompt";
      text: string;
      data: Record<string, unknown> | null;
      iterations: number;
      model: string;
      provider: string;
    }
  | {
      type: "action";
      success: boolean;
      text: string;
      data: Record<string, unknown> | null;
      durationMs: number;
    }
  | {
      type: "condition";
      branch: string;
      evaluationResult: unknown;
      passthrough: NodeOutput;
    }
  | { type: "transform"; text: string; data: unknown }
  | { type: "output"; delivered: boolean; destination: string };

export interface NodeOutput {
  nodeId: string;
  completedAt: string;
  kind: NodeOutputKind;
}

// SerializedFlow — persistence envelope for /api/memory
export interface FlowMeta {
  id: string;
  name: string;
  description: string;
  version: number;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export interface SerializedFlowNode {
  id: string;
  type: PipleNodeType;
  position: { x: number; y: number };
  data: PipleNodeData;
}

export interface SerializedFlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle: string;
  targetHandle: string;
  label?: string;
}

export interface SerializedFlow {
  meta: FlowMeta;
  nodes: SerializedFlowNode[];
  edges: SerializedFlowEdge[];
  viewport: { x: number; y: number; zoom: number };
}

export function defaultErrorConfig(): NodeErrorConfig {
  return { errorPolicy: { strategy: "stop" }, timeoutMs: 120_000 };
}
