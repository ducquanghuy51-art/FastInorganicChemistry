import { renderCanvas } from 'fastinorganicchemistry/canvas';
import { renderSvg } from 'fastinorganicchemistry/svg';
import { THEME_IDS, contrastRatio } from 'fastinorganicchemistry/themes';
import type { DataTable, SceneIR, ThemeId, ThemeSpec } from 'fastinorganicchemistry/types';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { PreviewTabId, SandboxExecutionResult } from '../../types/atlas';

interface JsLiveRunnerProps {
  readonly result: SandboxExecutionResult | null;
  readonly isRunning: boolean;
}

function isSceneIR(val: unknown): val is SceneIR {
  return (
    val !== null &&
    typeof val === 'object' &&
    (val as { kind?: unknown }).kind === 'SceneIR' &&
    Array.isArray((val as { layers?: unknown }).layers)
  );
}

function isThemeSpec(val: unknown): val is ThemeSpec {
  return (
    val !== null &&
    typeof val === 'object' &&
    typeof (val as { id?: unknown }).id === 'string' &&
    typeof (val as { slots?: unknown }).slots === 'object' &&
    (val as { slots?: { canvas?: unknown } }).slots?.canvas !== undefined
  );
}

function isDataTable(val: unknown): val is DataTable {
  return (
    val !== null &&
    typeof val === 'object' &&
    (val as { kind?: unknown }).kind === 'DataTable' &&
    Array.isArray((val as { columns?: unknown }).columns) &&
    Array.isArray((val as { rows?: unknown }).rows)
  );
}

function extractScene(val: unknown): SceneIR | null {
  if (isSceneIR(val)) return val;
  if (val && typeof val === 'object') {
    const rec = val as Record<string, unknown>;
    if (isSceneIR(rec.scene)) return rec.scene;
  }
  return null;
}

function extractSvgString(val: unknown): string | null {
  if (typeof val === 'string' && val.trim().startsWith('<svg')) return val;
  if (val && typeof val === 'object') {
    const rec = val as Record<string, unknown>;
    if (typeof rec.svg === 'string' && rec.svg.trim().startsWith('<svg')) return rec.svg;
  }
  return null;
}

function extractTheme(val: unknown): ThemeSpec | null {
  if (isThemeSpec(val)) return val;
  if (val && typeof val === 'object') {
    const rec = val as Record<string, unknown>;
    if (isThemeSpec(rec.theme)) return rec.theme;
  }
  return null;
}

function extractTable(val: unknown): DataTable | null {
  if (isDataTable(val)) return val;
  if (val && typeof val === 'object') {
    const rec = val as Record<string, unknown>;
    if (isDataTable(rec.table)) return rec.table;
    if (Array.isArray(rec.rows) && rec.rows.length > 0 && typeof rec.rows[0] === 'object') {
      const first = rec.rows[0] as Record<string, unknown>;
      return {
        kind: 'DataTable',
        columns: Object.keys(first).map((k) => ({ key: k, label: k })),
        rows: rec.rows as readonly Readonly<Record<string, string | number | boolean | null>>[],
      };
    }
  }
  if (Array.isArray(val) && val.length > 0 && typeof val[0] === 'object' && val[0] !== null) {
    const first = val[0] as Record<string, unknown>;
    return {
      kind: 'DataTable',
      columns: Object.keys(first).map((k) => ({ key: k, label: k })),
      rows: val as readonly Readonly<Record<string, string | number | boolean | null>>[],
    };
  }
  return null;
}

interface MetricCardEntry {
  readonly label: string;
  readonly value: string;
}

function extractMetrics(val: unknown): readonly MetricCardEntry[] {
  const entries: MetricCardEntry[] = [];
  if (val === null || val === undefined) return entries;
  if (typeof val !== 'object') {
    entries.push({ label: 'Kết quả', value: String(val) });
    return entries;
  }
  const walk = (obj: Record<string, unknown>, prefix = '') => {
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'svg' || k === 'scene' || k === 'table' || k === 'layers' || k === 'primitives') continue;
      const fullKey = prefix ? `${prefix}.${k}` : k;
      if (typeof v === 'number' || typeof v === 'boolean' || (typeof v === 'string' && v.length <= 72)) {
        entries.push({ label: fullKey, value: String(v) });
      } else if (v && typeof v === 'object' && !Array.isArray(v) && prefix.split('.').length < 2) {
        walk(v as Record<string, unknown>, fullKey);
      }
      if (entries.length >= 16) return;
    }
  };
  walk(val as Record<string, unknown>);
  return entries;
}

