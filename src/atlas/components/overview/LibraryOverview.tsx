import { createCoordinationComplex } from 'fastinorganicchemistry';
import {
  buildCo2PrecipitateScene,
  buildComplexGeometryScene,
  buildCrystalLatticeScene,
  buildElectrochemicalCorrosionScene,
} from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { useMemo } from 'react';
import type { AtlasThemeMode } from '../../hooks/useTheme';
import type { JsLibrary, MweBatchSummary } from '../../types/atlas';

interface LibraryOverviewProps {
  readonly library: JsLibrary;
  readonly themeMode: AtlasThemeMode;
  readonly onSelectApi: (apiId: string) => void;
  readonly batchSummary: MweBatchSummary | null;
}

export function LibraryOverview({
  library,
  themeMode,
  onSelectApi,
  batchSummary,
}: LibraryOverviewProps) {
  const diagramTheme = themeMode === 'dark' ? 'cinema-dark' : 'sgk-vietnam';

  const featuredGallery = useMemo(() => {
    const cuComplex = createCoordinationComplex('CuOverview', {
      formula: '[Cu(NH3)4(H2O)2]2+',
      centralMetal: 'Cu',
      oxidationState: 2,
      ligands: [
        { formula: 'NH3', count: 4 },
        { formula: 'H2O', count: 2 },
      ],
      geometry: 'octahedral',
    });

    return [
      {
        apiId: 'buildCrystalLatticeScene',
        title: 'Mạng tinh thể Lập phương tâm diện (FCC)',
        subtitle: 'buildCrystalLatticeScene · 5 lớp SceneIR',
        svg: renderSvg(buildCrystalLatticeScene('FCC', { theme: diagramTheme, width: 520, height: 320 })),
      },
      {
        apiId: 'buildComplexGeometryScene',
        title: 'Phức chất bát diện [Cu(NH₃)₄(H₂O)₂]²⁺',
        subtitle: 'buildComplexGeometryScene · 4 lớp SceneIR',
        svg: renderSvg(buildComplexGeometryScene(cuComplex, { theme: diagramTheme, width: 520, height: 320 })),
      },
      {
        apiId: 'buildCo2PrecipitateScene',
        title: 'Đồ thị sục CO₂ vào dung dịch Ca(OH)₂ + NaOH',
        subtitle: 'buildCo2PrecipitateScene · KaTeX + 3 lớp',
        svg: renderSvg(
          buildCo2PrecipitateScene(
            { co2Moles: 0.35, caOrBaOH2Moles: 0.2, naOrKOHMoles: 0.15 },
            { theme: diagramTheme, width: 520, height: 320 },
          ),
        ),
      },
      {
        apiId: 'buildElectrochemicalCorrosionScene',
        title: 'Sơ đồ Ăn mòn điện hóa pin Fe–C',
        subtitle: 'buildElectrochemicalCorrosionScene · 4 lớp SceneIR',
        svg: renderSvg(
          buildElectrochemicalCorrosionScene({ theme: diagramTheme, width: 520, height: 320 }),
        ),
      },
    ];
  }, [diagramTheme]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 lg:px-8">
      {/* Header & KPI Strip */}
      <section className="space-y-6 border-b border-slate-200 pb-8 dark:border-slate-800">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span>{library.packageName}</span>
              <span aria-hidden="true">·</span>
              <span>v{library.version}</span>
              <span aria-hidden="true">·</span>
              <span>Zero Runtime Dependencies</span>
              <span aria-hidden="true">·</span>
              <span>Pure TypeScript ESM</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 text-balance dark:text-slate-50 sm:text-3xl">
              {library.name} — Trung tâm Kiểm soát API &amp; MWE
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {library.description}
            </p>
          </div>
        </div>

        {/* 4-column quantitative overview strip */}
        <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-4">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Tổng số API &amp; MWE</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {library.itemCount ?? 0}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Trụ cột phân loại</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {library.majorGroups.length}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Subpath exports chuẩn</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              8
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Theme WCAG AA / ErrorCodes</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              12 / 12
            </div>
          </div>
        </div>
      </section>

      {/* Batch MWE Verification Results Panel */}
      {batchSummary && (
        <section
          data-testid="mwe-batch-report"
          className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              {batchSummary.failed === 0 ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
              )}
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Kết quả kiểm định toàn bộ MWE trên Web Worker
              </h2>
            </div>

            <div className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {batchSummary.passed}/{batchSummary.total} passed
              </span>
              <span className="mx-2">·</span>
              <span
                className={
                  batchSummary.failed === 0
                    ? 'font-semibold text-slate-700 dark:text-slate-300'
                    : 'font-semibold text-rose-600 dark:text-rose-400'
                }
              >
                {batchSummary.failed} failed
              </span>
              <span className="mx-2">·</span>
              <span>{batchSummary.totalDurationMs.toFixed(1)} ms</span>
            </div>
          </div>

          <div className="mt-3 max-h-64 overflow-y-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-3 font-medium">API</th>
                  <th className="py-2 pr-3 font-medium">Subpath</th>
                  <th className="py-2 pr-3 font-medium">Trạng thái</th>
                  <th className="py-2 text-right font-medium">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
                {batchSummary.results.map((r) => (
                  <tr key={r.apiId} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-1.5 pr-3">
                      <button
                        type="button"
                        onClick={() => onSelectApi(r.apiId)}
                        className="font-mono text-blue-700 hover:underline dark:text-blue-400"
                      >
                        {r.apiName}
                      </button>
                    </td>
                    <td className="py-1.5 pr-3 font-mono text-slate-500 dark:text-slate-400">
                      {r.subpath}
                    </td>
                    <td className="py-1.5 pr-3 font-mono">
                      {r.ok ? (
                        <span className="text-emerald-700 dark:text-emerald-400">PASS</span>
                      ) : (
                        <span className="text-rose-600 dark:text-rose-400">FAIL: {r.error}</span>
                      )}
                    </td>
                    <td className="py-1.5 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {r.durationMs.toFixed(1)} ms
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Live Featured SceneIR Showcase */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Trực quan hóa SceneIR Đa lớp (Chạy trực tiếp từ fastinorganicchemistry/ir + /svg)
          </h2>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            theme: {diagramTheme}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {featuredGallery.map((card) => (
            <button
              key={card.apiId}
              type="button"
              onClick={() => onSelectApi(card.apiId)}
              className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-colors hover:border-blue-600/60 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
            >
              <div
                className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-950 [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: card.svg }}
              />
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-blue-400">
                    {card.title}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                    {card.subtitle}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700 dark:group-hover:text-blue-400" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 7 Pillars Directory */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          7 Trụ cột API (MAJOR_PILLARS chuẩn guide-003)
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {library.majorGroups.map((pillar) => {
            const count = pillar.groups.reduce((s, g) => s + g.items.length, 0);
            const sampleItems = pillar.groups.flatMap((g) => g.items).slice(0, 5);

            return (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {pillar.name}
                    </h3>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {count} API
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-slate-200/70 pt-3 dark:border-slate-800/70">
                  {sampleItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectApi(item.id)}
                      className="font-mono text-xs text-blue-700 hover:underline dark:text-blue-400"
                    >
                      {item.name}
                    </button>
                  ))}
                  {count > sampleItems.length && (
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                      +{count - sampleItems.length} khác
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
