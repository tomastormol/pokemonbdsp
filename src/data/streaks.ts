import { useCallback, useSyncExternalStore } from "react";

/** Una racha: empieza con la primera victoria y termina con una derrota. */
export interface Run {
  id: string;
  teamId: string;
  start: string; // ISO
  end?: string; // ISO; sin valor = racha en curso
  wins: number;
  note?: string;
  /** Última modificación (ISO). Sirve para fusionar datos de varios dispositivos. */
  u?: string;
}

export interface StreakData {
  version: 1;
  runs: Run[];
  /** Ids de rachas borradas, para que el borrado también llegue a los otros dispositivos. */
  deleted?: string[];
  selectedTeam?: string;
  /** Nombres de entrenador tal como salen en tu juego, por nombre original. Nombre vacío = alias quitado. */
  aliases?: Record<string, { name: string; u: string }>;
}

const KEY = "torre-bdsp-rachas-v1";
const EMPTY: StreakData = { version: 1, runs: [], deleted: [] };

function load(): StreakData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as StreakData;
    return Array.isArray(parsed.runs) ? { deleted: [], ...parsed } : EMPTY;
  } catch {
    return EMPTY;
  }
}

function save(data: StreakData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* almacenamiento no disponible: se mantiene en memoria */
  }
}

// ── Almacén compartido por toda la web ──────────────────────────────
let state: StreakData = load();
const listeners = new Set<() => void>();
let onLocalChange: (() => void) | null = null;

export function getStreakData() {
  return state;
}

/** Cambia los datos. Si `fromSync` es falso, avisa al sincronizador para que los suba. */
export function setStreakData(next: StreakData, fromSync = false) {
  state = next;
  save(next);
  listeners.forEach((l) => l());
  if (!fromSync) onLocalChange?.();
}

export function setLocalChangeHandler(fn: (() => void) | null) {
  onLocalChange = fn;
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

// Sincroniza si la web está abierta en otra pestaña del mismo navegador.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      state = load();
      listeners.forEach((l) => l());
    }
  });
}

/** Junta los datos de dos dispositivos sin perder rachas: gana la versión modificada más tarde. */
export function mergeData(local: StreakData, remote: StreakData): StreakData {
  const deleted = new Set([...(local.deleted ?? []), ...(remote.deleted ?? [])]);
  const byId = new Map<string, Run>();
  for (const r of [...(remote.runs ?? []), ...(local.runs ?? [])]) {
    if (deleted.has(r.id)) continue;
    const prev = byId.get(r.id);
    const stamp = (x: Run) => x.u ?? x.end ?? x.start;
    if (!prev || stamp(r) > stamp(prev)) byId.set(r.id, r);
  }
  // Solo puede haber una racha en curso por equipo: si hay varias (apuntadas en dos dispositivos
  // a la vez), sigue la modificada más tarde y las demás se dan por cerradas.
  const runs = [...byId.values()].sort((a, b) => a.start.localeCompare(b.start));
  const stampOf = (x: Run) => x.u ?? x.start;
  const activeByTeam = new Map<string, Run>();
  for (const r of runs) {
    if (r.end) continue;
    const prev = activeByTeam.get(r.teamId);
    if (!prev || stampOf(r) > stampOf(prev)) activeByTeam.set(r.teamId, r);
  }
  for (let i = 0; i < runs.length; i++) {
    const r = runs[i];
    if (!r.end && activeByTeam.get(r.teamId) !== r) runs[i] = { ...r, end: stampOf(r) };
  }
  const aliases: Record<string, { name: string; u: string }> = { ...(remote.aliases ?? {}) };
  for (const [k, v] of Object.entries(local.aliases ?? {})) {
    if (!aliases[k] || v.u > aliases[k].u) aliases[k] = v;
  }
  return { version: 1, runs, deleted: [...deleted], selectedTeam: local.selectedTeam, aliases };
}

