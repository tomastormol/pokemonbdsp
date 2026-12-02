import { useState } from "react";
import type { PokemonSet } from "../data/types";

const SPRITE = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

export function Sprite({ set, size = 56 }: { set: PokemonSet; size?: number }) {
  return (
    <img
      className="sprite"
      src={SPRITE(set.spriteId)}
      alt={set.speciesEs}
      title={set.speciesEs}
      width={size}
      height={size}
      loading="lazy"
    />
  );
}

export function CopyButton({ text, label = "Copiar set" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      window.prompt("Copia el texto:", text);
    }
  };
  return (
    <button type="button" className="btn" onClick={copy}>
      {done ? "¡Copiado!" : label}
    </button>
  );
}

export const formatWins = (wins: number | null) =>
  wins === null ? "Sin récord" : `${String(wins).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} victorias`;

export function PokemonCard({ set, role }: { set: PokemonSet; role: "Inicio" | "Reserva" | "Alternativa" }) {
  return (
    <article className="card mon">
      <header className="mon-head">
        <Sprite set={set} size={72} />
        <div>
          <span className={`tag ${role === "Inicio" ? "tag-lead" : ""}`}>{role}</span>
          <h3>
            {set.speciesEs}
            {set.gender && <span className="muted"> ({set.gender === "M" ? "♂" : "♀"})</span>}
          </h3>
          <p className="muted small">@ {set.itemEs}</p>
        </div>
      </header>
      <dl className="facts">
        <dt>Habilidad</dt>
        <dd>{set.abilityEs}</dd>
        <dt>Naturaleza</dt>
        <dd>{set.natureEs}</dd>
        <dt>EVs</dt>
        <dd>{set.evs}</dd>
        {set.ivs && (
          <>
            <dt>IVs</dt>
            <dd>{set.ivs} (resto 31)</dd>
          </>
        )}
      </dl>
      <ul className="moves">
        {set.moves.map((m) => (
          <li key={m.en}>
            {m.es}
            {m.es !== m.en && <span className="muted small"> · {m.en}</span>}
          </li>
        ))}
      </ul>
      <CopyButton text={set.showdown} />
    </article>
  );
}
