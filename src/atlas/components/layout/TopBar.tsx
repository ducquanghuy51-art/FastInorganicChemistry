import { CheckCircle2, Menu, Moon, Play, Sun, XCircle } from 'lucide-react';
import type { AtlasThemeMode } from '../../hooks/useTheme';
import type { JsApiItem, JsLibrary, MweBatchSummary } from '../../types/atlas';

interface TopBarProps {
  readonly library: JsLibrary;
  readonly activeApi: JsApiItem | null;
  readonly onGoHome: () => void;
  readonly themeMode: AtlasThemeMode;
  readonly onToggleTheme: () => void;
  readonly isRunningAll: boolean;
  readonly progressText: string | null;
  readonly batchSummary: MweBatchSummary | null;
  readonly onRunAllMwes: () => void;
  readonly onOpenMobileMenu: () => void;
}

export function TopBar({
  library,
  activeApi,
  onGoHome,
  themeMode,
  onToggleTheme,
  isRunningAll,
  progressText,
  batchSummary,
  onRunAllMwes,
  onOpenMobileMenu,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95 lg:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Mở danh mục API"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav aria-label="Đường dẫn điều hướng" className="flex min-w-0 items-center gap-2 text-sm">
          <button
            type="button"
            onClick={onGoHome}
            className="whitespace-nowrap font-semibold tracking-tight text-slate-900 hover:text-blue-700 dark:text-slate-100 dark:hover:text-blue-400"
          >
            JSAtlas
          </button>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
            /
          </span>
          <button
            type="button"
            onClick={onGoHome}
            className="truncate whitespace-nowrap font-mono text-xs text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            {library.packageName}
          </button>
          {activeApi && (
            <>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                /
              </span>
              <span className="truncate font-mono text-xs font-medium text-blue-700 dark:text-blue-400">
                {activeApi.name}
              </span>
            </>
          )}
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {batchSummary && !isRunningAll && (
          <div
            data-testid="mwe-summary-status"
            className="hidden items-center gap-1.5 font-mono text-xs tabular-nums sm:flex"
          >
            {batchSummary.failed === 0 ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            )}
            <span
              className={
                batchSummary.failed === 0
                  ? 'font-medium text-emerald-700 dark:text-emerald-400'
                  : 'font-medium text-rose-700 dark:text-rose-400'
              }
            >
              {batchSummary.passed}/{batchSummary.total} passed · {batchSummary.failed} failed
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={onRunAllMwes}
          disabled={isRunningAll}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-blue-700 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <Play className="h-3.5 w-3.5" />
          <span>{isRunningAll ? (progressText ?? 'Đang kiểm định...') : 'Chạy kiểm định tất cả MWE'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={themeMode === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {themeMode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
