import { useRef, useState } from "react";
import { SETS } from "../data/sets";
import { TEAMS, findTeam } from "../data/teams";
import { isValidData, useStreaks } from "../data/streaks";
import { Sprite, formatWins } from "../components/ui";
import { sendLoginLink, signOut, syncNow, useSync } from "../data/sync";

function SyncCard() {
  const sync = useSync();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const urlError = /error_description=([^&]+)/.exec(window.location.hash)?.[1];

  if (!sync.ready) return null;

  if (sync.session) {
    const when = sync.lastSync
      ? new Date(sync.lastSync).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
      : null;
    return (
      <section className="card sync">
        <div className="sync-row">
          <span className={`dot ${sync.status}`} aria-hidden />
          <div>
            <strong>Sincronizado con tu cuenta</strong>
            <p className="muted small">
              {sync.session.user.email}
              {sync.status === "syncing" && " · sincronizando…"}
              {sync.status === "ok" && when && ` · última vez a las ${when}`}
              {sync.status === "error" && ` · error: ${sync.error}`}
            </p>
          </div>
        </div>
        <div className="actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => void syncNow()}>
            Sincronizar ahora
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => void signOut()}>
            Cerrar sesión
          </button>
        </div>
      </section>
    );
  }

  const send = async () => {
    setBusy(true);
    setErr(null);
    try {
      await sendLoginLink(email);
      setSent(true);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="card sync">
      <h2>Guardar en la nube</h2>
      <p className="muted small">
        Inicia sesión con tu email para tener las mismas rachas en el móvil y en el PC. Sin contraseña: te llega un
        enlace. Las rachas que ya tienes en este navegador se suben a tu cuenta.
      </p>
      {urlError && <p className="small error-text">El enlace no ha funcionado ({decodeURIComponent(urlError.replace(/\+/g, " "))}). Pide otro.</p>}
      {sent ? (
        <p className="small">
          Te hemos enviado un enlace a <strong>{email}</strong>. Ábrelo <strong>en este mismo dispositivo</strong> y
          volverás aquí con la sesión iniciada. Si no llega, mira en spam.
        </p>
      ) : (
        <form
          className="login-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes("@")) void send();
          }}
        >
          <input
            type="email"
            className="search"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
          <button type="submit" className="btn" disabled={busy}>
            {busy ? "Enviando…" : "Enviarme el enlace"}
          </button>
        </form>
      )}
      {err && <p className="small error-text">No se ha podido enviar: {err}</p>}
    </section>
  );
}

const GROUPS = [
  { key: "mine", label: "Mis equipos", teams: TEAMS.filter((t) => t.custom) },
  { key: "singles", label: "Individuales", teams: TEAMS.filter((t) => t.format === "singles" && !t.custom) },
  { key: "doubles", label: "Dobles", teams: TEAMS.filter((t) => t.format === "doubles" && !t.custom) },
  { key: "other", label: "Otros", teams: TEAMS.filter((t) => t.format === "other" && !t.custom) },
];

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });

const teamLabel = (id: string) => {
  const t = findTeam(id);
  if (!t) return id;
  const f = t.format === "singles" ? "Individuales" : t.format === "doubles" ? "Dobles" : "Otros";
  if (t.custom) return `Mi equipo · ${f} · ${t.name}`;
  return `${f}${t.format === "other" ? "" : ` · TOP ${t.rank}`} · ${t.name}`;
};

