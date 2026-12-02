import { SETS } from "../data/sets";
import { findTeam } from "../data/teams";
import { CopyButton, PokemonCard, formatWins } from "../components/ui";
import { useStreaks } from "../data/streaks";

export function TeamPage({ id }: { id: string }) {
  const team = findTeam(id);
  const streaks = useStreaks();
  if (!team) {
    return (
      <section className="hero">
        <h1>Equipo no encontrado</h1>
        <a href="#/">Volver a Mi partida</a>
      </section>
    );
  }
  const members = SETS[team.id];
  const back =
    team.format === "singles" ? "#/individuales" : team.format === "doubles" ? "#/dobles" : "#/";
  const leads = members.slice(0, team.leads).map((m) => m.speciesEs).join(" + ");
  const reserves = members.slice(team.leads).map((m) => m.speciesEs).join(" + ");

  return (
    <>
      <a className="back" href={back}>
        ‹ Volver
      </a>
      <section className="hero">
        <p className="eyebrow">
          {team.format === "singles" ? "Individuales" : team.format === "doubles" ? "Dobles" : "Otros"}
          {team.custom ? " · Mi equipo" : team.format !== "other" && ` · TOP ${team.rank}`}
        </p>
        <h1>{team.name}</h1>
        {!team.custom && <p className="wins big">{formatWins(team.wins)}</p>}
        <div className="chips">
          <span className="chip">Caja {team.box} · fila {team.row}</span>
          <span className="chip">Dificultad: {team.difficulty}</span>
          <span className="chip">Autor: {team.author}</span>
        </div>
        <p>
          <strong>Inicio:</strong> {leads} · <strong>Reservas:</strong> {reserves}
        </p>
        <p className="muted">{team.style}</p>
        <div className="my-streak">
          <span>
            Tu racha: <strong>{streaks.statsFor(team.id).current}</strong> · mejor:{" "}
            <strong>{streaks.statsFor(team.id).best}</strong>
          </span>
          <a
            className="btn btn-win btn-sm"
            href="#/rachas"
            onClick={() => streaks.selectTeam(team.id)}
          >
            Apuntar victorias
          </a>
        </div>
        <div className="actions">
          <CopyButton text={members.map((m) => m.showdown).join("\n\n")} label="Copiar equipo (Showdown)" />
          {team.paste && (
            <a className="btn btn-ghost" href={team.paste} target="_blank" rel="noreferrer">
              Configuración original
            </a>
          )}
        </div>
      </section>

      <div className="mon-grid">
        {members.map((s, i) => (
          <PokemonCard key={i} set={s} role={i < team.leads ? "Inicio" : "Reserva"} />
        ))}
      </div>

      {team.alternates && SETS[team.alternates.key] && (
        <section className="card">
          <h2>{team.alternates.title}</h2>
          <p className="muted small">{team.alternates.note}</p>
          <div className="mon-grid">
            {SETS[team.alternates.key].map((s, i) => (
              <PokemonCard key={i} set={s} role="Alternativa" />
            ))}
          </div>
        </section>
      )}

      {team.switchTable && (
        <section className="card">
          <h2>Qué sacar contra cada ataque</h2>
          <table className="table switch-table">
            <thead>
              <tr>
                <th>Si el rival usa…</th>
                <th>Cambia a…</th>
                <th>Por qué</th>
              </tr>
            </thead>
            <tbody>
              {team.switchTable.map((r) => (
                <tr key={r.attack}>
                  <th scope="row">{r.attack}</th>
                  <td>
                    <strong>{r.to}</strong>
                  </td>
                  <td className="small">{r.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="card">
        <h2>Cómo jugarlo</h2>
        {team.guide.map((g) => (
          <div key={g.title} className="guide-block">
            <h3>{g.title}</h3>
            {g.numbered ? (
              <ol>
                {g.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ol>
            ) : (
              <ul>
                {g.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <section className="card danger">
        <h2>Peligros</h2>
        <ul>
          {team.dangers.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
