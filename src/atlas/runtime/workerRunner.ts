import type {
  JsApiItem,
  MweBatchSummary,
  MweCheckItemResult,
  SandboxExecutionResult,
} from '../types/atlas';

interface WorkerResponse {
  readonly requestId: number;
  readonly ok: boolean;
  readonly value?: unknown;
  readonly json: string;
  readonly logs: readonly string[];
  readonly durationMs: number;
  readonly error?: string | undefined;
}

class SandboxWorkerRunner {
  private worker: Worker | null = null;
  private nextId = 1;
  private pending = new Map<
    number,
    {
      resolve: (res: SandboxExecutionResult) => void;
      timer: ReturnType<typeof setTimeout>;
    }
  >();

  private ensureWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker(new URL('./sandboxWorker.ts', import.meta.url), {
        type: 'module',
      });
      this.worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
        const data = event.data;
        const entry = this.pending.get(data.requestId);
        if (!entry) return;
        clearTimeout(entry.timer);
        this.pending.delete(data.requestId);
        entry.resolve({
          ok: data.ok,
          value: data.value,
          json: data.json,
          logs: data.logs ?? [],
          durationMs: data.durationMs,
          error: data.error,
        });
      };
      this.worker.onerror = (err) => {
        const message = err.message || 'Sandbox worker crashed.';
        for (const [id, entry] of this.pending.entries()) {
          clearTimeout(entry.timer);
          entry.resolve({
            ok: false,
            json: JSON.stringify({ error: message }, null, 2),
            logs: [],
            durationMs: 0,
            error: message,
          });
          this.pending.delete(id);
        }
        this.resetWorker();
      };
    }
    return this.worker;
  }

  public resetWorker(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }

  public run(code: string, timeoutMs = 4000): Promise<SandboxExecutionResult> {
    return new Promise((resolve) => {
      const worker = this.ensureWorker();
      const requestId = this.nextId++;
      const timer = setTimeout(() => {
        this.pending.delete(requestId);
        this.resetWorker();
        resolve({
          ok: false,
          json: JSON.stringify({ error: `Execution timed out after ${timeoutMs}ms` }, null, 2),
          logs: [],
          durationMs: timeoutMs,
          error: `Execution timed out after ${timeoutMs}ms`,
        });
      }, timeoutMs);

      this.pending.set(requestId, { resolve, timer });
      worker.postMessage({ requestId, code });
    });
  }
}

export const workerRunner = new SandboxWorkerRunner();

export async function runAllMwes(
  items: readonly JsApiItem[],
  onProgress?: (completed: number, total: number, lastResult: MweCheckItemResult) => void,
): Promise<MweBatchSummary> {
  const startAll = performance.now();
  const results: MweCheckItemResult[] = [];
  let passed = 0;
  let failed = 0;

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i]!;
    const res = await workerRunner.run(item.exampleCode, 4000);
    const hasOutput = res.ok && res.value !== undefined;
    const itemRes: MweCheckItemResult = {
      apiId: item.id,
      apiName: item.name,
      subpath: item.subpath,
      ok: hasOutput,
      durationMs: res.durationMs,
      error: !res.ok
        ? (res.error ?? 'Unknown error')
        : !hasOutput
          ? 'MWE returned undefined (expected a concrete return value).'
          : undefined,
    };
    if (itemRes.ok) {
      passed += 1;
    } else {
      failed += 1;
    }
    results.push(itemRes);
    onProgress?.(i + 1, items.length, itemRes);
  }

  return {
    total: items.length,
    passed,
    failed,
    totalDurationMs: Math.round((performance.now() - startAll) * 100) / 100,
    results,
  };
}
