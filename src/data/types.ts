export interface Move {
  en: string;
  es: string;
}

export interface PokemonSet {
  species: string;
  speciesEs: string;
  dex: number;
  spriteId: number;
  gender: "M" | "F" | null;
  item: string;
  itemEs: string;
  ability: string;
  abilityEs: string;
  nature: string;
  natureEs: string;
  evs: string;
  ivs?: string;
  moves: Move[];
  showdown: string;
}

export type Format = "singles" | "doubles" | "other";

export interface GuideBlock {
  title: string;
  /** Párrafos o viñetas. Una línea que empieza por "1." se muestra como lista numerada. */
  items: string[];
  numbered?: boolean;
}

export interface Team {
  id: string;
  format: Format;
  rank: number;
  name: string;
  wins: number | null;
  style: string;
  difficulty: string;
  author: string;
  paste?: string;
  /** Pokémon que salen de inicio (1 en individuales, 2 en dobles). */
  leads: number;
  box: number;
  row: number;
  summary: string;
  guide: GuideBlock[];
  dangers: string[];
  /** Equipo propio (no viene de la guía de récords). */
  custom?: boolean;
  /** Tabla rápida: contra qué ataque, a quién cambiar y por qué. */
  switchTable?: { attack: string; to: string; why: string }[];
  /** Clave en SETS de Pokémon alternativos guardados junto al equipo. */
  alternates?: { key: string; title: string; note: string };
}