const TABS: readonly { readonly id: PreviewTabId; readonly label: string }[] = [
  { id: 'svg', label: 'SVG' },
  { id: 'canvas', label: 'Canvas' },
  { id: 'metrics', label: 'Metrics' },
  { id: 'table', label: 'Table' },
  { id: 'swatches', label: 'Swatches' },
  { id: 'json', label: 'JSON' },
];

export function JsLiveRunner({ result, isRunning }: JsLiveRunnerProps) {
  const scene = useMemo(() => (result?.ok ? extractScene(result.value) : null), [result]);
  const rawSvg = useMemo(() => (result?.ok ? extractSvgString(result.value) : null), [result]);
  const themeSpec = useMemo(() => (result?.ok ? extractTheme(result.value) : null), [result]);
  const dataTable = useMemo(() => (result?.ok ? extractTable(result.value) : null), [result]);
  const metrics = useMemo(() => (result?.ok ? extractMetrics(result.value) : []), [result]);

  const preferredTab: PreviewTabId = useMemo(() => {
    if (scene || rawSvg) return 'svg';
    if (themeSpec) return 'swatches';
    if (dataTable) return 'table';
    if (metrics.length > 0) return 'metrics';
    return 'json';
  }, [scene, rawSvg, themeSpec, dataTable, metrics.length]);

  const [activeTab, setActiveTab] = useState<PreviewTabId>(preferredTab);
  const [overrideTheme, setOverrideTheme] = useState<ThemeId | 'default'>('default');
  const [hiddenLayers, setHiddenLayers] = useState<ReadonlySet<string>>(new Set());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setActiveTab(preferredTab);
    setOverrideTheme('default');
    setHiddenLayers(new Set());
  }, [preferredTab, result]);

  const visibleLayerIds = useMemo(() => {
    if (!scene) return undefined;
    return scene.layers.map((l) => l.id).filter((id) => !hiddenLayers.has(id));
  }, [scene, hiddenLayers]);

  const { renderedSvg, renderError } = useMemo(() => {
    if (scene) {
      try {
        return {
          renderedSvg: renderSvg(scene, {
            theme: overrideTheme === 'default' ? undefined : overrideTheme,
            visibleLayers: visibleLayerIds,
          }),
          renderError: null as string | null,
        };
      } catch (err) {
        return {
          renderedSvg: null as string | null,
          renderError: err instanceof Error ? err.message : String(err),
        };
      }
    }
    return { renderedSvg: rawSvg, renderError: null as string | null };
  }, [scene, rawSvg, overrideTheme, visibleLayerIds]);

  useEffect(() => {
    if (activeTab !== 'canvas' || !scene || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = scene.width * dpr;
    canvas.height = scene.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    try {
      renderCanvas(scene, ctx as unknown as Parameters<typeof renderCanvas>[1], {
        theme: overrideTheme === 'default' ? undefined : overrideTheme,
        visibleLayers: visibleLayerIds,
        dpr,
      });
    } catch {
      // Malformed user-edited SceneIR is surfaced in the SVG/JSON tabs
    }
  }, [activeTab, scene, overrideTheme, visibleLayerIds]);

  const toggleLayer = (layerId: string) => {
    setHiddenLayers((prev) => {
      const next = new Set(prev);
      if (next.has(layerId)) next.delete(layerId);
      else next.add(layerId);
      return next;
    });
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-800 dark:bg-slate-950/60">
        <div role="tablist" aria-label="Chế độ xem trước kết quả" className="flex flex-wrap items-center gap-1">
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            const hasContent =
              tab.id === 'json' ||
              (tab.id === 'svg' && Boolean(renderedSvg)) ||
              (tab.id === 'canvas' && Boolean(scene)) ||
              (tab.id === 'metrics' && metrics.length > 0) ||
              (tab.id === 'table' && Boolean(dataTable)) ||
              (tab.id === 'swatches' && Boolean(themeSpec));

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-white text-blue-700 shadow-xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-blue-300 dark:ring-slate-700'
                    : hasContent
                      ? 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      : 'text-slate-400 hover:text-slate-600 dark:text-slate-600 dark:hover:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          {result && (
            <span className="font-mono tabular-nums">
              {result.ok ? 'OK' : 'ERROR'} · {result.durationMs.toFixed(1)} ms
            </span>
          )}
        </div>
      </div>

      {scene && (activeTab === 'svg' || activeTab === 'canvas') && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/50 px-4 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/30">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-600 dark:text-slate-400">Lớp trình diễn (SceneIR):</span>
            {scene.layers.map((layer) => {
              const active = !hiddenLayers.has(layer.id);
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => toggleLayer(layer.id)}
                  className={`whitespace-nowrap rounded border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-blue-600/40 bg-blue-50 text-blue-800 dark:border-blue-500/40 dark:bg-blue-950/50 dark:text-blue-300'
                      : 'border-slate-200 bg-transparent text-slate-400 line-through dark:border-slate-700 dark:text-slate-500'
                  }`}
                >
                  {layer.label ?? layer.id}
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-1.5">
            <span className="text-slate-500 dark:text-slate-400">Theme:</span>
            <select
              value={overrideTheme}
              onChange={(e) => setOverrideTheme(e.target.value as ThemeId | 'default')}
              className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="default">Mặc định ({scene.theme})</option>
              {THEME_IDS.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <div className="p-4">
        {isRunning ? (
          <div className="py-12 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
            Đang thực thi trong Web Worker sandbox...
          </div>
        ) : !result ? (
          <div className="py-12 text-center text-xs text-slate-500 dark:text-slate-400">
            Nhấn &ldquo;Chạy mã&rdquo; để xem kết quả.
          </div>
        ) : !result.ok ? (
          <div className="rounded-md border border-rose-200 bg-rose-50 p-4 font-mono text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
            <div className="font-semibold">Lỗi thực thi Sandbox</div>
            <div className="mt-1 whitespace-pre-wrap">{result.error}</div>
          </div>
        ) : activeTab === 'svg' ? (
          renderError ? (
            <div className="rounded-md border border-rose-200 bg-rose-50 p-4 font-mono text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
              <div className="font-semibold">Lỗi kết xuất SVG</div>
              <div className="mt-1 whitespace-pre-wrap">{renderError}</div>
            </div>
          ) : renderedSvg ? (
            <div className="flex flex-col items-center gap-3">
              <div
                data-testid="live-svg-preview"
                className="w-full max-w-2xl overflow-x-auto rounded-md border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-950"
                dangerouslySetInnerHTML={{ __html: renderedSvg }}
              />
              {scene && scene.latexLabels.length > 0 && (
                <div className="w-full max-w-2xl text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Nhãn KaTeX trích xuất ({scene.latexLabels.length}):
                  </span>{' '}
                  <span className="font-mono">
                    {scene.latexLabels.map((l) => l.latex).join(' · ')}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <EmptyTabNotice label="API này không trả về SceneIR/SVG. Hãy chuyển sang tab Metrics, Table, Swatches hoặc JSON." />
          )
        ) : activeTab === 'canvas' ? (
          scene ? (
            <div className="flex flex-col items-center gap-2">
              <canvas
                ref={canvasRef}
                data-testid="live-canvas-preview"
                style={{ width: `${scene.width}px`, height: `${scene.height}px` }}
                className="max-w-full rounded-md border border-slate-200 bg-white dark:border-slate-800"
              />
              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                CanvasDriver · {scene.width}×{scene.height}px · {scene.layers.length} lớp
              </div>
            </div>
          ) : (
            <EmptyTabNotice label="API này không trả về SceneIR để vẽ trên HTML5 Canvas." />
          )
        ) : activeTab === 'metrics' ? (
          metrics.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-md border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {m.label}
                  </div>
                  <div className="mt-1 break-words font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyTabNotice label="Không có trường chỉ số vô hướng để hiển thị ở tab Metrics." />
          )
        ) : activeTab === 'table' ? (
          dataTable ? (
            <div className="overflow-x-auto">
              {dataTable.title && (
                <div className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {dataTable.title}
                </div>
              )}
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                    {dataTable.columns.map((col) => (
                      <th
                        key={col.key}
                        className={`px-3 py-2 font-semibold text-slate-700 dark:text-slate-300 ${
                          col.align === 'right' ? 'text-right' : 'text-left'
                        }`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {dataTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      {dataTable.columns.map((col) => (
                        <td
                          key={col.key}
                          className={`px-3 py-2 font-mono tabular-nums text-slate-800 dark:text-slate-200 ${
                            col.align === 'right' ? 'text-right' : 'text-left'
                          }`}
                        >
                          {row[col.key] === null || row[col.key] === undefined ? '—' : String(row[col.key])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyTabNotice label="API này không trả về DataTable hoặc danh sách dòng bảng." />
          )
        ) : activeTab === 'swatches' ? (
          themeSpec ? (
            <ThemeSwatchesView theme={themeSpec} />
          ) : (
            <EmptyTabNotice label="API này không trả về ThemeSpec. Hãy mở một API trong Trụ cột 4 (Themes) để xem Swatches WCAG AA." />
          )
        ) : (
          <pre
            data-testid="live-json-preview"
            className="max-h-96 overflow-auto rounded-md bg-slate-950 p-4 font-mono text-xs leading-5 text-slate-100"
          >
            {result.json}
          </pre>
        )}
      </div>
    </div>
  );
}

function EmptyTabNotice({ label }: { readonly label: string }) {
  return (
    <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
      {label}
    </div>
  );
}

function ThemeSwatchesView({ theme }: { readonly theme: ThemeSpec }) {
  const ratio = contrastRatio(theme.slots.ink, theme.slots.canvas);
  const slotEntries: readonly (readonly [string, string])[] = [
    ['canvas', theme.slots.canvas],
    ['grid', theme.slots.grid],
    ['axis', theme.slots.axis],
    ['ink', theme.slots.ink],
    ['primary', theme.slots.primary],
    ['secondary', theme.slots.secondary],
    ['accent', theme.slots.accent],
    ['highlight', theme.slots.highlight],
    ['muted', theme.slots.muted],
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 text-xs dark:border-slate-800">
        <div>
          <span className="font-semibold text-slate-900 dark:text-slate-100">{theme.meta.name}</span>
          <span className="mx-1.5 text-slate-400">·</span>
          <span className="font-mono text-slate-600 dark:text-slate-400">{theme.id}</span>
          <span className="mx-1.5 text-slate-400">·</span>
          <span className="text-slate-600 dark:text-slate-400">{theme.meta.mode}</span>
        </div>
        <div className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
          Contrast ink/canvas: {ratio}:1 (WCAG AA {ratio >= 4.5 ? 'PASS' : 'FAIL'})
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {slotEntries.map(([name, hex]) => (
          <div
            key={name}
            className="overflow-hidden rounded-md border border-slate-200 dark:border-slate-800"
          >
            <div className="h-12 w-full" style={{ backgroundColor: hex }} />
            <div className="bg-white px-2.5 py-2 dark:bg-slate-950">
              <div className="text-xs font-medium text-slate-800 dark:text-slate-200">{name}</div>
              <div className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                {hex}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-2 text-xs font-medium text-slate-600 dark:text-slate-400">
          Chuỗi màu dữ liệu (series)
        </div>
        <div className="flex flex-wrap gap-2">
          {theme.slots.series.map((hex, i) => (
            <div
              key={`${hex}-${i}`}
              className="flex items-center gap-2 rounded border border-slate-200 px-2.5 py-1.5 dark:border-slate-800"
            >
              <span
                className="inline-block h-4 w-4 rounded-sm border border-black/10"
                style={{ backgroundColor: hex }}
              />
              <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">{hex}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
