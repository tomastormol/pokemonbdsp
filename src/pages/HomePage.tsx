import { SETS, LOOSE } from "../data/sets";
import { TEAMS } from "../data/teams";
import type { Team } from "../data/types";
import { Sprite, formatWins } from "../components/ui";

const BOXES: { box: number; name: string; hint: string }[] = [
  { box: 8, name: "INDIVIDUALES", hint: "1 vs 1 · el primero de cada fila sale de inicio" },
  { box: 9, name: "DOBLES", hint: "2 vs 2 · los dos primeros de cada fila salen de inicio" },
  { box: 10, name: "OTROS", hint: "Equipo propio y Pokémon sueltos" },
  { box: 12, name: "TR AGALLAS", hint: "Mi equipo de dobles · los dos primeros salen de inicio" },
  { box: 13, name: "LA MURALLA", hint: "Mi equipo de individuales · el primero sale de inicio" },
  { box: 14, name: "INMUNIDADES", hint: "Mi equipo de individuales · fila 2: Arcanine y Metagross, alternativas a Rotom" },
];

function TeamRow({ team }: { team: Team }) {
  const members = SETS[team.id];
  return (
    <a className="row-link" href={`#/equipo/${team.id}`}>
      <span className="row-num">Fila {team.row}</span>
      <span className="row-sprites">
        {members.map((s, i) => (
          <span key={i} className={i < team.leads ? "lead" : undefined}>
            <Sprite set={s} size={48} />
          </span>
        ))}
      </span>
      <span className="row-info">
        <strong>
          {team.custom ? "Mi equipo · " : team.format === "other" ? "" : `TOP ${team.rank} · `}
          {team.name}
        </strong>
        <span className="muted small">{team.custom ? "Equipo propio" : formatWins(team.wins)}</span>
      </span>
      <span className="chev" aria-hidden>
        ›
      </span>
    </a>
  );
}

export function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>¿Qué juego hoy?</h1>
        <p className="muted">
          Cada equipo está en su propia fila de la caja. Toca uno para ver los sets y cómo jugarlo. Los sprites
          marcados con borde azul son los que salen de inicio.
        </p>
      </section>

      {BOXES.map((b) => {
        const teams = TEAMS.filter((t) => t.box === b.box).sort((a, z) => a.row - z.row);
        return (
          <section key={b.box} className="card box">
            <header className="box-head">
              <h2>
                Caja {b.box} · {b.name}
              </h2>
              <span className="muted small">{b.hint}</span>
            </header>
            {teams.map((t) => (
              <TeamRow key={t.id} team={t} />
            ))}
            {b.box === 10 && (
              <div className="loose">
                <p className="muted small">Filas 2–5: Pokémon sueltos</p>
                <div className="loose-grid">
                  {LOOSE.map((s, i) => (
                    <figure key={i} title={`${s.speciesEs} @ ${s.itemEs}`}>
                      <Sprite set={s} size={44} />
                      <figcaption className="small">{s.speciesEs}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
