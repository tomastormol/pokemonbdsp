import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { TypeBadge, WeaknessPanel, useDex, type DexData, type DexMon } from "../components/dex";
import { useStreaks } from "../data/streaks";

/** Pokédex compartida por las tarjetas de esta página (tipos y debilidades). */
const DexCtx = createContext<{ dex: DexData | null; bySp: Map<string, DexMon> }>({ dex: null, bySp: new Map() });

interface RSet {
  sp: string;
  en: string;
  dex: number;
  sprite: number;
  set: number | string;
  ab: string;
  nat: string;
  item: string;
  moves: string[];
  iv: number[];
  ev: number[];
}
interface RTrainer {
  n: string; // nombre en español (clase traducida)
  o: string; // nombre original en inglés
  f: "singles" | "doubles";
  t: string[][]; // cada elemento es un equipo completo (ids de set)
}
interface RBoss {
  f: "singles" | "doubles";
  r: number;
  n: string;
  o: string;
  teams: RSet[][];
}
interface TowerData {
  source: string;
  sets: Record<string, RSet>;
  trainers: RTrainer[];
  bosses: RBoss[];
}

const STAT = ["PS", "At", "Def", "AtE", "DefE", "Vel"];
const SPRITE = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

const evText = (ev: number[]) =>
  ev
    .map((v, i) => (v ? `${v} ${STAT[i]}` : ""))
    .filter(Boolean)
    .join(" / ") || "Sin EVs";
const ivText = (iv: number[]) => {
  const odd = iv.map((v, i) => (v !== 31 ? `${v} ${STAT[i]}` : "")).filter(Boolean);
  return odd.length ? odd.join(" / ") : "";
};

function SpTypes({ sp }: { sp: string }) {
  const { dex, bySp } = useContext(DexCtx);
  const m = bySp.get(sp);
  if (!dex || !m) return null;
  return (
    <div className="badges">
      {m.t.map((t) => (
        <TypeBadge key={t} type={t} names={dex.types} />
      ))}
    </div>
  );
}

function SpWeakness({ sp }: { sp: string }) {
  const { dex, bySp } = useContext(DexCtx);
  const m = bySp.get(sp);
  if (!dex || !m) return null;
  return (
    <div className="card weak-card">
      <h3>Debilidades de {m.n}</h3>
      <WeaknessPanel mon={m} names={dex.types} compact />
    </div>
  );
}

