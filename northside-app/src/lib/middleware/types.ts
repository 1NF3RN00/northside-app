export interface OperationalObject {
  objectId: string;
  objectType: string;
  name: string;
  status: string;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface ConclusionSummary {
  memoryId: string;
  signalType: string;
  sourceKey?: string;
  version: number;
  title: string;
  content: unknown;
  confidence?: number;
  createdAt: string;
  updatedAt: string;
  parentMemoryId?: string;
  isCurrent: true;
}

export interface OperationalObjectLink {
  linkId: string;
  linkType: "viewed" | "threatens" | "related_person";
  targetObjectId: string;
  targetObjectType: string;
  targetName: string;
}

export interface ObjectProfile {
  object: OperationalObject;
  conclusions: Record<string, ConclusionSummary>;
  confidenceBySignal: Record<
    string,
    {
      score: number;
      contributors?: Record<string, number>;
      targetSignalType?: string;
    }
  >;
  links: OperationalObjectLink[];
}

export interface IngestResponse {
  traceId: string;
  jobId: string;
  status: string;
}

export interface IngestionTrace {
  traceId: string;
  status: "pending" | "completed" | "failed";
  memoryId?: string;
  lastError?: string;
}
