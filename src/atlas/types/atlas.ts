export type ApiScope = 'public' | 'internal';

export interface ModuleDependency {
  readonly name: string;
  readonly purpose: string;
}

export interface ApiDependency {
  readonly name: string;
  readonly targetId?: string | undefined;
  readonly note: string;
}

export interface ApiParameter {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  readonly description: string;
}

export interface JsApiItem {
  readonly id: string;
  readonly groupId: string;
  readonly name: string;
  readonly title: string;
  readonly kind: 'function' | 'class' | 'const' | 'type' | 'driver';
  readonly subpath:
    | '.'
    | './ir'
    | './svg'
    | './canvas'
    | './themes'
    | './errors'
    | './serialization'
    | './types';
  readonly summary: string;
  readonly definition: string;
  readonly modules: readonly ModuleDependency[];
  readonly relatedApis: readonly ApiDependency[];
  readonly syntax: {
    readonly signature: string;
    readonly parameters: readonly ApiParameter[];
    readonly returnType?: string | undefined;
  };
  readonly exampleCode: string;
  readonly exampleCaption?: string | undefined;
}

export interface JsGroup {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly items: readonly JsApiItem[];
}

export interface JsMajorGroup {
  readonly id: string;
  readonly scope: ApiScope;
  readonly name: string;
  readonly description: string;
  readonly groups: readonly JsGroup[];
}

export interface JsLibrary {
  readonly id: string;
  readonly name: string;
  readonly packageName: string;
  readonly version: string;
  readonly description: string;
  readonly majorGroups: readonly JsMajorGroup[];
  readonly itemCount?: number | undefined;
  readonly groupCount?: number | undefined;
}

export type PreviewTabId = 'svg' | 'canvas' | 'metrics' | 'table' | 'swatches' | 'json';

export interface SandboxExecutionResult {
  readonly ok: boolean;
  readonly value?: unknown;
  readonly json: string;
  readonly logs: readonly string[];
  readonly durationMs: number;
  readonly error?: string | undefined;
}

export interface MweCheckItemResult {
  readonly apiId: string;
  readonly apiName: string;
  readonly subpath: string;
  readonly ok: boolean;
  readonly durationMs: number;
  readonly error?: string | undefined;
}

export interface MweBatchSummary {
  readonly total: number;
  readonly passed: number;
  readonly failed: number;
  readonly totalDurationMs: number;
  readonly results: readonly MweCheckItemResult[];
}
