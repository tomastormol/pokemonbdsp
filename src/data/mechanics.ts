export interface Section {
  title: string;
  intro?: string;
  rows?: [string, string][];
  items?: string[];
}

export const MECHANICS: Section[] = [
  {
    title: "Subidas y bajadas de estadísticas",
    intro: "El máximo es +6 y el mínimo −6.",
    rows: [
      ["+1 / −1", "×1,5 / ×0,67"],
      ["+2 / −2", "×2 / ×0,5"],
      ["+3 / −3", "×2,5 / ×0,4"],
      ["+4 / −4", "×3 / ×0,33"],
      ["+5 / −5", "×3,5 / ×0,286"],
      ["+6 / −6", "×4 / ×0,25"],
    ],
  },
  {
    title: "Movimientos de potenciación",
    rows: [
      ["Danza Espada", "Ataque +2"],
      ["Danza Dragón", "Ataque +1 y Velocidad +1"],
      ["Paz Mental", "At. Esp. +1 y Def. Esp. +1"],
      ["Maquinación", "At. Esp. +2"],
      ["Rompecoraza", "Ataque, At. Esp. y Velocidad +2; Defensa y Def. Esp. −1"],
      ["Tambor", "Ataque a +6; gasta la mitad de los PS"],
    ],
  },
  {
    title: "Objetos Elección",
    intro: "Los tres te bloquean en un movimiento. Cambiar de Pokémon o perder el objeto quita el bloqueo.",
    rows: [
      ["Pañuelo Elección", "Velocidad ×1,5"],
      ["Cinta Elección", "Ataque ×1,5"],
      ["Gafas Elección", "At. Esp. ×1,5"],
    ],
  },
  {
    title: "Prioridad de ataques",
    intro: "Espacio Raro invierte la Velocidad, pero NO las categorías de prioridad.",
    rows: [
      ["Protección", "+4"],
      ["Sorpresa", "+3"],
      ["Veloc. Extrema", "+2"],
      ["Puño Bala · Acua Jet · Sombra Vil", "+1"],
      ["Ataques normales", "0"],
      ["Espacio Raro", "−7"],
    ],
  },
  {
    title: "STAB",
    items: [
      "Si el tipo del ataque coincide con uno de los tipos del Pokémon, el daño se multiplica ×1,5.",
      "Ejemplo: Terremoto de Garchomp → 100 × 1,5 = 150 de potencia efectiva.",
    ],
  },
  {
    title: "Ataques a varios objetivos en dobles",
    items: [
      "Reciben normalmente ×0,75 de daño por objetivo.",
      "Ejemplos: Terremoto, Surf, Estallido, Salpicar, Avalancha, Onda Ígnea, Explosión, Chispazo.",
      "Algunos también golpean al compañero; otros solo a los rivales.",
    ],
  },
  {
    title: "Clima",
    rows: [
      ["Lluvia", "Agua ×1,5 · Fuego ×0,5 · Nado Rápido duplica Velocidad · Trueno y Vendaval no fallan"],
      ["Sol", "Fuego ×1,5 · Agua ×0,5 · Clorofila duplica Velocidad · Rayo Solar sin turno de carga"],
      ["Tormenta de arena", "Daño residual a los no inmunes · los tipo Roca tienen Def. Esp. ×1,5"],
      ["Granizo", "Daño residual a los no inmunes"],
    ],
  },
  {
    title: "Sustituto",
    items: [
      "Cuesta aproximadamente el 25% de los PS máximos.",
      "Protege de muchos ataques y movimientos de estado, sobre todo contra rivales bloqueados en ataques que no lo rompen.",
      "No protege de absolutamente todo. Si el rival lo rompe cada turno, deja de usarlo.",
    ],
  },
  {
    title: "Habilidades importantes",
    rows: [
      ["Agallas", "Ataque ×1,5 con un problema de estado; ignora la reducción física de la quemadura"],
      ["Experto", "Potencia ×1,5 en ataques de 60 o menos"],
      ["Ignorante", "Ignora los cambios de estadísticas del rival al calcular el daño"],
      ["Armadura Batalla", "Impide recibir golpes críticos"],
      ["Nado Rápido", "Duplica la Velocidad con lluvia"],
      ["Levitación", "Inmunidad a Tierra"],
      ["Intimidación", "Baja un nivel el Ataque de los rivales al entrar"],
      ["Presión", "Los ataques contra el Pokémon gastan más PP"],
      ["Colector", "Inmune a Agua y +1 At. Esp. al recibir un ataque de Agua"],
      ["Indefenso", "Los ataques del Pokémon y contra él no fallan"],
      ["Encadenado", "Los ataques de varios golpes dan el máximo de golpes"],
      ["Llovizna", "Pone lluvia al entrar"],
      ["Absorbe Fuego", "Inmune a Fuego y potencia sus ataques de Fuego"],
    ],
  },
];

export const ORDER_SINGLES: { team: string; why: string }[] = [
  { team: "singles-1", why: "Para aprender control, cambios y potenciación." },
  { team: "singles-5", why: "Para aprender una estrategia más ofensiva." },
  { team: "singles-4", why: "Para combinar ataque y resistencia." },
  { team: "singles-3", why: "Para aprender control defensivo avanzado." },
  { team: "singles-2", why: "Para aprender cobertura y gestión de Canto Mortal." },
];

export const ORDER_DOUBLES: { team: string; why: string }[] = [
  { team: "doubles-2", why: "Parecido a nuestra estrategia habitual de Espacio Raro." },
  { team: "doubles-1", why: "Para aprender equipos de lluvia." },
  { team: "doubles-5", why: "Para aprovechar la experiencia con Dusknoir." },
  { team: "doubles-3", why: "Para probar otro activador de Espacio Raro." },
  { team: "doubles-4", why: "Para aprender ofensiva rápida con ataques a un objetivo." },
];

export const GOLDEN_RULES: string[] = [
  "Consulta el equipo del entrenador rival.",
  "No uses siempre el mismo ataque por inercia.",
  "Conoce las inmunidades de tus Pokémon.",
  "No te potencies más de lo necesario.",
  "No sacrifiques Pokémon sin necesidad.",
  "Controla los turnos que quedan de Espacio Raro.",
  "Controla los turnos que quedan de lluvia.",
  "Ten en cuenta los ataques con prioridad.",
  "Recuerda los bloqueos de los objetos Elección.",
  "Identifica las posibles habilidades del rival.",
  "No confíes en que el rival nunca cambiará.",
  "Vigila los ataques de estado y de recuperación.",
  "Mantén a Octillery con toda la vida siempre que puedas.",
  "Usa Sorpresa contra la amenaza más importante.",
  "Prioriza la seguridad frente al daño innecesario.",
];

export const SOURCES: { label: string; url: string; note: string }[] = [
  {
    label: "Smogon · BDSP Battle Tower records",
    url: "https://www.smogon.com/forums/threads/bdsp-battle-tower-discussion-records.3693739/",
    note: "Ranking de victorias",
  },
  { label: "EisenCalc", url: "https://eisencalc.com/", note: "Calculadora de daño" },
  {
    label: "Entrenadores de la Torre (altissimo1)",
    url: "https://altissimo1.github.io/Main-Series/BDSP/battle-tower-trainers.html",
    note: "Entrenadores y equipos rivales",
  },
  {
    label: "Bulbapedia · Master Class",
    url: "https://bulbapedia.bulbagarden.net/wiki/List_of_Battle_Tower_Pok%C3%A9mon_(Brilliant_Diamond_and_Shining_Pearl)/Master_Class",
    note: "Pokémon rivales, ataques y objetos",
  },
];
