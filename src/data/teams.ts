import type { Team } from "./types";

export const TEAMS: Team[] = [
  // ───────────────────────── INDIVIDUALES ─────────────────────────
  {
    id: "singles-1",
    format: "singles",
    rank: 1,
    name: "Control, cambios y potenciación",
    wins: 1050,
    style: "Control, cambios y potenciación",
    difficulty: "Alta",
    author: "CeroRift",
    paste: "https://pokepast.es/e9454c49f6e5edf4",
    leads: 1,
    box: 8,
    row: 1,
    summary: "Rotom Lavado bloquea al rival con Truco; Garchomp y Scizor se potencian y barren.",
    guide: [
      {
        title: "Rotom Lavado (inicio)",
        items: [
          "Su función principal es pasar el Pañuelo Elección al rival con Truco: le obliga a repetir el mismo movimiento mientras siga en combate.",
          "No uses Truco siempre: si Rayo puede debilitar al rival directamente, ataca.",
          "Si Truco falla y Rotom sigue con el Pañuelo, normalmente toca cambiar.",
          "Voltiocambio ataca y cambia; Pulso Umbrío da cobertura Siniestro.",
        ],
      },
      {
        title: "Cuándo sacar a Garchomp",
        items: [
          "Ataques Eléctricos: es inmune.",
          "Ataques de Fuego o Roca: los resiste.",
          "Ataques de estado: puede usar Sustituto.",
          "Rivales bloqueados en movimientos inofensivos.",
        ],
      },
      {
        title: "Rotación ideal de Garchomp",
        numbered: true,
        items: ["Sustituto", "Danza Espada", "Danza Espada", "Danza Espada", "Terremoto o Enfado"],
      },
      {
        title: "Notas de Garchomp",
        items: [
          "No hace falta llegar a +6: si puedes debilitar al rival con seguridad antes, hazlo.",
          "Danza Espada ×1 = Ataque ×2 · ×2 = Ataque ×3 · ×3 = Ataque ×4.",
          "Terremoto es el ataque principal. Enfado sirve contra Voladores e inmunes a Tierra, pero te bloquea 2-3 turnos.",
          "La Baya Ziuela cura un problema de estado o la confusión.",
        ],
      },
      {
        title: "Cuándo sacar a Scizor",
        items: [
          "Ataques de Hielo, Hada, Planta, Dragón o Psíquico.",
          "Ataques de Veneno: es inmune.",
          "Rivales bloqueados en movimientos poco peligrosos.",
        ],
      },
      {
        title: "Rotación ideal de Scizor",
        numbered: true,
        items: ["Danza Espada", "Danza Espada", "Danza Espada", "Respiro si necesitas vida", "Puño Bala o Ladrón"],
      },
      {
        title: "Notas de Scizor",
        items: [
          "Puño Bala tiene prioridad; Ladrón da cobertura Siniestro.",
          "Gracias a Experto (y al STAB en Puño Bala) ambos rinden como un ataque de 90 de potencia.",
        ],
      },
    ],
    dangers: [
      "Scizor tiene debilidad ×4 a Fuego.",
      "Garchomp tiene debilidad ×4 a Hielo.",
      "Este Rotom no lleva Hidrobomba.",
      "Cuidado con Hippowdon, Quagsire y otros tipo Tierra.",
      "Ignorante (Unaware) ignora tus mejoras ofensivas.",
      "Rugido y Remolino eliminan tus mejoras al obligarte a cambiar.",
      "El rival puede cambiar aunque lleve un objeto Elección.",
      "No asumas que existe cláusula de sueño.",
    ],
  },
  {
    id: "singles-2",
    format: "singles",
    rank: 2,
    name: "Ataque especial y Canto Mortal",
    wins: 442,
    style: "Ataque especial y control con Canto Mortal",
    difficulty: "Media-Alta",
    author: "Salomé",
    paste: "https://pokepast.es/623716dfc4beaf2e",
    leads: 1,
    box: 8,
    row: 2,
    summary: "Dos atacantes especiales rápidos y Azumarill con Canto Mortal para los combates difíciles.",
    guide: [
      {
        title: "Heatran (inicio)",
        items: [
          "Atacante especial rápido gracias al Pañuelo Elección, con muchas resistencias.",
          "Usa el ataque más adecuado (Lanzallamas, Cañón Resplandor, Tierra Viva, Pulso Umbrío): te quedas bloqueado en él.",
          "Absorbe Fuego le da inmunidad a Fuego y potencia sus ataques de Fuego al activarse.",
          "Cambia a Latios ante ataques de Tierra, y ante ataques de Lucha si es seguro. Latios y Azumarill resisten Agua.",
        ],
      },
      {
        title: "Latios",
        items: [
          "Atacante especial muy potente gracias a las Gafas Elección.",
          "Psíquico contra Lucha y Veneno.",
          "Rayo contra Agua y Volador.",
          "Rayo Hielo contra Dragón, Tierra, Planta y Volador.",
          "Energibola contra Agua, Tierra y Roca. Muy útil contra Hippowdon, Swampert, Gastrodon y Quagsire.",
        ],
      },
      {
        title: "Azumarill",
        items: [
          "No es un Azumarill ofensivo: su función es eliminar rivales difíciles con Canto Mortal.",
          "Herbívoro (Sap Sipper) le da inmunidad a Planta.",
          "La Baya Atania le despierta al instante la primera vez que usa Descanso.",
        ],
      },
      {
        title: "Estrategia con Canto Mortal",
        numbered: true,
        items: [
          "Canto Mortal",
          "Protección para gastar un turno",
          "Descanso si necesitas vida",
          "Cambia antes de que tu contador llegue a cero",
        ],
      },
      {
        title: "Notas",
        items: [
          "Si el rival cambia, pierde su contador de Canto Mortal.",
          "Si Azumarill es tu último Pokémon, vigila muy bien el orden de debilitamiento.",
        ],
      },
    ],
    dangers: [
      "Heatran tiene debilidad ×4 a Tierra.",
      "Heatran y Latios se quedan bloqueados en sus ataques.",
      "Azumarill hace poco daño.",
      "No sacrifiques compañeros sin necesidad: los necesitas para gestionar Canto Mortal.",
      "Insonorizar (Soundproof) impide que Canto Mortal afecte.",
    ],
  },
  {
    id: "singles-3",
    format: "singles",
    rank: 3,
    name: "Control defensivo",
    wins: 345,
    style: "Control defensivo y potenciación extrema",
    difficulty: "Alta",
    author: "Jumpman16",
    paste: "https://pokepast.es/a46c0405f904d689",
    leads: 1,
    box: 8,
    row: 3,
    summary: "Smeargle debilita al rival para que Drapion o Clefable se potencien sin riesgo.",
    guide: [
      {
        title: "Smeargle (inicio)",
        items: [
          "No está pensado para debilitar rivales, sino para dejarlos tocados y facilitar la entrada de Drapion o Clefable.",
          "Deslumbrar: paraliza, reduce la Velocidad y puede impedir que ataque. No afecta a los tipo Eléctrico.",
          "Isofuerza: promedia los ataques de ambos; con las bajas estadísticas de Smeargle reduce mucho el daño del rival.",
          "Tormento: impide repetir el mismo movimiento dos turnos seguidos.",
          "Ojitos Tiernos: baja un nivel el Ataque del rival, con prioridad.",
          "La Banda Aguante le deja sobrevivir a un golpe mortal si está con la vida al máximo.",
        ],
      },
      {
        title: "Drapion",
        items: [
          "Principal Pokémon de potenciación del equipo. Armadura Batalla impide recibir golpes críticos.",
          "Acupresión sube dos niveles una estadística aleatoria que no esté al máximo (Ataque, Defensa, At. Esp., Def. Esp., Velocidad, Precisión o Evasión).",
          "El Lodo Negro le recupera vida cada turno.",
          "Evasión, defensas subidas, Sustituto e inmunidad a críticos lo hacen muy difícil de debilitar.",
        ],
      },
      {
        title: "Rotación de Drapion",
        numbered: true,
        items: [
          "Sácalo ante un rival debilitado",
          "Sustituto cuando sea seguro",
          "Acupresión repetidamente",
          "Descanso cuando necesites vida",
          "Desarme para debilitar rivales",
        ],
      },
      {
        title: "Clefable",
        items: [
          "Alternativa defensiva y atacante especial.",
          "Ignorante ignora los cambios de estadísticas del rival al calcular el daño: ideal contra Danza Espada, Danza Dragón, Paz Mental, Maquinación y Maldición.",
          "Paz Mental sube At. Esp. y Def. Esp.; el máximo es +6 (×4).",
        ],
      },
      {
        title: "Rotación de Clefable",
        numbered: true,
        items: [
          "Sustituto cuando sea seguro",
          "Paz Mental",
          "Repite Paz Mental hasta tener suficientes mejoras",
          "Luz Lunar para recuperar vida",
          "Fuerza Lunar para debilitar rivales",
        ],
      },
    ],
    dangers: [
      "Drapion es débil a Tierra.",
      "Clefable es débil a Acero y Veneno.",
      "Cuidado con Mofa, Otra Vez, Niebla y los movimientos que obligan a cambiar.",
      "Luz Lunar tiene pocos PP y cura menos con lluvia, arena o granizo.",
      "Acupresión sube estadísticas al azar.",
      "Los combates pueden ser bastante largos.",
    ],
  },
  {
    id: "singles-4",
    format: "singles",
    rank: 4,
    name: "Equilibrado",
    wins: 253,
    style: "Potenciación ofensiva y defensiva",
    difficulty: "Media",
    author: "Lumari",
    paste: "https://pokepast.es/04e837c349add51b",
    leads: 1,
    box: 8,
    row: 4,
    summary: "Salamence con Danza Dragón, Suicune con Paz Mental y Scizor como remate con prioridad.",
    guide: [
      {
        title: "Salamence (inicio)",
        items: [
          "Intimidación baja un nivel el Ataque del rival al entrar, lo que facilita usar Sustituto contra atacantes físicos.",
          "Danza Dragón sube Ataque y Velocidad; a diferencia de Garchomp, se sube su propia Velocidad.",
          "No necesitas seis Danzas: con una o dos puede bastar.",
        ],
      },
      {
        title: "Rotación de Salamence",
        numbered: true,
        items: [
          "Sustituto si el enfrentamiento es favorable",
          "Danza Dragón",
          "Otra Danza Dragón si es seguro",
          "Terremoto o Enfado",
        ],
      },
      {
        title: "Suicune",
        items: [
          "Tanque defensivo que sube At. Esp. y Def. Esp. con Paz Mental.",
          "Escaldar tiene un 30% de probabilidad de quemar, lo que reduce el daño físico del rival.",
          "Presión hace que muchos movimientos contra Suicune gasten el doble de PP.",
          "Descanso recupera toda la vida, pero le deja dormido dos turnos.",
        ],
      },
      {
        title: "Rotación de Suicune",
        numbered: true,
        items: ["Paz Mental contra rivales poco peligrosos", "Repite Paz Mental", "Escaldar o Rayo Hielo", "Descanso cuando haga falta"],
      },
      {
        title: "Scizor",
        items: [
          "Atacante físico con prioridad. La Tabla Acero sube un 20% el daño de tipo Acero.",
          "Puño Bala se beneficia de Experto, STAB y la Tabla Acero. Tijera X da cobertura Bicho.",
          "Usa Danza Espada cuando sea seguro y Respiro para recuperar vida.",
        ],
      },
    ],
    dangers: [
      "Salamence tiene debilidad ×4 a Hielo.",
      "Scizor tiene debilidad ×4 a Fuego.",
      "Suicune es débil a Planta y Eléctrico, y sufre mientras está dormido.",
      "No uses Enfado sin comprobar si hay posibles tipo Hada.",
    ],
  },
  {
    id: "singles-5",
    format: "singles",
    rank: 5,
    name: "Ofensiva rápida",
    wins: 234,
    style: "Ofensiva rápida con reserva defensiva",
    difficulty: "Media",
    author: "Lumari",
    paste: "https://pokepast.es/af43c185631e8a8a",
    leads: 1,
    box: 8,
    row: 5,
    summary: "Cloyster con Rompecoraza abre, Garchomp con Pañuelo remata y Suicune aguanta lo difícil.",
    guide: [
      {
        title: "Cloyster (inicio)",
        items: [
          "Uno de los Pokémon más explosivos en individuales.",
          "Rompecoraza: +2 Ataque, +2 At. Esp. y +2 Velocidad; −1 Defensa y −1 Def. Esp.",
          "La Banda Aguante le deja sobrevivir a un golpe mortal con la vida al máximo.",
          "Encadenado garantiza los cinco golpes de Carámbano (25 × 5 = 125 de potencia), que rompen Sustitutos y Bandas Aguante.",
        ],
      },
      {
        title: "Rotación de Cloyster",
        numbered: true,
        items: [
          "Rompecoraza si es seguro",
          "Carámbano contra rivales vulnerables",
          "Surf contra rivales con mucha Defensa física",
          "Explosión como último recurso",
        ],
      },
      {
        title: "Garchomp",
        items: [
          "Atacante rápido gracias al Pañuelo Elección: te bloquea en el movimiento.",
          "Terremoto es el principal; Enfado contra rivales débiles a Dragón; Puya Nociva contra Hada.",
          "Lanzallamas es situacional (contra algunos Acero): este set tiene 0 IVs en At. Esp. y naturaleza Firme.",
        ],
      },
      {
        title: "Suicune",
        numbered: true,
        items: ["Sustituto cuando sea seguro", "Paz Mental", "Repite Paz Mental", "Escaldar para atacar", "Descanso para recuperar vida"],
      },
    ],
    dangers: [
      "Ataques con prioridad del rival después de activar la Banda Aguante.",
      "Ataques de varios golpes contra Cloyster.",
      "Daño residual de arena o granizo.",
      "Ignorante ignora tus mejoras ofensivas.",
      "Suicune solo tiene un movimiento ofensivo.",
      "Cuidado con rivales inmunes al Agua.",
    ],
  },

  // ───────────────────────── DOBLES ─────────────────────────
  {
    id: "doubles-1",
    format: "doubles",
    rank: 1,
    name: "Lluvia",
    wins: 2897,
    style: "Lluvia, velocidad y daño especial",
    difficulty: "Media",
    author: "Lumari",
    paste: "https://pokepast.es/c728510d252e16a9",
    leads: 2,
    box: 9,
    row: 1,
    summary: "Pelipper pone lluvia, Ludicolo va el doble de rápido y Gastrodon absorbe los Surf para potenciarse.",
    guide: [
      {
        title: "Efectos de la lluvia",
        items: [
          "Ataques de Agua ×1,5 y de Fuego ×0,5.",
          "Ludicolo duplica su Velocidad gracias a Nado Rápido.",
          "Vendaval y Trueno no fallan por precisión normal.",
          "Dura cinco turnos, incluido el de activación.",
        ],
      },
      {
        title: "Primer turno habitual",
        items: [
          "Pelipper: Surf, Vendaval o Viento Afín.",
          "Ludicolo: Sorpresa u otro ataque.",
          "Si un rival es especialmente peligroso, Ludicolo usa Sorpresa para que no actúe mientras Pelipper ataca.",
          "Si necesitas más velocidad para todo el equipo, Pelipper usa Viento Afín (duplica la Velocidad cuatro turnos).",
        ],
      },
      {
        title: "Pelipper y Ludicolo",
        items: [
          "Vasta Guardia protege a tu lado de los ataques a varios objetivos (Terremoto, Avalancha, Surf).",
          "Ludicolo es el atacante rápido principal: Surf contra débiles a Agua, Energibola contra Agua, Tierra y Roca, Rayo Hielo contra Dragón, Planta, Tierra y Volador, Sorpresa al entrar.",
        ],
      },
      {
        title: "Gastrodon",
        items: [
          "Inmune a Eléctrico por ser tipo Tierra, e inmune a Agua gracias a Colector.",
          "Cuando recibe un ataque de Agua sube un nivel su At. Esp.",
          "Combo: Pelipper usa Surf → Gastrodon lo absorbe → sube su At. Esp.",
          "Niebla Clara elimina las mejoras del rival (Paz Mental, Danza Dragón, Danza Espada).",
        ],
      },
      {
        title: "Scizor",
        items: [
          "Atacante físico de reserva. Con lluvia, su debilidad a Fuego pasa de ×4 a ×2.",
          "Puño Bala para rematar, Danza Espada cuando se pueda y Protección contra rivales y contra el Surf del compañero.",
        ],
      },
    ],
    dangers: [
      "Surf también golpea a tus compañeros (Ludicolo lo resiste ×0,25 y Pelipper ×0,5).",
      "Gastrodon tiene debilidad ×4 a Planta.",
      "Pelipper tiene debilidad ×4 a Eléctrico.",
      "Cuidado con rivales que cambien el clima y con Espacio Raro, que perjudica a Ludicolo.",
      "No uses Surf junto a Scizor sin valorar el daño.",
    ],
  },
  {
    id: "doubles-2",
    format: "doubles",
    rank: 2,
    name: "Espacio Raro",
    wins: 2874,
    style: "Espacio Raro y atacantes lentos",
    difficulty: "Media",
    author: "justintr",
    paste: "https://pokepast.es/bfbe815b92a67842",
    leads: 2,
    box: 9,
    row: 2,
    summary: "Bronzong pone Espacio Raro mientras Hariyama frena con Sorpresa; luego Machamp y Octillery arrasan.",
    guide: [
      {
        title: "Primer turno habitual",
        items: [
          "Bronzong: Espacio Raro.",
          "Hariyama: Sorpresa contra el rival que pueda impedir que Bronzong active Espacio Raro.",
          "Al final del turno la Llamasfera quema a Hariyama: Agallas le sube el Ataque ×1,5 y evita la reducción de daño por la quemadura.",
        ],
      },
      {
        title: "Espacio Raro",
        items: [
          "Invierte el orden de Velocidad dentro de cada prioridad: los más lentos atacan primero.",
          "Dura cinco turnos incluido el de activación: normalmente tienes cuatro turnos completos.",
          "No vuelvas a usarlo mientras esté activo, salvo que quieras cancelarlo.",
        ],
      },
      {
        title: "Bronzong",
        items: [
          "Giro Bola hace más daño cuanto más lento sea respecto al rival. Psíquico cubre Lucha y Veneno.",
          "Danza Lluvia prepara la entrada de Octillery.",
          "Ignífugo reduce el daño de Fuego. Este Bronzong NO tiene Levitación: recibe daño de Tierra.",
          "La Baya Ziuela lo protege una vez del sueño, la parálisis o la confusión.",
        ],
      },
      {
        title: "Hariyama y Machamp",
        items: [
          "Hariyama: A Bocajarro es el ataque principal, Desarme quita objetos y cubre Psíquico y Fantasma, Cuerpo Pesado contra Hada. Sorpresa solo funciona el primer turno tras entrar.",
          "Machamp: Indefenso hace que sus ataques no fallen. Puño Dinámico (100 de potencia) confunde al rival; Roca Afilada cubre Volador.",
          "La Bola Férrea reduce su Velocidad a la mitad para aprovechar mejor Espacio Raro.",
        ],
      },
      {
        title: "Octillery",
        items: [
          "Atacante especial muy peligroso con Espacio Raro y lluvia.",
          "Salpicar llega a 150 de potencia con toda la vida: 150 × 1,5 STAB × 1,5 lluvia × 1,2 Agua Mística ≈ 405; contra dos rivales ×0,75 ≈ 304 por objetivo.",
          "Pierde potencia con la vida: 75% ≈ 112 · 50% = 75 · 25% ≈ 37.",
        ],
      },
      {
        title: "Combinación ideal",
        numbered: true,
        items: [
          "Bronzong activa Espacio Raro",
          "Hariyama usa Sorpresa",
          "Bronzong usa Danza Lluvia cuando sea seguro",
          "Octillery entra con toda la vida",
          "Octillery usa Salpicar",
        ],
      },
    ],
    dangers: [
      "Mofa puede impedir Espacio Raro, y la Sorpresa del rival puede frenar a Bronzong.",
      "Protección del rival gasta turnos de Espacio Raro.",
      "Los ataques con prioridad siguen funcionando.",
      "Indefenso también hace que a Machamp le acierten siempre.",
      "Cuidado con Absorbe Agua y Colector.",
      "Hariyama y Machamp comparten debilidades.",
      "Octillery pierde daño si recibe golpes antes de atacar.",
    ],
  },
  {
    id: "doubles-3",
    format: "doubles",
    rank: 3,
    name: "Espacio Raro con Cresselia",
    wins: 1642,
    style: "Espacio Raro con activador muy resistente",
    difficulty: "Media",
    author: "Sincci",
    paste: "https://pokepast.es/ec94d7b48949cec3",
    leads: 2,
    box: 9,
    row: 3,
    summary: "Cresselia aguanta casi todo mientras pone Espacio Raro; Pelipper lento ataca bajo la lluvia.",
    guide: [
      {
        title: "Primer turno habitual",
        items: ["Cresselia: Espacio Raro.", "Hariyama: Sorpresa para proteger a Cresselia."],
      },
      {
        title: "Cresselia",
        items: [
          "Muy resistente: PS 120, Defensa 120 y Def. Esp. 130 base. Levitación le da inmunidad a Tierra.",
          "Espacio Raro es su función principal.",
          "Psíquico contra Lucha y Veneno; Rayo Hielo contra Dragón, Tierra, Planta y Volador.",
          "Hierba Lazo pega más cuanto más pesa el rival: útil contra Agua, Tierra y Roca pesados.",
        ],
      },
      {
        title: "Hariyama y Machamp",
        items: [
          "Hariyama: con la Llamasfera activada, A Bocajarro para el daño principal, Desarme contra Psíquico y Fantasma, Cuerpo Pesado contra Hada.",
          "Machamp: el Cinturón de Experto sube un 20% los ataques supereficaces. Puño Fuego cubre Acero, Planta, Bicho y Hielo.",
        ],
      },
      {
        title: "Pelipper",
        items: [
          "La Tobillera Recia le reduce la Velocidad a la mitad: este Pelipper está pensado para atacar con Espacio Raro.",
          "Llovizna pone lluvia al entrar; con ella, Vendaval no falla y Escaldar hace más daño y puede quemar.",
          "Rayo Hielo da cobertura y Protección ayuda a gestionar turnos.",
        ],
      },
    ],
    dangers: [
      "Cresselia es débil a Fantasma, Siniestro y Bicho.",
      "Pelipper tiene debilidad ×4 a Eléctrico, y sin Espacio Raro es muy lento.",
      "Hariyama y Machamp comparten debilidades.",
      "La lluvia reduce el daño de Puño Fuego.",
      "No desperdicies los turnos de Espacio Raro.",
    ],
  },
  {
    id: "doubles-4",
    format: "doubles",
    rank: 4,
    name: "Lluvia ofensiva",
    wins: 1045,
    style: "Lluvia y ataques rápidos a un objetivo",
    difficulty: "Media",
    author: "Eisenherz",
    paste: "https://pokepast.es/bf0032eb959ac699",
    leads: 2,
    box: 9,
    row: 4,
    summary: "Kingdra muy rápido con lluvia y Pelipper rematando con Salmuera; Raikou con Trueno infalible.",
    guide: [
      {
        title: "Idea del equipo",
        items: [
          "Pelipper pone la lluvia y Kingdra duplica su Velocidad con Nado Rápido.",
          "A diferencia del equipo con Ludicolo, no usas Surf ni golpeas al compañero.",
          "Primer turno: Kingdra ataca al rival más peligroso; Pelipper lo remata o usa Viento Afín.",
        ],
      },
      {
        title: "Combo con Salmuera",
        numbered: true,
        items: [
          "Kingdra golpea al rival",
          "El rival queda al 50% de vida o menos",
          "Pelipper usa Salmuera, que pasa de 65 a 130 de potencia, y lo remata",
        ],
      },
      {
        title: "Kingdra",
        items: [
          "Atacante especial rápido principal. Escaldar recibe STAB, lluvia y Vidasfera.",
          "Pulso Dragón da cobertura Dragón; Rayo Hielo contra Planta, Tierra, Volador y Dragón.",
          "La Vidasfera sube el daño un 30% pero quita un 10% de vida en cada ataque.",
        ],
      },
      {
        title: "Raikou y Scizor",
        items: [
          "Raikou: Trueno (110) no falla con lluvia; Rayo es más fiable si se acaba. Fuerza Mental evita el retroceso. Las Gafas Elección lo bloquean en un movimiento.",
          "Scizor: Puño Bala para rematar, Tijera X de cobertura, Danza Espada y Protección. La Baya Zidra le cura un 25% al bajar del 50%.",
        ],
      },
    ],
    dangers: [
      "No tienes Sorpresa.",
      "Espacio Raro invierte tu ventaja de velocidad.",
      "Pelipper es muy vulnerable a Eléctrico.",
      "Kingdra es débil a Dragón y Hada; Raikou, a Tierra.",
      "Perder la lluvia reduce mucho tu efectividad.",
      "No bloquees a Raikou en Trueno si puede entrar un rival de tipo Tierra.",
    ],
  },
  {
    id: "doubles-5",
    format: "doubles",
    rank: 5,
    name: "Espacio Raro, Gravedad y lluvia",
    wins: 1005,
    style: "Espacio Raro, Gravedad y lluvia",
    difficulty: "Media-Alta",
    author: "cayZ5",
    paste: "https://pokepast.es/c24db04b5ff40008",
    leads: 2,
    box: 9,
    row: 5,
    summary: "Dusknoir es inmune a Sorpresa y pone Espacio Raro casi siempre; Machamp y Pelipper rematan.",
    guide: [
      {
        title: "Primer turno habitual",
        items: [
          "Dusknoir: Espacio Raro. Es tipo Fantasma: inmune a Normal y Lucha, y por tanto a Sorpresa.",
          "Hariyama: Sorpresa contra el rival más peligroso.",
        ],
      },
      {
        title: "Dusknoir",
        items: [
          "Tinieblas hace daño fijo igual a su nivel: 50 PS en la Torre, sin depender de estadísticas.",
          "Puño Hielo cubre Dragón, Tierra, Planta y Volador.",
          "Gravedad (cinco turnos) sube la precisión ×1,67 y quita la inmunidad a Tierra de Voladores y Levitación, también a tu Pelipper. No la uses por sistema.",
        ],
      },
      {
        title: "Hariyama, Pelipper y Machamp",
        items: [
          "Hariyama: una vez quemado, aprovecha Agallas con A Bocajarro, Desarme y Cuerpo Pesado.",
          "Pelipper: con la Tobillera Recia entra para poner lluvia y atacar con Espacio Raro (Vendaval, Escaldar, Rayo Hielo, Protección).",
          "Machamp: Puño Dinámico es el ataque principal. Puño Bala tiene prioridad y remata incluso cuando acaba Espacio Raro.",
        ],
      },
    ],
    dangers: [
      "Dusknoir es débil a Fantasma y Siniestro, y tiene pocos PS base.",
      "Gravedad puede quitar la inmunidad a Tierra de tu propio Pelipper.",
      "Machamp ya no falla gracias a Indefenso: no necesita Gravedad.",
      "Los ataques con prioridad siguen funcionando con Espacio Raro.",
      "Cuidado con rivales que usen Mofa.",
    ],
  },

  // ───────────────────────── OTROS ─────────────────────────
  {
    id: "other-explosion",
    format: "other",
    rank: 1,
    name: "Explosión y Erupción",
    wins: null,
    style: "Espacio Raro + Explosión + Erupción con sol",
    difficulty: "Alta",
    author: "Tomas",
    leads: 2,
    box: 10,
    row: 1,
    summary: "Dusknoir pone Espacio Raro, Azelf explota (Dusknoir es inmune) y entra Torkoal a usar Estallido con sol.",
    guide: [
      {
        title: "Plan",
        numbered: true,
        items: [
          "Dusknoir usa Espacio Raro; Azelf ataca o usa Ida y Vuelta",
          "Azelf usa Explosión: Dusknoir es tipo Fantasma y no recibe daño",
          "Entra Torkoal con toda la vida: Sequía pone sol",
          "Torkoal usa Estallido (Erupción) contra los dos rivales; Hariyama ayuda con Sorpresa",
        ],
      },
    ],
    dangers: ["Sin récord comprobado.", "Estallido pierde potencia si Torkoal no tiene toda la vida."],
  },
  // ───────────────────────── MIS EQUIPOS ─────────────────────────
  {
    id: "mine-tr-agallas",
    format: "doubles",
    custom: true,
    rank: 0,
    name: "TR Agallas",
    wins: null,
    style: "Espacio Raro con atacantes que usan Agallas y pegan desde el primer turno",
    difficulty: "Media",
    author: "Comunidad · adaptado por Tomas",
    leads: 2,
    box: 12,
    row: 1,
    summary: "Dusknoir pone Espacio Raro, Hariyama frena con Sorpresa y Ursaring destroza con Imagen; Cresselia lo vuelve a poner.",
    guide: [
      {
        title: "Idea del equipo",
        items: [
          "Nada de turnos de preparación: bajo Espacio Raro, el atacante tiene que pegar fuerte desde que entra.",
          "Dos Pokémon que ponen Espacio Raro: Dusknoir y Cresselia.",
          "Agallas en Hariyama y Ursaring: con su orbe activado, Imagen pasa a 140 de potencia y el Ataque sube ×1,5.",
        ],
      },
      {
        title: "Primer turno habitual",
        items: [
          "Dusknoir: Espacio Raro. Es tipo Fantasma, así que la Sorpresa del rival no le afecta.",
          "Hariyama: Sorpresa contra el rival más peligroso, sobre todo si tiene Mofa. Al final del turno la Toxisfera activa Agallas.",
        ],
      },
      {
        title: "Dusknoir",
        items: [
          "Fuego Fatuo quema a los atacantes físicos y reduce a la mitad su daño.",
          "Divide Dolor aprovecha los PS altos del rival para curarse. Tinieblas hace 50 PS fijos.",
          "Cacheo te muestra el objeto de los rivales al entrar: útil para ver Pañuelos, Cintas o Bandas Aguante.",
        ],
      },
      {
        title: "Hariyama",
        items: [
          "A Bocajarro e Imagen como ataques principales; Avalancha golpea a los dos rivales.",
          "Resiste Siniestro, la debilidad común de Dusknoir y Cresselia.",
          "La Toxisfera hace cada vez más daño: en combates largos no tengas miedo de retirarlo (el contador del veneno se reinicia).",
        ],
      },
      {
        title: "Ursaring",
        items: [
          "Imagen con Agallas es su ataque principal; acierta siempre.",
          "La Llamasfera se activa al final del primer turno en el campo: métele cuando el rival no pueda hacerle mucho daño o cuando caiga un compañero.",
          "Terremoto golpea también a tu compañero: úsalo solo con Cresselia al lado (es inmune por Levitación).",
          "Es tipo Normal: inmune a Fantasma, que amenaza a Dusknoir y a Cresselia.",
        ],
      },
      {
        title: "Cresselia",
        items: [
          "Aguanta muchísimo y vuelve a poner Espacio Raro cuando se acaba o cae Dusknoir.",
          "Paz Mental y Luz Lunar son su plan para el final del combate, cuando ya no hay Espacio Raro.",
        ],
      },
    ],
    dangers: [
      "Nunca uséis Espacio Raro los dos en el mismo turno ni con el efecto activo: el segundo lo cancela.",
      "Mofa impide Espacio Raro: usa la Sorpresa de Hariyama contra quien la tenga.",
      "Dusknoir y Cresselia son débiles a Fantasma y Siniestro.",
      "Ursaring es débil a Lucha; Hariyama, a Volador, Psíquico y Hada.",
      "Avalancha acierta el 90%: si necesitas asegurar el golpe, usa Imagen.",
    ],
  },
  {
    id: "mine-la-muralla",
    format: "singles",
    custom: true,
    rank: 0,
    name: "La Muralla",
    wins: null,
    style: "Parálisis, retroceso y mejoras aguantando",
    difficulty: "Media",
    author: "Tomas",
    leads: 1,
    box: 13,
    row: 1,
    summary: "Togekiss paraliza y hace retroceder, Cresselia gana por desgaste y Heatran se encarga de los Acero.",
    guide: [
      {
        title: "Togekiss · el que controla (inicio)",
        items: [
          "Primero Onda Trueno: paralizado, el rival va a la mitad de velocidad y Togekiss siempre se mueve antes.",
          "Después Tajo Aéreo: con Dicha hace retroceder el 60% de las veces, y la parálisis añade un 25% de que el rival no se mueva.",
          "Maquinación solo cuando el rival ya esté paralizado y no pueda hacerte mucho daño. Respiro para curarte.",
        ],
      },
      {
        title: "Cresselia · la fortaleza",
        items: [
          "Paz Mental varias veces, Luz Lunar para curarte y Psíquico o Fuerza Lunar para atacar.",
          "La Baya Ziuela la protege una vez de quemaduras, sueño o toxina.",
        ],
      },
      {
        title: "Heatran · el plan B",
        items: [
          "Entra contra lo que Togekiss y Cresselia no pueden, sobre todo los tipo Acero.",
          "Rápido gracias al Pañuelo Elección: te bloquea en el ataque que elijas.",
        ],
      },
      {
        title: "Por qué encajan",
        items: [
          "Togekiss y Cresselia son inmunes a Tierra y resisten Lucha, las debilidades de Heatran.",
          "Heatran resiste o es inmune a Acero, Roca, Hielo y Veneno, las debilidades de Togekiss.",
          "Togekiss resiste Siniestro, la debilidad de Cresselia.",
        ],
      },
    ],
    dangers: [
      "Onda Trueno no afecta a los tipo Eléctrico ni Tierra.",
      "Mofa impide Onda Trueno, Maquinación, Paz Mental y las curas.",
      "Ignorante, Niebla y Rugido anulan tus mejoras: contra Quagsire o Clefable, mejor Heatran.",
      "Avalancha puede hacer retroceder a Togekiss y le pega fuerte.",
    ],
  },
  {
    id: "mine-inmunidades",
    format: "singles",
    custom: true,
    rank: 0,
    name: "Inmunidades",
    wins: null,
    style: "Cambiar al Pokémon inmune al ataque que viene, entrar sin recibir daño y atacar o prepararse",
    difficulty: "Media",
    author: "Tomas",
    leads: 1,
    box: 14,
    row: 1,
    summary: "Cada debilidad de un Pokémon la cubre una inmunidad de otro: Gliscor, Vaporeon y Rotom Calor entran gratis y castigan.",
    switchTable: [
      { attack: "Eléctrico", to: "Gliscor", why: "Inmune (tipo Tierra). Responde con Terremoto, supereficaz" },
      { attack: "Tierra", to: "Gliscor o Rotom Calor", why: "Los dos son inmunes (Volador y Levitación)" },
      { attack: "Agua", to: "Vaporeon", why: "Inmune con Absorbe Agua, y además se cura" },
      { attack: "Hielo", to: "Rotom Calor", why: "Lo resiste. Gliscor es débil ×4: sácalo YA" },
      { attack: "Planta", to: "Rotom Calor", why: "Lo resiste ×¼. Vaporeon es débil" },
      { attack: "Fuego", to: "Vaporeon", why: "Lo resiste; Rotom Calor también" },
      { attack: "Lucha", to: "Gliscor", why: "Lo resiste" },
      { attack: "Veneno", to: "Gliscor", why: "Lo resiste, y con Antídoto no le afecta el envenenamiento" },
      { attack: "Bicho / Hada / Acero", to: "Rotom Calor", why: "Los resiste (Fuego)" },
      { attack: "Roca", to: "Vaporeon", why: "Nadie lo resiste; Vaporeon es quien mejor lo aguanta" },
      { attack: "Siniestro / Fantasma", to: "Vaporeon", why: "Nadie lo resiste; Vaporeon aguanta y se cura con Deseo" },
      { attack: "Paz Mental, Danza Dragón y otras mejoras", to: "Vaporeon", why: "Niebla borra todas las mejoras del rival" },
    ],
    alternates: {
      key: "mine-inmunidades-alt",
      title: "Alternativas a Rotom Calor (caja 14, fila 2)",
      note: "Llevan objetos distintos a los de Gliscor y Vaporeon, así que puedes cambiarlas por Rotom sin repetir objeto.",
    },
    guide: [
      {
        title: "La regla del equipo",
        items: [
          "No se trata de aguantar golpes, sino de no recibirlos: cuando sepas qué ataque viene, cambia al Pokémon inmune.",
          "El que entra llega con toda la vida y puede atacar o prepararse en el turno siguiente.",
          "Mira la tabla de arriba antes de cada turno.",
        ],
      },
      {
        title: "Gliscor (inicio)",
        items: [
          "Antídoto: el veneno de su Toxisfera le cura cada turno en lugar de dañarle, y no le pueden dormir, quemar ni paralizar.",
          "Contra rivales Eléctricos o de Tierra entra gratis, usa Danza Espada y barre con Terremoto.",
          "Colmillo Hielo cubre Dragón, Volador y Planta. Respiro para curarse.",
          "Débil ×4 a Hielo y débil a Agua: ante esos ataques, cambia.",
        ],
      },
      {
        title: "Vaporeon",
        items: [
          "Absorbe Agua: los ataques de Agua le curan en lugar de dañarle.",
          "Niebla borra todas las mejoras de los dos Pokémon: es la respuesta a los Raikou con Paz Mental.",
          "Deseo cura la mitad de su vida al turno siguiente, a ella o a quien entre en su lugar.",
          "Escaldar puede quemar a los atacantes físicos.",
        ],
      },
      {
        title: "Rotom Calor",
        items: [
          "Levitación le hace inmune a Tierra. Solo es débil a Agua (Vaporeon es inmune) y a Roca.",
          "Con Gafas Elección pega muy fuerte, pero se queda bloqueado en el ataque que elija hasta que cambie.",
          "Voltiocambio ataca y cambia a otro en el mismo turno: perfecto para ir al Pokémon inmune.",
          "Bola Sombra cubre a los tipo Fantasma y Psíquico.",
        ],
      },
    ],
    dangers: [
      "Nadie resiste Siniestro, Fantasma ni Roca.",
      "Un rival con Hielo y Tierra a la vez complica a Gliscor.",
      "Un rival con Agua y Eléctrico a la vez obliga a adivinar cuál va a usar.",
      "Cada cambio que falles, el que entra recibe un golpe supereficaz: si dudas, cambia al que mejor lo aguante.",
    ],
  },
  {
    id: "mine-relevo-ohko",
    format: "singles",
    custom: true,
    rank: 0,
    name: "Relevo OHKO",
    wins: null,
    style: "Dormir al rival, acumular Velocidad con Ninjask y pasársela a Machamp para ganar con ataques de un golpe",
    difficulty: "Fácil",
    author: "ScrubGang · adaptado por Tomas",
    leads: 1,
    box: 15,
    row: 1,
    summary:
      "Ninjask duerme al rival, pone Sustituto y gana Velocidad cada turno; con Relevo se lo pasa todo a Machamp, que con Indefenso acierta siempre Frío Polar y Fisura.",
    guide: [
      {
        title: "⚠️ Antes de usar Espora: ¿es de tipo Planta?",
        items: [
          "Espora no afecta a los Pokémon de tipo Planta: no es que falle, es que son inmunes. Tampoco duerme a los que tienen Insomnio, Espíritu Vital o Funda.",
          "La líder Gardenia lleva solo Pokémon de tipo Planta (Breloom, Roserade, Cradily, Rotom Corte, Venusaur…): contra ella, nada de Espora.",
          "Contra un Planta: Sustituto, Relevo a Machamp lo antes posible, y Fisura o Frío Polar.",
          "Ojo con Breloom: también tiene Espora y Ultrapuño con prioridad. No te entretengas con él.",
        ],
      },
      {
        title: "Cómo se juega (el 90 % de las veces)",
        numbered: true,
        items: [
          "1. Ninjask sale de inicio y usa Espora: el rival se duerme.",
          "2. Pon Sustituto. Usa Cháchara para confundir al rival o romperle la Banda Aguante.",
          "3. Si el rival se despierta, vuelve a usar Espora. Mientras tanto, Impulso sube la Velocidad de Ninjask cada turno.",
          "4. Relevo a Machamp: recibe el Sustituto y todas las subidas de Velocidad.",
          "5. Con Machamp, pulsa Frío Polar o Fisura tres veces y ganas. Con Indefenso no fallan nunca.",
          "6. Contra Pokémon con Robustez, usa Puño Dinámico o Velocidad Extrema hasta que caigan: todos los que tienen Robustez reciben al menos daño neutro de Puño Dinámico.",
        ],
      },
      {
        title: "Ninjask (inicio)",
        items: [
          "Es el Pokémon más rápido que se permite en la Torre (Deoxys Velocidad está prohibido).",
          "Su trabajo es pasar las subidas de Velocidad a Machamp sin riesgo.",
          "Cháchara confunde para romper Banda Aguante o Baya Ziuela. En su lugar puedes usar Masa Cósmica.",
        ],
      },
      {
        title: "Machamp (el que barre)",
        items: [
          "Frío Polar y Fisura dejan K.O. de un golpe a casi todo.",
          "Solo esquivan las dos los Hielo/Volador (Articuno y Delibird) y los que tienen Robustez: a esos, Puño Dinámico, que les hace daño neutro.",
          "Velocidad Extrema tiene prioridad: sirve para rematar a los que aguantan con Banda Aguante.",
        ],
      },
      {
        title: "Magnezone (opcional)",
        items: [
          "Hace de apoyo y de segundo atacante.",
          "Rayo y Rayo Hielo pegan neutro a casi todo, salvo a otros Magnezone.",
          "Onda Vacío tiene prioridad para rematar a los que llevan Banda Aguante.",
          "En lugar de Cascabel Concha puedes llevar Baya Chiri o Baya Yapati.",
        ],
      },
      {
        title: "Cuándo no funciona y qué hacer",
        items: [
          "Rival de tipo Planta, como todo el equipo de Gardenia (Espora no le afecta): pon Sustituto y haz Relevo a Machamp. O quédate con Ninjask y usa Cháchara hasta debilitarlo.",
          "Rival más rápido que tú: al autor solo le pasó con un Staraptor con Pañuelo Elección. Cuando vaya a usar Sacrificio, cambia a Magnezone; el resto, igual que siempre.",
          "Rival con una habilidad que bloquea Espora: hay 3 equipos con Espeon de inicio con Espejo Mágico. Pon Sustituto cuando use Reflejo y haz Relevo directamente a Machamp o Magnezone.",
          "Rival con un objeto que evita los estados: pon Sustituto primero y luego usa Espora o Cháchara dos veces.",
        ],
      },
    ],
    dangers: [
      "Frío Polar no afecta a los tipo Hielo y Fisura no da a Voladores ni a los que tienen Levitación: elige el que sirva.",
      "Indefenso también hace que los ataques del rival contra Machamp acierten siempre.",
      "Espora tampoco funciona contra Insomnio ni Espíritu Vital.",
      "Son Pokémon editados: ninguno aprende esos movimientos de forma normal. El juego los acepta, pero PKHeX los marca como ilegales.",
    ],
  },
];

export const byFormat = (format: Team["format"]) => TEAMS.filter((t) => t.format === format && !t.custom);
export const customTeams = (format?: Team["format"]) =>
  TEAMS.filter((t) => t.custom && (!format || t.format === format));
export const findTeam = (id: string) => TEAMS.find((t) => t.id === id);
