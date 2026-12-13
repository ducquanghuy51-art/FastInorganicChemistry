import { Check, ChevronDown, ChevronRight, Home, Search, X } from 'lucide-react';
import type { JsLibrary, JsMajorGroup, MweBatchSummary } from '../../types/atlas';
import { LibrarySwitcher } from './LibrarySwitcher';

interface SidebarProps {
  readonly libraries: readonly JsLibrary[];
  readonly activeLibrary: JsLibrary;
  readonly onSelectLibrary: (id: string) => void;
  readonly filteredMajorGroups: readonly JsMajorGroup[];
  readonly expandedPillars: ReadonlySet<string>;
  readonly onTogglePillar: (pillarId: string) => void;
  readonly selectedApiId: string | null;
  readonly onSelectApi: (apiId: string | null) => void;
  readonly searchQuery: string;
  readonly onSearchChange: (q: string) => void;
  readonly batchSummary: MweBatchSummary | null;
  readonly onCloseMobile?: () => void;
}

export function Sidebar({
  libraries,
  activeLibrary,
  onSelectLibrary,
  filteredMajorGroups,
  expandedPillars,
  onTogglePillar,
  selectedApiId,
  onSelectApi,
  searchQuery,
  onSearchChange,
  batchSummary,
  onCloseMobile,
}: SidebarProps) {
  const statusById = new Map(
    batchSummary?.results.map((r) => [r.apiId, r.ok]) ?? [],
  );

  const handlePickApi = (id: string | null) => {
    onSelectApi(id);
    onCloseMobile?.();
  };

  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950">
      <LibrarySwitcher
        libraries={libraries}
        activeLibraryId={activeLibrary.id}
        onSelectLibrary={onSelectLibrary}
      />

      <div className="border-b border-slate-200 p-3 dark:border-slate-800">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm API, subpath, chuyên đề..."
            aria-label="Tìm kiếm API"
            className="w-full rounded-md border border-slate-200 bg-white py-1.5 pl-8 pr-7 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Xóa tìm kiếm"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => handlePickApi(null)}
          className={`mt-2 flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
            selectedApiId === null
              ? 'bg-blue-700 text-white dark:bg-blue-600'
              : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-900'
          }`}
        >
          <Home className="h-3.5 w-3.5 shrink-0" />
          <span>Tổng quan thư viện</span>
        </button>
      </div>

      <nav aria-label="Danh mục 7 Trụ cột API" className="flex-1 overflow-y-auto px-2 py-3">
        {filteredMajorGroups.length === 0 ? (
          <div className="px-3 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Không tìm thấy API khớp với &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="space-y-2">
            {filteredMajorGroups.map((pillar) => {
              const isOpen = searchQuery.trim().length > 0 || expandedPillars.has(pillar.id);
              const pillarCount = pillar.groups.reduce((s, g) => s + g.items.length, 0);

              return (
                <div key={pillar.id} className="border-b border-slate-200/70 pb-2 last:border-b-0 dark:border-slate-800/70">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => onTogglePillar(pillar.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs font-semibold text-slate-800 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-900"
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      {isOpen ? (
                        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      )}
                      <span className="truncate">{pillar.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-normal tabular-nums text-slate-500 dark:text-slate-400">
                      {pillarCount}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-1 space-y-2 pl-3">
                      {pillar.groups.map((group) => (
                        <div key={group.id}>
                          <div className="px-2 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {group.name}
                          </div>
                          <ul className="space-y-0.5">
                            {group.items.map((item) => {
                              const isSelected = selectedApiId === item.id;
                              const checkStatus = statusById.get(item.id);

                              return (
                                <li key={item.id}>
                                  <button
                                    type="button"
                                    onClick={() => handlePickApi(item.id)}
                                    className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left font-mono text-xs transition-colors ${
                                      isSelected
                                        ? 'bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                                        : 'text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-900'
                                    }`}
                                  >
                                    <span className="truncate">{item.name}</span>
                                    <span className="flex shrink-0 items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500">
                                      <span>{item.subpath === '.' ? 'root' : item.subpath.replace('./', '')}</span>
                                      {checkStatus === true && (
                                        <Check
                                          aria-label="Đạt"
                                          className="h-3 w-3 text-emerald-600 dark:text-emerald-400"
                                        />
                                      )}
                                      {checkStatus === false && (
                                        <X
                                          aria-label="Lỗi"
                                          className="h-3 w-3 text-rose-600 dark:text-rose-400"
                                        />
                                      )}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </nav>
    </aside>
  );
}
