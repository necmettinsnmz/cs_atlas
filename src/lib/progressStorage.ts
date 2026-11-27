import { z } from 'zod';
import type { LearningStatus, UserProgressExport } from '../types/atlas';
import { NODE_MAP } from '../data';

export const PROGRESS_STORAGE_KEY = 'cs-atlas-user-progress-v1';

const PersistedStatusSchema = z.enum(['review', 'learned']);

export const ProgressExportSchema = z.object({
  version: z.literal(1),
  exportedAt: z.string().optional(),
  starredIds: z.array(z.string()),
  statusById: z.record(z.string(), PersistedStatusSchema),
  notesById: z.record(z.string(), z.string()),
});

export interface LoadedProgress {
  starredIds: Set<string>;
  statusById: Record<string, LearningStatus>;
  notesById: Record<string, string>;
}

function sanitizeLoaded(raw: z.infer<typeof ProgressExportSchema>): LoadedProgress {
  const starredIds = new Set<string>(
    raw.starredIds.filter((id) => Boolean(NODE_MAP[id])),
  );

  const statusById: Record<string, LearningStatus> = {};
  for (const [id, status] of Object.entries(raw.statusById)) {
    if (NODE_MAP[id]) {
      statusById[id] = status;
    }
  }

  const notesById: Record<string, string> = {};
  for (const [id, note] of Object.entries(raw.notesById)) {
    if (NODE_MAP[id] && note.trim().length > 0) {
      notesById[id] = note;
    }
  }

  return { starredIds, statusById, notesById };
}

export function loadProgress(): LoadedProgress {
  const empty: LoadedProgress = {
    starredIds: new Set<string>(),
    statusById: {},
    notesById: {},
  };

  if (typeof window === 'undefined') return empty;

  try {
    const rawText = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!rawText) return empty;
    const parsedJson = JSON.parse(rawText);
    const validated = ProgressExportSchema.safeParse(parsedJson);
    if (!validated.success) return empty;
    return sanitizeLoaded(validated.data);
  } catch {
    return empty;
  }
}

export function serializeProgress(state: {
  starredIds: Set<string>;
  statusById: Record<string, LearningStatus>;
  notesById: Record<string, string>;
}): string {
  const cleanStatus: Record<string, Exclude<LearningStatus, 'none'>> = {};
  for (const [id, status] of Object.entries(state.statusById)) {
    if (status === 'review' || status === 'learned') {
      cleanStatus[id] = status;
    }
  }

  const cleanNotes: Record<string, string> = {};
  for (const [id, note] of Object.entries(state.notesById)) {
    if (note.trim().length > 0) {
      cleanNotes[id] = note;
    }
  }

  const payload: UserProgressExport = {
    version: 1,
    exportedAt: new Date().toISOString(),
    starredIds: Array.from(state.starredIds).sort(),
    statusById: cleanStatus,
    notesById: cleanNotes,
  };

  return JSON.stringify(payload, null, 2);
}

export function saveProgress(state: {
  starredIds: Set<string>;
  statusById: Record<string, LearningStatus>;
  notesById: Record<string, string>;
}): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, serializeProgress(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function parseProgressImport(
  jsonText: string,
): { ok: true; data: LoadedProgress } | { ok: false; error: string } {
  try {
    const parsedJson = JSON.parse(jsonText);
    const validated = ProgressExportSchema.safeParse(parsedJson);
    if (!validated.success) {
      return { ok: false, error: validated.error.message };
    }
    return { ok: true, data: sanitizeLoaded(validated.data) };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid JSON',
    };
  }
}
