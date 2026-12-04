import { useMemo, useState } from "react";
import { StatBars, TypeBadge, WeaknessPanel, normName, useDex, type DexMon } from "../components/dex";
import { TYPE_COLORS } from "../data/typechart";

const SPRITE = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
const key = (m: DexMon) => `${m.id}-${m.f}`;

export function PokedexPage() {
  const { dex, error } = useDex();
  const [q, setQ] = useState("");
  const [type, setType] = useState<number | null>(null);
  const [sel, setSel] = useState<string | null>(null);

  const results = useMemo(() => {
    if (!dex) return [];
    const k = normName(q);
    return dex.mons.filter(
      (m) =>
        (!k || normName(m.n).includes(k) || normName(m.en).includes(k) || String(m.id) === q.trim()) &&
        (type === null || m.t.includes(type)),
    );
  }, [dex, q, type]);

  const selected = dex?.mons.find((m) => key(m) === sel) ?? (results.length === 1 ? results[0] : undefined);
  const showList = !!dex && (normName(q).length > 0 || type !== null);

  return (
    <>
      <section className="hero">
        <h1>Pokédex</h1>
        <p className="muted">
          Los 493 Pokémon de Diamante Brillante con sus tipos, habilidades, estadísticas base y debilidades. Busca por
          nombre (en español o inglés) o filtra por tipo.
        </p>
      </section>

      {error && <p className="card">No se ha podido cargar la Pokédex. Recarga la página.</p>}
      {!dex && !error && <p className="muted">Cargando…</p>}

      {dex && (
        <section className="card">
          <input
            className="search"
            type="search"
            placeholder="Ej.: Gastrodon, Garchomp, 445…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(null);
            }}
          />
          <div className="type-filter">
            {dex.types.map((t, i) => (
              <button
                key={t}
                type="button"
                className={`type-chip${type === i ? " on" : ""}`}
                style={{ borderColor: TYPE_COLORS[i], background: type === i ? TYPE_COLORS[i] : undefined }}
                onClick={() => {
                  setType(type === i ? null : i);
                  setSel(null);
                }}
                aria-pressed={type === i}
              >
                {t}
              </button>
            ))}
          </div>
        </section>
      )}

      {dex && selected && (
        <section className="card dex-detail">
          <header className="mon-head">
            <img className="sprite" src={SPRITE(selected.sprite)} alt={selected.n} width={96} height={96} />
            <div>
              <span className="muted small">Nº {selected.id}</span>
              <h2>{selected.n}</h2>
              <div className="badges">
                {selected.t.map((t) => (
                  <TypeBadge key={t} type={t} names={dex.types} />
                ))}
              </div>
            </div>
          </header>
          <h3>Habilidades</h3>
          <ul className="ability-list">
            {selected.a.map((a) => (
              <li key={a}>
                <strong>{a}</strong>
                {dex.ab?.[a] && <span className="muted"> · {dex.ab[a]}</span>}
              </li>
            ))}
          </ul>
          <h3>Debilidades y resistencias</h3>
          <WeaknessPanel mon={selected} names={dex.types} />
          <h3>Estadísticas base</h3>
          <StatBars s={selected.s} />
          {(results.length > 1 || sel) && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSel(null)}>
              Cerrar
            </button>
          )}
        </section>
      )}

      {showList && !(results.length === 1) && (
        <section className="card">
          <p className="muted small">
            {results.length} Pokémon{results.length > 150 ? " (mostrando los 150 primeros)" : ""}
          </p>
          <div className="dex-list">
            {results.slice(0, 150).map((m) => (
              <button
                key={key(m)}
                type="button"
                className={`dex-item${sel === key(m) ? " on" : ""}`}
                onClick={() => {
                  setSel(key(m));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <img src={SPRITE(m.sprite)} alt="" width={48} height={48} loading="lazy" />
                <span className="dex-name">
                  <span className="small muted">{m.id}</span> {m.n}
                </span>
                <span className="badges">
                  {m.t.map((t) => (
                    <TypeBadge key={t} type={t} names={dex.types} />
                  ))}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
