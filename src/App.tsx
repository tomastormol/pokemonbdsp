import { useEffect, useState, type ReactNode } from "react";
import { HomePage } from "./pages/HomePage";
import { TeamListPage } from "./pages/TeamListPage";
import { TeamPage } from "./pages/TeamPage";
import { MechanicsPage } from "./pages/MechanicsPage";
import { RulesPage } from "./pages/RulesPage";
import { StreaksPage } from "./pages/StreaksPage";
import { RivalsPage } from "./pages/RivalsPage";
import { PokedexPage } from "./pages/PokedexPage";
import { findTeam } from "./data/teams";

const NAV = [
  { hash: "#/", label: "Mi partida", short: "Partida" },
  { hash: "#/rachas", label: "Mis rachas", short: "Rachas" },
  { hash: "#/rivales", label: "Rivales", short: "Rivales" },
  { hash: "#/pokedex", label: "Pokédex", short: "Pokédex" },
  { hash: "#/individuales", label: "Individuales", short: "1v1" },
  { hash: "#/dobles", label: "Dobles", short: "2v2" },
  { hash: "#/mecanicas", label: "Mecánicas", short: "Mecánicas" },
  { hash: "#/reglas", label: "Reglas", short: "Reglas" },
];

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash || "#/");
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash || "#/");
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);

  let page: ReactNode;
  let active = "#/";
  if (hash.includes("access_token") || hash.includes("error_description")) {
    // Vuelta desde el enlace del email: Supabase lee la sesión de la dirección.
    page = <StreaksPage />;
    active = "#/rachas";
  } else if (parts[0] === "equipo" && parts[1]) {
    page = <TeamPage id={parts[1]} />;
    const f = findTeam(parts[1])?.format;
    active = f === "singles" ? "#/individuales" : f === "doubles" ? "#/dobles" : "#/";
  } else if (parts[0] === "individuales") {
    page = <TeamListPage format="singles" />;
    active = "#/individuales";
  } else if (parts[0] === "dobles") {
    page = <TeamListPage format="doubles" />;
    active = "#/dobles";
  } else if (parts[0] === "mecanicas") {
    page = <MechanicsPage />;
    active = "#/mecanicas";
  } else if (parts[0] === "pokedex") {
    page = <PokedexPage />;
    active = "#/pokedex";
  } else if (parts[0] === "rivales") {
    page = <RivalsPage />;
    active = "#/rivales";
  } else if (parts[0] === "rachas") {
    page = <StreaksPage />;
    active = "#/rachas";
  } else if (parts[0] === "reglas") {
    page = <RulesPage />;
    active = "#/reglas";
  } else {
    page = <HomePage />;
  }

  return (
    <>
      <header className="topbar">
        <div className="wrap">
          <a className="brand" href="#/">
            Torre Batalla <span>BDSP</span>
          </a>
          <nav className="nav" aria-label="Secciones">
            {NAV.map((n) => (
              <a key={n.hash} href={n.hash} className={n.hash === active ? "active" : undefined}>
                <span className="long">{n.label}</span>
                <span className="short">{n.short}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="wrap">{page}</main>
      <footer className="wrap footer muted small">
        Guía de Tomas · Pokémon Diamante Brillante / Perla Reluciente · Sprites de PokéAPI
      </footer>
    </>
  );
}