function SetCard({
  s,
  users,
  otherLabel,
  highlight,
}: {
  s: RSet;
  users?: RTrainer[];
  otherLabel?: string;
  highlight?: boolean;
}) {
  const ivs = ivText(s.iv);
  const { dex } = useContext(DexCtx);
  const abilityText = dex?.ab?.[s.ab];
  return (
    <article className={`card mon rival-set${highlight ? " hl" : ""}`}>
      <header className="mon-head">
        <img className="sprite" src={SPRITE(s.sprite)} alt={s.sp} width={56} height={56} loading="lazy" />
        <div>
          <span className="tag">Set {s.set}</span>
          <h3>{s.sp}</h3>
          <SpTypes sp={s.sp} />
          <p className="muted small">@ {s.item || "sin objeto"}</p>
        </div>
      </header>
      <dl className="facts">
        <dt>Habilidad</dt>
        <dd>
          {s.ab}
          {abilityText && <span className="ab-desc">{abilityText}</span>}
        </dd>
        <dt>Naturaleza</dt>
        <dd>{s.nat}</dd>
        <dt>EVs</dt>
        <dd>{evText(s.ev)}</dd>
        {ivs && (
          <>
            <dt>IVs</dt>
            <dd>{ivs} (resto 31)</dd>
          </>
        )}
      </dl>
      <ul className="moves">
        {s.moves.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      {users && users.length === 0 && (
        <p className="muted small">No lo usa nadie en esta modalidad{otherLabel ? ` (solo en ${otherLabel})` : ""}.</p>
      )}
      {users && users.length > 0 && (
        <details className="users">
          <summary>
            Lo usan {users.length} entrenador{users.length === 1 ? "" : "es"}
          </summary>
          <ul className="small">
            {users.map((t) => (
              <li key={t.o}>
                {t.n} <span className="muted">· {t.o}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}

function TrainerCard({ t, sets, defaultOpen }: { t: RTrainer; sets: Record<string, RSet>; defaultOpen: boolean }) {
  const [pick, setPick] = useState<string | null>(null);
  const { aliasOf, setAlias } = useStreaks();
  const alias = aliasOf(t.o);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const species = [...new Set(t.t.flat().map((id) => sets[id].sp))].sort((a, b) => a.localeCompare(b, "es"));
  const teams = t.t
    .map((team, i) => ({ team, i }))
    .filter(({ team }) => !pick || team.some((id) => sets[id].sp === pick));
  return (
    <details className="trainer" open={defaultOpen}>
      <summary>
        <strong>{alias || t.n}</strong>
        {alias && <span className="mine-tag">tu juego</span>}{" "}
        <span className="muted small">
          · {t.t.length} equipo{t.t.length === 1 ? "" : "s"} posible{t.t.length === 1 ? "" : "s"}
        </span>
      </summary>
      <div className="alias-box">
        {editing ? (
          <form
            className="alias-form"
            onSubmit={(e) => {
              e.preventDefault();
              setAlias(t.o, draft);
              setEditing(false);
            }}
          >
            <input
              className="search"
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ej.: Pescador Robert"
              maxLength={60}
            />
            <button type="submit" className="btn btn-sm">
              Guardar
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}>
              Cancelar
            </button>
          </form>
        ) : (
          <p className="small muted">
            {alias ? (
              <>
                En la web original: {t.n} ({t.o}).{" "}
              </>
            ) : null}
            <button
              type="button"
              className="linklike"
              onClick={() => {
                setDraft(alias || t.n);
                setEditing(true);
              }}
            >
              {alias ? "Cambiar nombre" : "✎ Así se llama en mi juego"}
            </button>
            {alias && (
              <>
                {" · "}
                <button type="button" className="linklike" onClick={() => setAlias(t.o, "")}>
                  Quitar
                </button>
              </>
            )}
          </p>
        )}
      </div>
      {t.t.length > 1 && (
        <>
          <p className="small pick-help">¿Qué Pokémon te ha sacado? Tócalo y te quedan solo sus equipos:</p>
          <div className="trainer-mons">
            {species.map((sp) => {
              const any = t.t.flat().find((id) => sets[id].sp === sp)!;
              return (
                <button
                  key={sp}
                  type="button"
                  className={`mini${pick === sp ? " on" : ""}`}
                  onClick={() => setPick(pick === sp ? null : sp)}
                  aria-pressed={pick === sp}
                >
                  <img src={SPRITE(sets[any].sprite)} alt="" width={40} height={40} loading="lazy" />
                  <span className="small">{sp}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
      {pick && <SpWeakness sp={pick} />}
      {teams.map(({ team, i }) => (
        <div key={i} className="rival-team">
          <h3 className="team-title">
            Equipo {i + 1} de {t.t.length}
          </h3>
          <div className="mon-grid">
            {team.map((id) => (
              <SetCard key={id} s={sets[id]} highlight={pick !== null && sets[id].sp === pick} />
            ))}
          </div>
        </div>
      ))}
      {pick && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPick(null)}>
          Ver todos los equipos
        </button>
      )}
    </details>
  );
}

export function RivalsPage() {
  const { dex } = useDex();
  const dexCtx = useMemo(() => ({ dex, bySp: new Map((dex?.mons ?? []).map((m) => [m.n, m])) }), [dex]);
  const [data, setData] = useState<TowerData | null>(null);
  const [error, setError] = useState(false);
  const [format, setFormat] = useState<"singles" | "doubles">("singles");
  const [q, setQ] = useState("");
  const [tq, setTq] = useState("");

  useEffect(() => {
    fetch("./data/torre.json")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setError(true));
  }, []);

  const species = useMemo(() => {
    if (!data) return [];
    const names = new Map<string, string>();
    Object.values(data.sets).forEach((s) => names.set(s.sp, s.en));
    return [...names.entries()].sort((a, b) => a[0].localeCompare(b[0], "es"));
  }, [data]);

  const usersBySet = useMemo(() => {
    const m = new Map<string, RTrainer[]>();
    data?.trainers
      .filter((t) => t.f === format)
      .forEach((t) =>
        [...new Set(t.t.flat())].forEach((id) => {
          if (!m.has(id)) m.set(id, []);
          m.get(id)!.push(t);
        }),
      );
    return m;
  }, [data, format]);

  const results = useMemo(() => {
    if (!data || norm(q).length < 2) return [];
    const k = norm(q);
    return Object.entries(data.sets)
      .filter(([, s]) => norm(s.sp).includes(k) || norm(s.en).includes(k))
      .sort((a, b) => a[1].sp.localeCompare(b[1].sp, "es") || String(a[1].set).localeCompare(String(b[1].set)));
  }, [data, q]);

  const { aliasOf } = useStreaks();
  const trainerResults = useMemo(() => {
    if (!data || norm(tq).length < 2) return [];
    const k = norm(tq);
    return data.trainers
      .filter(
        (t) => t.f === format && (norm(t.n).includes(k) || norm(t.o).includes(k) || norm(aliasOf(t.o)).includes(k)),
      )
      .sort((a, b) => Number(norm(aliasOf(b.o)).includes(k)) - Number(norm(aliasOf(a.o)).includes(k)));
  }, [data, tq, format, aliasOf]);

  const exact = species.find(([es]) => norm(es) === norm(q));

  return (
    <DexCtx.Provider value={dexCtx}>
      <section className="hero">
        <h1>Rivales de la Torre</h1>
        <p className="muted">
          Todos los entrenadores de la <strong>Clase Maestra</strong> con sus equipos completos en español. Busca al
          entrenador, toca el Pokémon que te ha sacado y verás su equipo con todos los sets.
        </p>
        <div className="seg" role="tablist" aria-label="Modalidad">
          <button type="button" className={format === "singles" ? "on" : ""} onClick={() => setFormat("singles")}>
            Individuales
          </button>
          <button type="button" className={format === "doubles" ? "on" : ""} onClick={() => setFormat("doubles")}>
            Dobles
          </button>
        </div>
      </section>

      {error && <p className="card">No se han podido cargar los datos. Recarga la página.</p>}
      {!data && !error && <p className="muted">Cargando datos…</p>}

      {data && (
        <>
          <section className="card">
            <h2>Buscar entrenador</h2>
            <input
              className="search"
              type="search"
              placeholder="Clase o nombre: Ornitólogo Anissa, Famosa, Jugón…"
              value={tq}
              onChange={(e) => setTq(e.target.value)}
            />
            <p className="muted small">
              Los nombres propios vienen de la web original y en tu juego suelen ser otros. Si no lo encuentras,
              busca por la clase, toca el Pokémon que te ha sacado y pulsa «Así se llama en mi juego»: la próxima vez
              lo encontrarás por su nombre.
            </p>
            {trainerResults.slice(0, 30).map((t) => (
              <TrainerCard key={t.o} t={t} sets={data.sets} defaultOpen={trainerResults.length <= 2} />
            ))}
            {norm(tq).length >= 2 && trainerResults.length === 0 && (
              <p className="muted small">No hay entrenadores con ese nombre en esta modalidad.</p>
            )}
          </section>

          <section className="card">
            <h2>Buscar por Pokémon rival</h2>
            <input
              className="search"
              type="search"
              list="rival-species"
              placeholder="Ej.: Gastrodon, Garchomp, Raikou…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <datalist id="rival-species">
              {species.map(([es]) => (
                <option key={es} value={es} />
              ))}
            </datalist>
            {norm(q).length >= 2 && (
              <p className="muted small">
                {results.length === 0
                  ? "Ese Pokémon no aparece en la Clase Maestra."
                  : `${results.length} set${results.length === 1 ? "" : "s"}${exact ? ` de ${exact[0]}` : ""}. El número de entrenadores es de la modalidad elegida.`}
              </p>
            )}
          </section>

          {exact && <SpWeakness sp={exact[0]} />}
          {results.length > 0 && (
            <div className="mon-grid">
              {results.slice(0, 40).map(([id, s]) => (
                <SetCard
                  key={id}
                  s={s}
                  users={usersBySet.get(id) ?? []}
                  otherLabel={format === "singles" ? "dobles" : "individuales"}
                />
              ))}
            </div>
          )}

          <section className="card">
            <h2>Jefes de cada rango ({format === "singles" ? "Individuales" : "Dobles"})</h2>
            <p className="muted small">Cada jefe usa uno de estos tres equipos al azar.</p>
            {data.bosses
              .filter((b) => b.f === format)
              .map((b) => (
                <details key={`${b.f}-${b.r}`} className="trainer">
                  <summary>
                    <strong>Rango {b.r}</strong> · {b.n}
                    {b.n !== b.o && <span className="muted small"> ({b.o})</span>}
                  </summary>
                  {b.teams.map((team, i) => (
                    <div key={i}>
                      <h3 className="team-title">Equipo {i + 1}</h3>
                      <div className="mon-grid">
                        {team.map((s, j) => (
                          <SetCard key={j} s={s} />
                        ))}
                      </div>
                    </div>
                  ))}
                </details>
              ))}
          </section>

          <p className="muted small">
            Datos de la web de altissimo1 (a partir de la hoja de SadisticMystic), traducidos con los nombres oficiales
            en español del juego.
          </p>
        </>
      )}
    </DexCtx.Provider>
  );
}
