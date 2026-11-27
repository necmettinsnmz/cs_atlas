import { create } from 'zustand';
import type { Locale, ReadingMode, Theme } from '../types/atlas';
import { ALL_NODES, GUIDED_TOURS, getAncestors } from '../data';

export interface ActiveTourState {
  tourId: string;
  stepIndex: number;
}

export interface CameraRequest {
  targetId: string | 'fit';
  seq: number;
}

interface AtlasState {
  locale: Locale;
  theme: Theme;
  readingMode: ReadingMode;
  expandedIds: Set<string>;
  selectedNodeId: string | null;
  showCrossLinks: boolean;
  searchOpen: boolean;
  activeTour: ActiveTourState | null;
  cameraRequest: CameraRequest;

  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
  setReadingMode: (mode: ReadingMode) => void;
  toggleCrossLinks: () => void;
  setSearchOpen: (open: boolean) => void;
  toggleExpand: (id: string) => void;
  expandAll: () => void;
  collapseToOverview: () => void;
  selectNode: (id: string | null) => void;
  focusNode: (id: string) => void;
  startTour: (tourId: string) => void;
  nextTourStep: () => void;
  prevTourStep: () => void;
  stopTour: () => void;
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'tr';
  const stored = window.localStorage.getItem('cs-atlas-locale');
  return stored === 'en' ? 'en' : 'tr';
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('cs-atlas-theme');
  return stored === 'light' ? 'light' : 'dark';
}

function applyThemeClass(theme: Theme) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

const initialTheme = getInitialTheme();
applyThemeClass(initialTheme);

export const useAtlasStore = create<AtlasState>((set, get) => ({
  locale: getInitialLocale(),
  theme: initialTheme,
  readingMode: 'intuition',
  expandedIds: new Set(['root']),
  selectedNodeId: null,
  showCrossLinks: true,
  searchOpen: false,
  activeTour: null,
  cameraRequest: { targetId: 'fit', seq: 1 },

  setLocale: (locale) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('cs-atlas-locale', locale);
    }
    set({ locale });
  },

  toggleTheme: () => {
    const next: Theme = get().theme === 'dark' ? 'light' : 'dark';
    applyThemeClass(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('cs-atlas-theme', next);
    }
    set({ theme: next });
  },

  setReadingMode: (readingMode) => set({ readingMode }),

  toggleCrossLinks: () => set((s) => ({ showCrossLinks: !s.showCrossLinks })),

  setSearchOpen: (searchOpen) => set({ searchOpen }),

  toggleExpand: (id) =>
    set((s) => {
      const next = new Set(s.expandedIds);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return {
        expandedIds: next,
        cameraRequest: { targetId: id, seq: s.cameraRequest.seq + 1 },
      };
    }),

  expandAll: () =>
    set((s) => ({
      expandedIds: new Set(ALL_NODES.map((n) => n.id)),
      cameraRequest: { targetId: 'fit', seq: s.cameraRequest.seq + 1 },
    })),

  collapseToOverview: () =>
    set((s) => ({
      expandedIds: new Set(['root']),
      selectedNodeId: null,
      activeTour: null,
      cameraRequest: { targetId: 'fit', seq: s.cameraRequest.seq + 1 },
    })),

  selectNode: (id) => set({ selectedNodeId: id }),

  focusNode: (id) =>
    set((s) => {
      const next = new Set(s.expandedIds);
      const ancestors = getAncestors(id);
      for (let i = 0; i < ancestors.length - 1; i++) {
        next.add(ancestors[i].id);
      }
      return {
        expandedIds: next,
        selectedNodeId: id,
        searchOpen: false,
        cameraRequest: { targetId: id, seq: s.cameraRequest.seq + 1 },
      };
    }),

  startTour: (tourId) => {
    const tour = GUIDED_TOURS.find((t) => t.id === tourId);
    if (!tour || tour.steps.length === 0) return;

    set((s) => {
      const next = new Set(s.expandedIds);
      for (const step of tour.steps) {
        const ancestors = getAncestors(step.nodeId);
        for (let i = 0; i < ancestors.length - 1; i++) {
          next.add(ancestors[i].id);
        }
      }
      const firstNodeId = tour.steps[0].nodeId;
      return {
        expandedIds: next,
        activeTour: { tourId, stepIndex: 0 },
        selectedNodeId: null,
        cameraRequest: { targetId: firstNodeId, seq: s.cameraRequest.seq + 1 },
      };
    });
  },

  nextTourStep: () => {
    const { activeTour, cameraRequest } = get();
    if (!activeTour) return;
    const tour = GUIDED_TOURS.find((t) => t.id === activeTour.tourId);
    if (!tour) return;

    const nextIdx = Math.min(activeTour.stepIndex + 1, tour.steps.length - 1);
    set({
      activeTour: { ...activeTour, stepIndex: nextIdx },
      cameraRequest: {
        targetId: tour.steps[nextIdx].nodeId,
        seq: cameraRequest.seq + 1,
      },
    });
  },

  prevTourStep: () => {
    const { activeTour, cameraRequest } = get();
    if (!activeTour) return;
    const tour = GUIDED_TOURS.find((t) => t.id === activeTour.tourId);
    if (!tour) return;

    const prevIdx = Math.max(activeTour.stepIndex - 1, 0);
    set({
      activeTour: { ...activeTour, stepIndex: prevIdx },
      cameraRequest: {
        targetId: tour.steps[prevIdx].nodeId,
        seq: cameraRequest.seq + 1,
      },
    });
  },

  stopTour: () => set({ activeTour: null }),
}));
