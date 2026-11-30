import { MECHANICS } from "../data/mechanics";

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-");

export function MechanicsPage() {
  return (
    <>
      <section className="hero">
        <h1>Mecánicas importantes</h1>
        <p className="muted">Lo que conviene tener claro con cualquier equipo.</p>
        <nav className="toc">
          {MECHANICS.map((m) => (
            <button
              key={m.title}
              type="button"
              className="chip"
              onClick={() => document.getElementById(slug(m.title))?.scrollIntoView({ behavior: "smooth" })}
            >
              {m.title}
            </button>
          ))}
        </nav>
      </section>
      {MECHANICS.map((m) => (
        <section key={m.title} id={slug(m.title)} className="card">
          <h2>{m.title}</h2>
          {m.intro && <p className="muted">{m.intro}</p>}
          {m.rows && (
            <table className="table">
              <tbody>
                {m.rows.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {m.items && (
            <ul>
              {m.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}
