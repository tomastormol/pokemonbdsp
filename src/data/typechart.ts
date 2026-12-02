// Tabla de tipos (6.ª generación en adelante, la que usa Diamante Brillante, con el tipo Hada).
// Orden de los tipos = orden interno del juego.
export const TYPE_COUNT = 18;
const NOR = 0, LUC = 1, VOL = 2, VEN = 3, TIE = 4, ROC = 5, BIC = 6, FAN = 7, ACE = 8,
  FUE = 9, AGU = 10, PLA = 11, ELE = 12, PSI = 13, HIE = 14, DRA = 15, SIN = 16, HAD = 17;

// chart[atacante][defensor]; solo se apuntan los valores distintos de 1.
const SPECIAL: [number, [number, number][]][] = [
  [NOR, [[ROC, 0.5], [FAN, 0], [ACE, 0.5]]],
  [LUC, [[NOR, 2], [VOL, 0.5], [VEN, 0.5], [ROC, 2], [BIC, 0.5], [FAN, 0], [ACE, 2], [PSI, 0.5], [HIE, 2], [SIN, 2], [HAD, 0.5]]],
  [VOL, [[LUC, 2], [ROC, 0.5], [BIC, 2], [ACE, 0.5], [PLA, 2], [ELE, 0.5]]],
  [VEN, [[VEN, 0.5], [TIE, 0.5], [ROC, 0.5], [FAN, 0.5], [ACE, 0], [PLA, 2], [HAD, 2]]],
  [TIE, [[VOL, 0], [VEN, 2], [ROC, 2], [BIC, 0.5], [ACE, 2], [FUE, 2], [PLA, 0.5], [ELE, 2]]],
  [ROC, [[LUC, 0.5], [VOL, 2], [TIE, 0.5], [BIC, 2], [ACE, 0.5], [FUE, 2], [HIE, 2]]],
  [BIC, [[LUC, 0.5], [VOL, 0.5], [VEN, 0.5], [FAN, 0.5], [ACE, 0.5], [FUE, 0.5], [PLA, 2], [PSI, 2], [SIN, 2], [HAD, 0.5]]],
  [FAN, [[NOR, 0], [FAN, 2], [PSI, 2], [SIN, 0.5]]],
  [ACE, [[ROC, 2], [ACE, 0.5], [FUE, 0.5], [AGU, 0.5], [ELE, 0.5], [HIE, 2], [HAD, 2]]],
  [FUE, [[ROC, 0.5], [BIC, 2], [ACE, 2], [FUE, 0.5], [AGU, 0.5], [PLA, 2], [HIE, 2], [DRA, 0.5]]],
  [AGU, [[TIE, 2], [ROC, 2], [FUE, 2], [AGU, 0.5], [PLA, 0.5], [DRA, 0.5]]],
  [PLA, [[VOL, 0.5], [VEN, 0.5], [TIE, 2], [ROC, 2], [BIC, 0.5], [ACE, 0.5], [FUE, 0.5], [AGU, 2], [PLA, 0.5], [DRA, 0.5]]],
  [ELE, [[VOL, 2], [TIE, 0], [AGU, 2], [PLA, 0.5], [ELE, 0.5], [DRA, 0.5]]],
  [PSI, [[LUC, 2], [VEN, 2], [ACE, 0.5], [PSI, 0.5], [SIN, 0]]],
  [HIE, [[VOL, 2], [TIE, 2], [ACE, 0.5], [FUE, 0.5], [AGU, 0.5], [PLA, 2], [HIE, 0.5], [DRA, 2]]],
  [DRA, [[ACE, 0.5], [DRA, 2], [HAD, 0]]],
  [SIN, [[LUC, 0.5], [FAN, 2], [PSI, 2], [SIN, 0.5], [HAD, 0.5]]],
  [HAD, [[LUC, 2], [VEN, 0.5], [ACE, 0.5], [FUE, 0.5], [DRA, 2], [SIN, 2]]],
];

const CHART: number[][] = Array.from({ length: TYPE_COUNT }, () => Array(TYPE_COUNT).fill(1));
for (const [atk, row] of SPECIAL) for (const [def, m] of row) CHART[atk][def] = m;

/** Multiplicador de un ataque de tipo `atk` contra un Pokémon con tipos `def`. */
export const effectiveness = (atk: number, def: number[]) => def.reduce((m, d) => m * CHART[atk][d], 1);

/** Multiplicador de cada tipo atacante contra estos tipos defensores. */
export const defenseProfile = (def: number[]) =>
  Array.from({ length: TYPE_COUNT }, (_, atk) => ({ type: atk, mult: effectiveness(atk, def) }));

export const TYPE_COLORS = [
  "#9fa19f", "#ff8000", "#81b9ef", "#9141cb", "#915121", "#afa981", "#91a119", "#704170", "#60a1b8",
  "#e62829", "#2980ef", "#3fa129", "#fac000", "#ef4179", "#3dcef3", "#5060e1", "#624d4e", "#ef70ef",
];

/** Habilidades que cambian lo que le hace cada tipo (efecto al defender). */
export const ABILITY_NOTES: Record<string, { text: string; immune?: number[]; half?: number[] }> = {
  "Levitación": { text: "inmune a Tierra", immune: [TIE] },
  "Absorbe Agua": { text: "inmune a Agua (y se cura)", immune: [AGU] },
  Colector: { text: "inmune a Agua (y sube su At. Esp.); atrae los ataques de Agua", immune: [AGU] },
  "Piel Seca": { text: "inmune a Agua (y se cura); recibe un 25% más de Fuego", immune: [AGU] },
  "Absorbe Elec": { text: "inmune a Eléctrico (y se cura)", immune: [ELE] },
  Pararrayos: { text: "inmune a Eléctrico (y sube su At. Esp.); atrae los ataques Eléctricos", immune: [ELE] },
  Electromotor: { text: "inmune a Eléctrico (y sube su Velocidad)", immune: [ELE] },
  "Absorbe Fuego": { text: "inmune a Fuego (y potencia sus ataques de Fuego)", immune: [FUE] },
  "Herbívoro": { text: "inmune a Planta (y sube su Ataque)", immune: [PLA] },
  Sebo: { text: "recibe la mitad de daño de Fuego y Hielo", half: [FUE, HIE] },
  "Ignífugo": { text: "recibe la mitad de daño de Fuego", half: [FUE] },
  Superguarda: { text: "solo le afectan los ataques supereficaces" },
  "Roca Sólida": { text: "recibe un 25% menos de los ataques supereficaces" },
  Filtro: { text: "recibe un 25% menos de los ataques supereficaces" },
};
