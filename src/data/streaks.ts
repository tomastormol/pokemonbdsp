import { useCallback, useEffect, useState } from "react";

/** Una racha: empieza con la primera victoria y termina con una derrota. */
export interface Run {
  id: string;
  teamId: string;
  start: string; // ISO
  end?: string; // ISO; sin valor = racha en curso
  wins: number;
  note?: string;
}

export interface StreakData {
  version: 1;
  runs: Run[];
  selectedTeam?: string;
}

const KEY = "torre-bdsp-rachas-v1";
const EMPTY: StreakData = { version: 1, runs: [] };

function load(): StreakData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as StreakData;
    return Array.isArray(parsed.runs) ? parsed : EMPTY;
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

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export function isValidData(x: unknown): x is StreakData {
  if (!x || typeof x !== "object") return false;
  const d = x as StreakData;
  return (
    Array.isArray(d.runs) &&
    d.runs.every((r) => typeof r.id === "string" && typeof r.teamId === "string" && typeof r.wins === "number")
  );
}

export function useStreaks() {
  const [data, setData] = useState<StreakData>(load);

  // Sincroniza si la web está abierta en otra pestaña.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setData(load());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((fn: (d: StreakData) => StreakData) => {
    setData((prev) => {
      const next = fn(prev);
      save(next);
      return next;
    });
  }, []);

  const active = useCallback((teamId: string) => data.runs.find((r) => r.teamId === teamId && !r.end), [data]);

  const addWin = (teamId: string) =>
    update((d) => {
      const cur = d.runs.find((r) => r.teamId === teamId && !r.end);
      if (cur) return { ...d, runs: d.runs.map((r) => (r === cur ? { ...r, wins: r.wins + 1 } : r)) };
      return { ...d, runs: [...d.runs, { id: newId(), teamId, start: new Date().toISOString(), wins: 1 }] };
    });

  const undoWin = (teamId: string) =>
    update((d) => {
      const cur = d.runs.find((r) => r.teamId === teamId && !r.end);
      if (!cur) return d;
      if (cur.wins <= 1) return { ...d, runs: d.runs.filter((r) => r !== cur) };
      return { ...d, runs: d.runs.map((r) => (r === cur ? { ...r, wins: r.wins - 1 } : r)) };
    });

  /** Cierra la racha en curso con una derrota. Si no había racha, guarda una de 0 victorias. */
  const addLoss = (teamId: string, note: string) =>
    update((d) => {
      const now = new Date().toISOString();
      const cur = d.runs.find((r) => r.teamId === teamId && !r.end);
      const clean = note.trim() || undefined;
      if (cur) return { ...d, runs: d.runs.map((r) => (r === cur ? { ...r, end: now, note: clean } : r)) };
      return { ...d, runs: [...d.runs, { id: newId(), teamId, start: now, end: now, wins: 0, note: clean }] };
    });

  const removeRun = (id: string) => update((d) => ({ ...d, runs: d.runs.filter((r) => r.id !== id) }));

  const selectTeam = (teamId: string) => update((d) => ({ ...d, selectedTeam: teamId }));

  const replaceAll = (next: StreakData) => update(() => next);

  const statsFor = (teamId: string) => {
    const runs = data.runs.filter((r) => r.teamId === teamId);
    return {
      current: runs.find((r) => !r.end)?.wins ?? 0,
      best: runs.reduce((m, r) => Math.max(m, r.wins), 0),
      total: runs.reduce((s, r) => s + r.wins, 0),
      finished: runs.filter((r) => r.end).length,
    };
  };

  return { data, active, addWin, undoWin, addLoss, removeRun, selectTeam, replaceAll, statsFor };
}