export function sameRuns(a: StreakData, b: StreakData) {
  const key = (d: StreakData) =>
    JSON.stringify([
      [...d.runs].sort((x, y) => x.id.localeCompare(y.id)),
      [...(d.deleted ?? [])].sort(),
      Object.entries(d.aliases ?? {}).sort(([a], [b]) => a.localeCompare(b)),
    ]);
  return key(a) === key(b);
}

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
const now = () => new Date().toISOString();

export function isValidData(x: unknown): x is StreakData {
  if (!x || typeof x !== "object") return false;
  const d = x as StreakData;
  return (
    Array.isArray(d.runs) &&
    d.runs.every((r) => typeof r.id === "string" && typeof r.teamId === "string" && typeof r.wins === "number")
  );
}

export function useStreaks() {
  const data = useSyncExternalStore(subscribe, getStreakData);

  const update = useCallback((fn: (d: StreakData) => StreakData) => setStreakData(fn(getStreakData())), []);

  const active = useCallback((teamId: string) => data.runs.find((r) => r.teamId === teamId && !r.end), [data]);

  const addWin = (teamId: string) =>
    update((d) => {
      const cur = d.runs.find((r) => r.teamId === teamId && !r.end);
      if (cur) return { ...d, runs: d.runs.map((r) => (r === cur ? { ...r, wins: r.wins + 1, u: now() } : r)) };
      return { ...d, runs: [...d.runs, { id: newId(), teamId, start: now(), wins: 1, u: now() }] };
    });

  const undoWin = (teamId: string) =>
    update((d) => {
      const cur = d.runs.find((r) => r.teamId === teamId && !r.end);
      if (!cur) return d;
      if (cur.wins <= 1)
        return { ...d, runs: d.runs.filter((r) => r !== cur), deleted: [...(d.deleted ?? []), cur.id] };
      return { ...d, runs: d.runs.map((r) => (r === cur ? { ...r, wins: r.wins - 1, u: now() } : r)) };
    });

  /** Cierra la racha en curso con una derrota. Si no había racha, guarda una de 0 victorias. */
  const addLoss = (teamId: string, note: string) =>
    update((d) => {
      const t = now();
      const cur = d.runs.find((r) => r.teamId === teamId && !r.end);
      const clean = note.trim() || undefined;
      if (cur) return { ...d, runs: d.runs.map((r) => (r === cur ? { ...r, end: t, note: clean, u: t } : r)) };
      return { ...d, runs: [...d.runs, { id: newId(), teamId, start: t, end: t, wins: 0, note: clean, u: t }] };
    });

  const removeRun = (id: string) =>
    update((d) => ({ ...d, runs: d.runs.filter((r) => r.id !== id), deleted: [...(d.deleted ?? []), id] }));

  /** Guarda cómo se llama un entrenador en tu juego (vacío = quitar). */
  const setAlias = (original: string, name: string) =>
    update((d) => ({ ...d, aliases: { ...(d.aliases ?? {}), [original]: { name: name.trim(), u: now() } } }));

  const aliasOf = (original: string) => data.aliases?.[original]?.name || "";

  const selectTeam = (teamId: string) => setStreakData({ ...getStreakData(), selectedTeam: teamId }, true);

  const replaceAll = (next: StreakData) =>
    update(() => ({
      ...next,
      version: 1,
      deleted: next.deleted ?? [],
      runs: next.runs.map((r) => ({ ...r, u: r.u ?? now() })),
    }));

  const statsFor = (teamId: string) => {
    const runs = data.runs.filter((r) => r.teamId === teamId);
    return {
      current: runs.find((r) => !r.end)?.wins ?? 0,
      best: runs.reduce((m, r) => Math.max(m, r.wins), 0),
      total: runs.reduce((s, r) => s + r.wins, 0),
      finished: runs.filter((r) => r.end).length,
    };
  };

  return { data, active, addWin, undoWin, addLoss, removeRun, selectTeam, replaceAll, statsFor, setAlias, aliasOf };
}
