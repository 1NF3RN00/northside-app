import { getMiddlewareEnv } from "../env";
import type {
  IngestionTrace,
  IngestResponse,
  ObjectProfile,
  OperationalObject,
} from "./types";

function baseHeaders(apiKey: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    "x-api-key": apiKey,
  };
}

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Middleware ${res.status}: ${text}`);
  }
  return res.json() as Promise<T>;
}

export class MiddlewareClient {
  private readonly url: string;
  private readonly apiKey: string;
  readonly workspaceId: string;

  constructor(env = getMiddlewareEnv()) {
    this.url = env.MIDDLEWARE_API_URL.replace(/\/$/, "");
    this.apiKey = env.MIDDLEWARE_API_KEY;
    this.workspaceId = env.MIDDLEWARE_WORKSPACE_ID;
  }

  async createObject(body: {
    objectType: string;
    name: string;
    status?: string;
    metadata?: Record<string, unknown>;
  }): Promise<OperationalObject> {
    const res = await fetch(`${this.url}/objects`, {
      method: "POST",
      headers: baseHeaders(this.apiKey),
      body: JSON.stringify({ workspaceId: this.workspaceId, ...body }),
    });
    const data = await parseJson<{ object: OperationalObject }>(res);
    return data.object;
  }

  async listObjects(objectType?: string): Promise<OperationalObject[]> {
    const params = new URLSearchParams({ workspaceId: this.workspaceId });
    if (objectType) params.set("objectType", objectType);
    const res = await fetch(`${this.url}/objects?${params}`, {
      headers: baseHeaders(this.apiKey),
    });
    const data = await parseJson<{ objects: OperationalObject[] }>(res);
    return data.objects ?? [];
  }

  async getLeadProfile(leadId: string): Promise<ObjectProfile> {
    const params = new URLSearchParams({ workspaceId: this.workspaceId });
    const res = await fetch(
      `${this.url}/objects/${leadId}/profile?${params}`,
      { headers: baseHeaders(this.apiKey) },
    );
    return parseJson<ObjectProfile>(res);
  }

  async createLink(
    leadId: string,
    targetObjectId: string,
    linkType: "viewed" | "threatens" | "related_person",
  ): Promise<void> {
    const res = await fetch(`${this.url}/objects/${leadId}/links`, {
      method: "POST",
      headers: baseHeaders(this.apiKey),
      body: JSON.stringify({
        workspaceId: this.workspaceId,
        targetObjectId,
        linkType,
      }),
    });
    await parseJson(res);
  }

  async ingest(body: {
    title: string;
    sourceLabel: string;
    content: string;
    memoryType?: string;
    sourceType?: string;
  }): Promise<IngestResponse> {
    const res = await fetch(`${this.url}/ingest`, {
      method: "POST",
      headers: baseHeaders(this.apiKey),
      body: JSON.stringify({
        workspaceId: this.workspaceId,
        sourceType: body.sourceType ?? "json",
        memoryType: body.memoryType ?? "semantic",
        persistenceMode: "persistent",
        title: body.title,
        sourceLabel: body.sourceLabel,
        content: body.content,
      }),
    });
    return parseJson<IngestResponse>(res);
  }

  async pollIngest(traceId: string, timeoutMs = 120_000): Promise<IngestionTrace> {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const res = await fetch(`${this.url}/ingestion/${traceId}`, {
        headers: baseHeaders(this.apiKey),
      });
      const trace = await parseJson<IngestionTrace>(res);
      if (trace.status === "completed" || trace.status === "failed") {
        if (trace.status === "failed") {
          throw new Error(trace.lastError ?? "Ingest failed");
        }
        return trace;
      }
      await new Promise((r) => setTimeout(r, 1500));
    }
    throw new Error(`Ingest poll timeout for ${traceId}`);
  }

  async ingestAndWait(body: Parameters<MiddlewareClient["ingest"]>[0]): Promise<IngestionTrace> {
    const { traceId } = await this.ingest(body);
    return this.pollIngest(traceId);
  }

  async healthWorker(): Promise<{ ok: boolean; detail?: unknown }> {
    try {
      const res = await fetch(`${this.url}/health/worker`, {
        headers: baseHeaders(this.apiKey),
      });
      return { ok: res.ok, detail: await res.json() };
    } catch {
      return { ok: false };
    }
  }
}

export function createMiddlewareClient(): MiddlewareClient {
  return new MiddlewareClient();
}
