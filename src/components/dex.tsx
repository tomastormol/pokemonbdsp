import { useEffect, useState } from "react";
import { ABILITY_NOTES, TYPE_COLORS, defenseProfile } from "../data/typechart";

export interface DexMon {
  id: number;
  f: number;
  n: string;
  en: string;
  sprite: number;
  t: number[];
  a: string[];
  s: number[];
}
export interface DexData {
  types: string[];
  mons: DexMon[];
  /** Descripción de cada habilidad (texto del juego, en español). */
  ab?: Record<string, string>;
}

let cache: Promise<DexData> | null = null;
/** Carga la Pokédex una sola vez y la comparte entre páginas. */
export function useDex() {
  const [dex, setDex] = useState<DexData | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    cache ??= fetch("./data/pokedex.json").then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    cache.then(setDex).catch(() => {
      cache = null;
      setError(true);
    });
  }, []);
  return { dex, error };
}

export const normName = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

export function TypeBadge({ type, names }: { type: number; names: string[] }) {
  return (
    <span className="type-badge" style={{ background: TYPE_COLORS[type] }}>
      {names[type]}
    </span>
  );
}

const GROUPS: { label: string; test: (m: number) => boolean; cls: string }[] = [
  { label: "Muy débil (×4)", test: (m) => m === 4, cls: "w4" },
  { label: "Débil (×2)", test: (m) => m === 2, cls: "w2" },
  { label: "Resiste (×½)", test: (m) => m === 0.5, cls: "r2" },
  { label: "Resiste mucho (×¼)", test: (m) => m === 0.25, cls: "r4" },
  { label: "Inmune (×0)", test: (m) => m === 0, cls: "im" },
];

/** Debilidades, resistencias e inmunidades de un Pokémon, con los avisos de sus habilidades. */
export function WeaknessPanel({ mon, names, compact }: { mon: DexMon; names: string[]; compact?: boolean }) {
  const profile = defenseProfile(mon.t);
  const notes = mon.a.filter((a) => ABILITY_NOTES[a]);
  const onlyAbility = notes.length > 0 && notes.length === mon.a.length;
  return (
    <div className={`weak${compact ? " compact" : ""}`}>
      {GROUPS.map((g) => {
        const types = profile.filter((p) => g.test(p.mult));
        if (!types.length) return null;
        return (
          <div key={g.label} className={`weak-row ${g.cls}`}>
            <span className="weak-label">{g.label}</span>
            <span className="weak-types">
              {types.map((p) => (
                <TypeBadge key={p.type} type={p.type} names={names} />
              ))}
            </span>
          </div>
        );
      })}
      {notes.length > 0 && (
        <ul className="ability-notes small">
          {notes.map((a) => (
            <li key={a}>
              <strong>{onlyAbility ? `Siempre (${a})` : `Si tiene ${a}`}</strong>: {ABILITY_NOTES[a].text}.
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const STAT_LABELS = ["PS", "Ataque", "Defensa", "At. Esp.", "Def. Esp.", "Velocidad"];

export function StatBars({ s }: { s: number[] }) {
  const total = s.reduce((a, b) => a + b, 0);
  return (
    <div className="stats">
      {s.map((v, i) => (
        <div key={i} className="stat">
          <span className="stat-label">{STAT_LABELS[i]}</span>
          <span className="stat-val">{v}</span>
          <span className="stat-bar">
            <span style={{ width: `${Math.min(100, (v / 180) * 100)}%`, background: v >= 100 ? "#1a7f37" : v >= 70 ? "#d4a72c" : "#c4314b" }} />
          </span>
        </div>
      ))}
      <div className="stat total">
        <span className="stat-label">Total</span>
        <span className="stat-val">{total}</span>
      </div>
    </div>
  );
}
