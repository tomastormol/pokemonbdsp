import { useSyncExternalStore } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import { getStreakData, mergeData, sameRuns, setLocalChangeHandler, setStreakData, type StreakData } from "./streaks";

export type SyncStatus = "off" | "syncing" | "ok" | "error";

interface SyncState {
  session: Session | null;
  status: SyncStatus;
  lastSync: string | null;
  error: string | null;
  ready: boolean;
}

let sync: SyncState = { session: null, status: "off", lastSync: null, error: null, ready: false };
const listeners = new Set<() => void>();
const set = (patch: Partial<SyncState>) => {
  sync = { ...sync, ...patch };
  listeners.forEach((l) => l());
};

let timer: number | undefined;
let running: Promise<void> | null = null;

/** Baja las rachas de la cuenta, las junta con las de este dispositivo y sube el resultado. */
export async function syncNow(): Promise<void> {
  const user = sync.session?.user;
  if (!user) return;
  if (running) return running;
  running = (async () => {
    set({ status: "syncing", error: null });
    try {
      const { data: row, error } = await supabase
        .from("streak_data")
        .select("data")
        .eq("user_id", user.id)
        .maybeSingle();
      if (error) throw error;
      const remote = (row?.data as StreakData | undefined) ?? { version: 1, runs: [], deleted: [] };
      const local = getStreakData();
      const merged = mergeData(local, remote);
      if (!sameRuns(merged, local)) setStreakData(merged, true);
      if (!row || !sameRuns(merged, remote)) {
        const { selectedTeam: _omit, ...toStore } = merged;
        void _omit;
        const { error: upErr } = await supabase
          .from("streak_data")
          .upsert({ user_id: user.id, data: toStore, updated_at: new Date().toISOString() });
        if (upErr) throw upErr;
      }
      set({ status: "ok", lastSync: new Date().toISOString() });
    } catch (e) {
      const msg = e instanceof Error ? e.message : (e as { message?: string })?.message ?? String(e);
      set({ status: "error", error: msg });
    } finally {
      running = null;
    }
  })();
  return running;
}

function scheduleSync() {
  if (!sync.session) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => void syncNow(), 1200);
}

let started = false;
/** Arranca la sesión y la sincronización automática. Se llama una vez al cargar la web. */
export function startSync() {
  if (started || typeof window === "undefined") return;
  started = true;
  setLocalChangeHandler(scheduleSync);

  supabase.auth.getSession().then(({ data }) => {
    set({ session: data.session, ready: true, status: data.session ? sync.status : "off" });
    if (data.session) void syncNow();
  });

  supabase.auth.onAuthStateChange((event, session) => {
    set({ session, ready: true, status: session ? sync.status : "off" });
    if (event === "SIGNED_IN") {
      void syncNow();
      // Al volver del enlace del email, deja la dirección limpia y abre Rachas.
      if (window.location.hash.includes("access_token")) window.location.hash = "#/rachas";
    }
  });

  // Al volver a la web (cambiar de app, desbloquear el móvil…), trae lo apuntado en otros dispositivos.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void syncNow();
  });
  window.addEventListener("online", () => void syncNow());
}

export async function sendLoginLink(email: string) {
  const redirect = window.location.origin + window.location.pathname;
  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim(),
    options: { emailRedirectTo: redirect, shouldCreateUser: true },
  });
  if (error) throw error;
}

export async function signOut() {
  await supabase.auth.signOut();
  set({ session: null, status: "off", lastSync: null });
}

export function useSync() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => sync,
  );
}
