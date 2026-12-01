import { SETS } from "../data/sets";
import { byFormat, customTeams } from "../data/teams";
import type { Team } from "../data/types";
import { Sprite, formatWins } from "../components/ui";

function TeamCard({ t }: { t: Team }) {
  return (
    <a className={`card team-card${t.custom ? " mine" : ""}`} href={`#/equipo/${t.id}`}>
      <div className="team-top">
        <span className="rank">{t.custom ? "Mi equipo" : `TOP ${t.rank}`}</span>
        <span className="wins">{t.custom ? "" : formatWins(t.wins)}</span>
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
  );
}

export function TeamListPage({ format }: { format: "singles" | "doubles" }) {
  const teams = byFormat(format);
  const mine = customTeams(format);
  const title = format === "singles" ? "Individuales (1 vs 1)" : "Dobles (2 vs 2)";
  const box = format === "singles" ? 8 : 9;
  return (
    <>
      <section className="hero">
        <h1>{title}</h1>
        <p className="muted">
          Arriba, tus equipos. Debajo, el ranking por victorias: caja {box}, un equipo por fila en este mismo orden.
        </p>
      </section>
      {mine.length > 0 && (
        <>
          <h2 className="section-title">Mis equipos</h2>
          <div className="team-grid">
            {mine.map((t) => (
              <TeamCard key={t.id} t={t} />
            ))}
          </div>
          <h2 className="section-title">Ranking</h2>
        </>
      )}
      <div className="team-grid">
        {teams.map((t) => (
          <TeamCard key={t.id} t={t} />
        ))}
      </div>
    </>
  );
}
