import type { JsLibrary } from '../../types/atlas';

interface LibrarySwitcherProps {
  readonly libraries: readonly JsLibrary[];
  readonly activeLibraryId: string;
  readonly onSelectLibrary: (id: string) => void;
}

export function LibrarySwitcher({
  libraries,
  activeLibraryId,
  onSelectLibrary,
}: LibrarySwitcherProps) {
  const active = libraries.find((l) => l.id === activeLibraryId) ?? libraries[0]!;

  return (
    <div className="border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {active.name}
        </span>
        <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
          v{active.version}
        </span>
      </div>
      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-mono">{active.packageName}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{active.itemCount ?? 0} API</span>
      </div>

      {libraries.length > 1 && (
        <label className="mt-2.5 block">
          <span className="sr-only">Chọn gói thư viện</span>
          <select
            value={activeLibraryId}
            onChange={(e) => onSelectLibrary(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {libraries.map((lib) => (
              <option key={lib.id} value={lib.id}>
                {lib.packageName} (v{lib.version})
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
