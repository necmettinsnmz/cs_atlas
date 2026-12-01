import { create } from 'zustand';
import type { LearningStatus, LensId, Locale, ReadingMode, Theme } from '../types/atlas';
import { ALL_NODES, GUIDED_TOURS, NODE_MAP, getAncestors } from '../data';
import {
  loadProgress,
  parseProgressImport,
  saveProgress,
  serializeProgress,
} from '../lib/progressStorage';

export interface ActiveTourState {
  tourId: string;
  stepIndex: number;
}

export interface CameraRequest {
  targetId: string | 'fit';
  mode: 'fit' | 'node' | 'subtree';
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
  progressOpen: boolean;
  activeTour: ActiveTourState | null;
  activeLens: LensId;
  starredIds: Set<string>;
  statusById: Record<string, LearningStatus>;
  notesById: Record<string, string>;
  cameraRequest: CameraRequest;

  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
  setReadingMode: (mode: ReadingMode) => void;
  toggleCrossLinks: () => void;
  setSearchOpen: (open: boolean) => void;
  setProgressOpen: (open: boolean) => void;
  setActiveLens: (lensId: LensId) => void;
  toggleStar: (id: string) => void;
  setNodeStatus: (id: string, status: LearningStatus) => void;
  setNodeNote: (id: string, note: string) => void;
  exportProgressJson: () => string;
  importProgressJson: (jsonText: string) => { ok: true } | { ok: false; error: string };
  resetProgress: () => void;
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

const LOCALE_STORAGE_KEY = 'cs-atlas-locale-v2';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return stored === 'tr' ? 'tr' : 'en';
}

function applyLocaleAttr(locale: Locale) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = locale;
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'botanical';
  const stored = window.localStorage.getItem('cs-atlas-theme-v2');
  if (stored === 'dark' || stored === 'light' || stored === 'botanical') {
    return stored;
  }
  return 'botanical';
}

function applyThemeClass(theme: Theme) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.classList.toggle('theme-botanical', theme === 'botanical');
}

const initialLocale = getInitialLocale();
applyLocaleAttr(initialLocale);
const initialTheme = getInitialTheme();
applyThemeClass(initialTheme);
const initialProgress = loadProgress();

export const useAtlasStore = create<AtlasState>((set, get) => ({
  locale: initialLocale,
  theme: initialTheme,
  readingMode: 'intuition',
  expandedIds: new Set(['root']),
  selectedNodeId: null,
  showCrossLinks: true,
  searchOpen: false,
  progressOpen: false,
  activeTour: null,
  activeLens: 'all',
  starredIds: initialProgress.starredIds,
  statusById: initialProgress.statusById,
  notesById: initialProgress.notesById,
  cameraRequest: { targetId: 'fit', mode: 'fit', seq: 1 },

  setLocale: (locale) => {
    applyLocaleAttr(locale);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }
    set({ locale });
  },

  toggleTheme: () => {
    const order: Theme[] = ['botanical', 'dark', 'light'];
    const current = get().theme;
    const next = order[(order.indexOf(current) + 1) % order.length];
    applyThemeClass(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('cs-atlas-theme-v2', next);
    }
    set({ theme: next });
  },

  setReadingMode: (readingMode) => set({ readingMode }),

  toggleCrossLinks: () => set((s) => ({ showCrossLinks: !s.showCrossLinks })),

  setSearchOpen: (searchOpen) => set({ searchOpen }),

  setProgressOpen: (progressOpen) => set({ progressOpen }),

  setActiveLens: (activeLens) =>
    set((s) => ({
      activeLens,
      cameraRequest: { targetId: 'fit', mode: 'fit', seq: s.cameraRequest.seq + 1 },
    })),

  toggleStar: (id) =>
    set((s) => {
      const next = new Set(s.starredIds);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      saveProgress({
        starredIds: next,
        statusById: s.statusById,
        notesById: s.notesById,
      });
      return { starredIds: next };
    }),

  setNodeStatus: (id, status) =>
    set((s) => {
      const next = { ...s.statusById };
      if (status === 'none') {
        delete next[id];
      } else {
        next[id] = status;
      }
      saveProgress({
        starredIds: s.starredIds,
        statusById: next,
        notesById: s.notesById,
      });
      return { statusById: next };
    }),

  setNodeNote: (id, note) =>
    set((s) => {
      const next = { ...s.notesById };
      if (note.trim().length === 0) {
        delete next[id];
      } else {
        next[id] = note;
      }
      saveProgress({
        starredIds: s.starredIds,
        statusById: s.statusById,
        notesById: next,
      });
      return { notesById: next };
    }),

  exportProgressJson: () => {
    const { starredIds, statusById, notesById } = get();
    return serializeProgress({ starredIds, statusById, notesById });
  },

  importProgressJson: (jsonText) => {
    const parsed = parseProgressImport(jsonText);
    if (!parsed.ok) return parsed;
    saveProgress(parsed.data);
    set({
      starredIds: parsed.data.starredIds,
      statusById: parsed.data.statusById,
      notesById: parsed.data.notesById,
    });
    return { ok: true };
  },

  resetProgress: () => {
    const empty = {
      starredIds: new Set<string>(),
      statusById: {} as Record<string, LearningStatus>,
      notesById: {} as Record<string, string>,
    };
    saveProgress(empty);
    set(empty);
  },

  toggleExpand: (id) =>
    set((s) => {
      const next = new Set(s.expandedIds);
      const isCollapsing = next.has(id);
      if (isCollapsing) {
        next.delete(id);
      } else {
        next.add(id);
      }
      // When collapsing a branch, smoothly re-center on its parent branch above
      const parentId = NODE_MAP[id]?.parentId;
      const focusTargetId = isCollapsing ? (parentId ?? id) : id;
      return {
        expandedIds: next,
        cameraRequest: {
          targetId: focusTargetId,
          mode: 'subtree',
          seq: s.cameraRequest.seq + 1,
        },
      };
    }),

  expandAll: () =>
    set((s) => ({
      expandedIds: new Set(ALL_NODES.map((n) => n.id)),
      cameraRequest: { targetId: 'fit', mode: 'fit', seq: s.cameraRequest.seq + 1 },
    })),

  collapseToOverview: () =>
    set((s) => ({
      expandedIds: new Set(['root']),
      selectedNodeId: null,
      activeTour: null,
      cameraRequest: { targetId: 'fit', mode: 'fit', seq: s.cameraRequest.seq + 1 },
    })),

  selectNode: (id) => set({ selectedNodeId: id, readingMode: 'intuition' }),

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
        readingMode: 'intuition',
        searchOpen: false,
        progressOpen: false,
        cameraRequest: { targetId: id, mode: 'node', seq: s.cameraRequest.seq + 1 },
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
        cameraRequest: { targetId: firstNodeId, mode: 'node', seq: s.cameraRequest.seq + 1 },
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
        mode: 'node',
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
        mode: 'node',
        seq: cameraRequest.seq + 1,
      },
    });
  },

  stopTour: () => set({ activeTour: null }),
}));
