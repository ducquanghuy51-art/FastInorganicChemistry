// Isolated Web Worker sandbox executing MWE code for fastinorganicchemistry

type ModuleLoader = () => Promise<Record<string, unknown>>;

const MODULE_LOADERS: Record<string, ModuleLoader> = {
  fastinorganicchemistry: () => import('fastinorganicchemistry') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/ir': () => import('fastinorganicchemistry/ir') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/svg': () => import('fastinorganicchemistry/svg') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/canvas': () => import('fastinorganicchemistry/canvas') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/themes': () => import('fastinorganicchemistry/themes') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/errors': () => import('fastinorganicchemistry/errors') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/serialization': () =>
    import('fastinorganicchemistry/serialization') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/types': () => import('fastinorganicchemistry/types') as Promise<Record<string, unknown>>,
};

const MODULE_CACHE: Record<string, Record<string, unknown>> = {};

export function safeJsonStringify(value: unknown): string {
  try {
    return JSON.stringify(
      value,
      (_key, val: unknown) => {
        if (typeof val === 'bigint') {
          return `${val.toString()}n`;
        }
        if (typeof val === 'number') {
          if (Number.isNaN(val)) return 'NaN';
          if (val === Number.POSITIVE_INFINITY) return 'Infinity';
          if (val === Number.NEGATIVE_INFINITY) return '-Infinity';
        }
        if (val instanceof Error) {
          return {
            name: val.name,
            message: val.message,
            ...('code' in val ? { code: (val as { code: unknown }).code } : {}),
            ...('operation' in val ? { operation: (val as { operation: unknown }).operation } : {}),
          };
        }
        return val;
      },
      2,
    );
  } catch (err) {
    return JSON.stringify({ serializationError: err instanceof Error ? err.message : String(err) }, null, 2);
  }
}

function sanitizeForPostMessage(value: unknown, ancestors: WeakSet<object> = new WeakSet()): unknown {
  if (value === null || value === undefined) return value;
  if (typeof value === 'bigint') return `${value.toString()}n`;
  if (typeof value === 'function') return `[Function ${value.name || 'anonymous'}]`;
  if (typeof value !== 'object') return value;

  if (value instanceof Error) {
    return {
      __error: true,
      name: value.name,
      message: value.message,
      ...('code' in value ? { code: (value as { code: unknown }).code } : {}),
      ...('operation' in value ? { operation: (value as { operation: unknown }).operation } : {}),
    };
  }

  if (ancestors.has(value)) return '[Circular]';
  ancestors.add(value);
  try {
    if (Array.isArray(value)) {
      return value.map((item) => sanitizeForPostMessage(item, ancestors));
    }

    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (typeof v !== 'function') {
        out[k] = sanitizeForPostMessage(v, ancestors);
      }
    }
    return out;
  } finally {
    ancestors.delete(value);
  }
}

function transformImports(rawCode: string): { code: string; specifiers: string[] } {
  const specifiers = new Set<string>();
  const lines = rawCode.split('\n');
  const outLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    // Strip `import type ...`
    if (/^import\s+type\s+/.test(trimmed)) {
      continue;
    }

    // import * as Foo from 'spec';
    const nsMatch = /^import\s+\*\s+as\s+([A-Za-z_$][A-Za-z0-9_$]*)\s+from\s+['"]([^'"]+)['"];?\s*$/.exec(trimmed);
    if (nsMatch && nsMatch[1] && nsMatch[2]) {
      specifiers.add(nsMatch[2]);
      outLines.push(`const ${nsMatch[1]} = __modules[${JSON.stringify(nsMatch[2])}];`);
      continue;
    }

    // import { a, b as c } from 'spec';
    const namedMatch = /^import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];?\s*$/.exec(trimmed);
    if (namedMatch && namedMatch[1] && namedMatch[2]) {
      specifiers.add(namedMatch[2]);
      const bindings = namedMatch[1]
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && !s.startsWith('type '))
        .map((s) => {
          const asMatch = /^([A-Za-z_$][A-Za-z0-9_$]*)\s+as\s+([A-Za-z_$][A-Za-z0-9_$]*)$/.exec(s);
          return asMatch ? `${asMatch[1]}: ${asMatch[2]}` : s;
        })
        .join(', ');
      if (bindings.length > 0) {
        outLines.push(`const { ${bindings} } = __modules[${JSON.stringify(namedMatch[2])}];`);
      }
      continue;
    }

    outLines.push(line);
  }

  return { code: outLines.join('\n'), specifiers: [...specifiers] };
}

async function loadModules(specifiers: readonly string[]): Promise<Record<string, Record<string, unknown>>> {
  const loaded: Record<string, Record<string, unknown>> = {};
  for (const spec of specifiers) {
    if (!MODULE_CACHE[spec]) {
      const loader = MODULE_LOADERS[spec];
      if (!loader) {
        throw new Error(`Module specifier "${spec}" is not registered in JSAtlas sandbox.`);
      }
      MODULE_CACHE[spec] = await loader();
    }
    loaded[spec] = MODULE_CACHE[spec]!;
  }
  return loaded;
}

interface WorkerRequest {
  readonly requestId: number;
  readonly code: string;
}

const workerScope = self as unknown as {
  onmessage: ((ev: MessageEvent<WorkerRequest>) => void) | null;
  postMessage: (msg: unknown) => void;
};

workerScope.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { requestId, code } = event.data;
  const start = performance.now();
  const logs: string[] = [];

  try {
    const { code: body, specifiers } = transformImports(code);
    const modules = await loadModules(specifiers);

    const sandboxConsole = {
      log: (...args: unknown[]) => logs.push(args.map((a) => (typeof a === 'string' ? a : safeJsonStringify(a))).join(' ')),
      warn: (...args: unknown[]) => logs.push(`[warn] ${args.map((a) => String(a)).join(' ')}`),
      error: (...args: unknown[]) => logs.push(`[error] ${args.map((a) => String(a)).join(' ')}`),
    };

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (
      ...args: string[]
    ) => (modules: Record<string, Record<string, unknown>>, consoleObj: typeof sandboxConsole) => Promise<unknown>;

    const runner = new AsyncFunction('__modules', 'console', `"use strict";\n${body}`);
    const rawValue = await runner(modules, sandboxConsole);
    const durationMs = Math.round((performance.now() - start) * 100) / 100;

    const json = safeJsonStringify(rawValue);
    const transferableValue = sanitizeForPostMessage(rawValue);

    workerScope.postMessage({
      requestId,
      ok: true,
      value: transferableValue,
      json,
      logs,
      durationMs,
    });
  } catch (err) {
    const durationMs = Math.round((performance.now() - start) * 100) / 100;
    const message = err instanceof Error ? err.message : String(err);
    workerScope.postMessage({
      requestId,
      ok: false,
      json: safeJsonStringify({ error: message }),
      logs,
      durationMs,
      error: message,
    });
  }
};
