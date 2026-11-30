import { SETS } from "../data/sets";
import { byFormat } from "../data/teams";
import { Sprite, formatWins } from "../components/ui";

export function TeamListPage({ format }: { format: "singles" | "doubles" }) {
  const teams = byFormat(format);
  const title = format === "singles" ? "Individuales (1 vs 1)" : "Dobles (2 vs 2)";
  const box = format === "singles" ? 8 : 9;
  return (
    <>
      <section className="hero">
        <h1>{title}</h1>
        <p className="muted">
          Ranking por victorias. Todos están en la caja {box}, un equipo por fila en este mismo orden.
        </p>
      </section>
      <div className="team-grid">
        {teams.map((t) => (
          <a key={t.id} className="card team-card" href={`#/equipo/${t.id}`}>
            <div className="team-top">
              <span className="rank">TOP {t.rank}</span>
              <span className="wins">{formatWins(t.wins)}</span>
            </div>
            <h2>{t.name}</h2>
            <div className="row-sprites">
              {SETS[t.id].map((s, i) => (
                <span key={i} className={i < t.leads ? "lead" : undefined}>
                  <Sprite set={s} size={56} />
                </span>
              ))}
            </div>
            <p className="small">{t.summary}</p>
            <p className="muted small">
              Caja {t.box} · fila {t.row} · dificultad {t.difficulty.toLowerCase()}
            </p>
          </a>
        ))}
      </div>
    </>
  );
}
