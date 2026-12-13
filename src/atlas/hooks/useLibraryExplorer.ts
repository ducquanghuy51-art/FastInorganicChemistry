import { useCallback, useMemo, useState } from 'react';
import type { JsApiItem, JsLibrary, JsMajorGroup } from '../types/atlas';

export function useLibraryExplorer(libraries: readonly JsLibrary[]) {
  const [selectedLibraryId, setSelectedLibraryId] = useState<string>(libraries[0]?.id ?? '');
  const [selectedApiId, setSelectedApiId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedPillars, setExpandedPillars] = useState<ReadonlySet<string>>(() => {
    const lib = libraries[0];
    return new Set(lib ? lib.majorGroups.map((mg) => mg.id) : []);
  });

  const activeLibrary = useMemo(
    () => libraries.find((l) => l.id === selectedLibraryId) ?? libraries[0]!,
    [libraries, selectedLibraryId],
  );

  const allItems = useMemo(() => {
    const list: JsApiItem[] = [];
    for (const pillar of activeLibrary.majorGroups) {
      for (const group of pillar.groups) {
        for (const item of group.items) {
          list.push(item);
        }
      }
    }
    return list;
  }, [activeLibrary]);

  const activeApi = useMemo(
    () => (selectedApiId ? allItems.find((item) => item.id === selectedApiId) ?? null : null),
    [allItems, selectedApiId],
  );

  const filteredMajorGroups = useMemo((): readonly JsMajorGroup[] => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeLibrary.majorGroups;

    const result: JsMajorGroup[] = [];
    for (const pillar of activeLibrary.majorGroups) {
      const matchedGroups = pillar.groups
        .map((g) => ({
          ...g,
          items: g.items.filter(
            (item) =>
              item.name.toLowerCase().includes(q) ||
              item.title.toLowerCase().includes(q) ||
              item.summary.toLowerCase().includes(q) ||
              item.subpath.toLowerCase().includes(q) ||
              item.kind.toLowerCase().includes(q),
          ),
        }))
        .filter((g) => g.items.length > 0);

      if (matchedGroups.length > 0) {
        result.push({ ...pillar, groups: matchedGroups });
      }
    }
    return result;
  }, [activeLibrary, searchQuery]);

  const togglePillar = useCallback((pillarId: string) => {
    setExpandedPillars((prev) => {
      const next = new Set(prev);
      if (next.has(pillarId)) {
        next.delete(pillarId);
      } else {
        next.add(pillarId);
      }
      return next;
    });
  }, []);

  const selectLibrary = useCallback(
    (libId: string) => {
      setSelectedLibraryId(libId);
      setSelectedApiId(null);
      setSearchQuery('');
      const target = libraries.find((l) => l.id === libId);
      if (target) {
        setExpandedPillars(new Set(target.majorGroups.map((mg) => mg.id)));
      }
    },
    [libraries],
  );

  const selectApi = useCallback((apiId: string | null) => {
    setSelectedApiId(apiId);
  }, []);

  return {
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
  };
}