export function StreaksPage() {
  const s = useStreaks();
  const fallback = TEAMS.find((t) => t.custom)?.id ?? TEAMS[0].id;
  const teamId = s.data.selectedTeam && findTeam(s.data.selectedTeam) ? s.data.selectedTeam : fallback;
  const team = findTeam(teamId)!;
  const stats = s.statsFor(teamId);
  const [losing, setLosing] = useState(false);
  const [note, setNote] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const history = [...s.data.runs].sort((a, b) => (b.end ?? "9999").localeCompare(a.end ?? "9999") || b.start.localeCompare(a.start));
  const teamHistory = history.filter((r) => r.teamId === teamId);

  const bestByTeam = TEAMS.map((t) => ({ t, st: s.statsFor(t.id) })).filter((x) => x.st.best > 0 || x.st.current > 0);

  const exportData = () => {
    const blob = new Blob([JSON.stringify(s.data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `rachas-torre-bdsp-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importData = async (file: File) => {
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!isValidData(parsed)) throw new Error("formato");
      s.replaceAll({ ...parsed, version: 1 });
      setMsg(`Importadas ${parsed.runs.length} rachas.`);
    } catch {
      setMsg("No se pudo importar: el archivo no es una copia de rachas válida.");
    }
  };

  const confirmLoss = () => {
    s.addLoss(teamId, note);
    setNote("");
    setLosing(false);
  };

  return (
    <>
      <section className="hero">
        <h1>Mis rachas</h1>
        <p className="muted">
          Apunta cada victoria al terminar el combate. Con la sesión iniciada se guarda en tu cuenta y la ves en todos
          tus dispositivos; sin sesión, solo en este navegador.
        </p>
      </section>

      <SyncCard />

      <section className="card">
        <h2>Equipo</h2>
        {GROUPS.map((g) => (
          <div key={g.key} className="team-picker">
            <span className="muted small">{g.label}</span>
            <div className="picker-row">
              {g.teams.map((t) => {
                const cur = s.statsFor(t.id).current;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`pick ${t.id === teamId ? "on" : ""}`}
                    onClick={() => {
                      s.selectTeam(t.id);
                      setLosing(false);
                    }}
                    aria-pressed={t.id === teamId}
                  >
                    <span className="pick-label">
                      {t.custom || t.format === "other" ? t.name : `TOP ${t.rank}`}
                    </span>
                    {cur > 0 && <span className="pick-badge">{cur}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="card counter">
        <p className="eyebrow">{teamLabel(teamId)}</p>
        <div className="row-sprites center">
          {SETS[teamId].map((p, i) => (
            <span key={i} className={i < team.leads ? "lead" : undefined}>
              <Sprite set={p} size={56} />
            </span>
          ))}
        </div>
        <div className="big-number" aria-live="polite">
          {stats.current}
        </div>
        <p className="muted center">victorias seguidas</p>

        {!losing ? (
          <div className="counter-actions">
            <button type="button" className="btn btn-win" onClick={() => s.addWin(teamId)}>
              +1 victoria
            </button>
            <button type="button" className="btn btn-loss" onClick={() => setLosing(true)}>
              Derrota
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => s.undoWin(teamId)}
              disabled={stats.current === 0}
            >
              Deshacer
            </button>
          </div>
        ) : (
          <div className="loss-form">
            <label htmlFor="note">¿Qué te ganó? (opcional)</label>
            <input
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ej.: Gengar con Mofa en el combate 4"
              maxLength={140}
            />
            <div className="counter-actions">
              <button type="button" className="btn btn-loss" onClick={confirmLoss}>
                Cerrar racha de {stats.current}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setLosing(false)}>
                Cancelar
              </button>
            </div>
          </div>
        )}

        <dl className="stat-grid">
          <div>
            <dt>Tu mejor racha</dt>
            <dd>{stats.best}</dd>
          </div>
          <div>
            <dt>Récord de la guía</dt>
            <dd>{team.wins === null ? "—" : formatWins(team.wins).replace(" victorias", "")}</dd>
          </div>
          <div>
            <dt>Victorias totales</dt>
            <dd>{stats.total}</dd>
          </div>
          <div>
            <dt>Rachas cerradas</dt>
            <dd>{stats.finished}</dd>
          </div>
        </dl>
      </section>

      <section className="card">
        <h2>Historial de este equipo</h2>
        {teamHistory.length === 0 ? (
          <p className="muted">Aún no hay rachas. Pulsa «+1 victoria» al ganar tu primer combate.</p>
        ) : (
          <ul className="history">
            {teamHistory.map((r) => (
              <li key={r.id}>
                <div className="history-main">
                  <strong>{r.wins}</strong>
                  <span className="muted small">
                    {fmtDate(r.start)}
                    {r.end ? ` → ${fmtDate(r.end)}` : " · en curso"}
                  </span>
                  {r.note && <span className="small">{r.note}</span>}
                </div>
                {r.end &&
                  (confirmDelete === r.id ? (
                    <span className="history-actions">
                      <button type="button" className="btn btn-loss btn-sm" onClick={() => s.removeRun(r.id)}>
                        Borrar
                      </button>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmDelete(null)}>
                        No
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setConfirmDelete(r.id)}
                      aria-label="Borrar racha"
                    >
                      ✕
                    </button>
                  ))}
              </li>
            ))}
          </ul>
        )}
      </section>

      {bestByTeam.length > 0 && (
        <section className="card">
          <h2>Resumen de todos tus equipos</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Actual</th>
                <th>Mejor</th>
              </tr>
            </thead>
            <tbody>
              {bestByTeam.map(({ t, st }) => (
                <tr key={t.id}>
                  <td>
                    <button type="button" className="linklike" onClick={() => s.selectTeam(t.id)}>
                      {teamLabel(t.id)}
                    </button>
                  </td>
                  <td>{st.current}</td>
                  <td>{st.best}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="card">
        <h2>Copia de seguridad</h2>
        <p className="muted small">
          Los datos viven solo en este navegador. Si borras los datos del navegador o cambias de móvil, se pierden:
          exporta una copia y vuelve a importarla donde quieras. Al importar se sustituyen los datos actuales.
        </p>
        <div className="actions">
          <button type="button" className="btn" onClick={exportData}>
            Exportar copia
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => fileRef.current?.click()}>
            Importar copia
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importData(f);
              e.target.value = "";
            }}
          />
        </div>
        {msg && <p className="small">{msg}</p>}
      </section>
    </>
  );
}
