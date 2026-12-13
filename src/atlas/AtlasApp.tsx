import { X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { ApiDetail } from './components/detail/ApiDetail';
import { TopBar } from './components/layout/TopBar';
import { LibraryOverview } from './components/overview/LibraryOverview';
import { Sidebar } from './components/sidebar/Sidebar';
import { LIBRARIES } from './data/libraries';
import { useLibraryExplorer } from './hooks/useLibraryExplorer';
import { useTheme } from './hooks/useTheme';
import { runAllMwes } from './runtime/workerRunner';
import type { MweBatchSummary } from './types/atlas';

export function AtlasApp() {
  const { mode, toggleTheme } = useTheme();
  const {
    activeLibrary,
    allItems,
    activeApi,
    selectedApiId,
    searchQuery,
    setSearchQuery,
    expandedPillars,
    togglePillar,
    filteredMajorGroups,
    selectLibrary,
    selectApi,
  } = useLibraryExplorer(LIBRARIES);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isRunningAll, setIsRunningAll] = useState(false);
  const [progressText, setProgressText] = useState<string | null>(null);
  const [batchSummary, setBatchSummary] = useState<MweBatchSummary | null>(null);

  const handleRunAllMwes = useCallback(async () => {
    if (isRunningAll) return;
    setIsRunningAll(true);
    setProgressText(`0/${allItems.length}...`);
    try {
      const summary = await runAllMwes(allItems, (completed, total) => {
        setProgressText(`${completed}/${total}...`);
      });
      setBatchSummary(summary);
      selectApi(null); // Show full verification report on overview
    } finally {
      setIsRunningAll(false);
      setProgressText(null);
    }
  }, [allItems, isRunningAll, selectApi]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <div className="hidden h-full lg:block">
        <Sidebar
          libraries={LIBRARIES}
          activeLibrary={activeLibrary}
          onSelectLibrary={selectLibrary}
          filteredMajorGroups={filteredMajorGroups}
          expandedPillars={expandedPillars}
          onTogglePillar={togglePillar}
          selectedApiId={selectedApiId}
          onSelectApi={selectApi}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          batchSummary={batchSummary}
        />
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Danh mục API">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full max-w-[85vw]">
            <Sidebar
              libraries={LIBRARIES}
              activeLibrary={activeLibrary}
              onSelectLibrary={selectLibrary}
              filteredMajorGroups={filteredMajorGroups}
              expandedPillars={expandedPillars}
              onTogglePillar={togglePillar}
              selectedApiId={selectedApiId}
              onSelectApi={selectApi}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              batchSummary={batchSummary}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Đóng danh mục API"
              className="ml-2 mt-3 flex h-9 w-9 items-center justify-center rounded-md bg-white text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar
          library={activeLibrary}
          activeApi={activeApi}
          onGoHome={() => selectApi(null)}
          themeMode={mode}
          onToggleTheme={toggleTheme}
          isRunningAll={isRunningAll}
          progressText={progressText}
          batchSummary={batchSummary}
          onRunAllMwes={() => void handleRunAllMwes()}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 overflow-y-auto">
          {activeApi ? (
            <ApiDetail
              api={activeApi}
              onSelectApi={(id) => selectApi(id)}
              onBackHome={() => selectApi(null)}
            />
          ) : (
            <LibraryOverview
              library={activeLibrary}
              themeMode={mode}
              onSelectApi={(id) => selectApi(id)}
              batchSummary={batchSummary}
            />
          )}
        </main>
      </div>
    </div>
  );
}
