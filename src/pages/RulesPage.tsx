import { GOLDEN_RULES, ORDER_DOUBLES, ORDER_SINGLES, SOURCES } from "../data/mechanics";
import { findTeam } from "../data/teams";
import { SETS } from "../data/sets";

function Order({ title, list }: { title: string; list: { team: string; why: string }[] }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <ol className="order">
        {list.map(({ team, why }) => {
          const t = findTeam(team)!;
          return (
            <li key={team}>
              <a href={`#/equipo/${team}`}>
                <strong>{SETS[team].map((s) => s.speciesEs).join(" / ")}</strong>
              </a>
              <span className="muted small">
                {" "}
                · TOP {t.rank} · caja {t.box}, fila {t.row}
              </span>
              <div className="small">{why}</div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function RulesPage() {
  return (
    <>
      <section className="hero">
        <h1>Reglas y orden de prueba</h1>
        <p className="muted">
          Todos los Pokémon son de BDSP, no variocolor, con IVs a 31 salvo los indicados. No se puede repetir objeto
          dentro de un equipo. Las victorias son récords de la comunidad, no resultados garantizados.
        </p>
      </section>

      <section className="card">
        <h2>Reglas de oro para ganar</h2>
        <ol className="rules">
          {GOLDEN_RULES.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ol>
      </section>

      <Order title="Orden recomendado · Individuales" list={ORDER_SINGLES} />
      <Order title="Orden recomendado · Dobles" list={ORDER_DOUBLES} />

      <section className="card">
        <h2>Fuentes y herramientas</h2>
        <ul className="sources">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
              <span className="muted small"> · {s.note}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
