# Torre Batalla BDSP · Guía

Web sencilla (React + TypeScript + Vite) con mi guía de equipos para la Torre Batalla de Pokémon Diamante Brillante / Perla Reluciente.

- **Mi partida**: qué equipo hay en cada fila de las cajas 8, 9 y 10.
- **Individuales / Dobles**: ranking de equipos, sets completos (con botón para copiar en formato Showdown), cómo jugarlos y peligros.
- **Mis rachas**: contador de victorias seguidas por equipo (+1 victoria, derrota con nota, deshacer), historial, mejor racha y copia de seguridad exportable. Se guarda en el navegador (localStorage).
- **Mecánicas** y **Reglas**: tablas de consulta rápida, orden recomendado de prueba y reglas de oro.

## Usarla en local

```bash
npm install
npm run dev      # abre http://localhost:5173
npm run build    # genera la versión final en dist/
```

## Publicarla gratis en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `torre-batalla-bdsp`).
2. Desde esta carpeta:

   ```bash
   git init
   git add .
   git commit -m "Guía Torre Batalla BDSP"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/torre-batalla-bdsp.git
   git push -u origin main
   ```

3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Cada `push` a `main` publica la web automáticamente (workflow en `.github/workflows/deploy.yml`).
   La dirección será `https://<tu-usuario>.github.io/torre-batalla-bdsp/`.

La navegación usa `#/...` y rutas relativas, así que funciona con cualquier nombre de repositorio.

## Rachas en la nube (Supabase)

Con la sesión iniciada (enlace al email), las rachas se guardan en Supabase y se ven en todos los dispositivos.
Sin sesión, se quedan solo en el navegador.

- Configuración del cliente: `src/data/supabase.ts` (URL y clave *publishable*, que son públicas).
- Tabla y reglas de seguridad: `supabase/schema.sql` (pegar en Supabase › SQL Editor).
- En Supabase › Authentication › URL Configuration: *Site URL* = la dirección de GitHub Pages, y en
  *Redirect URLs* añadir también `http://localhost:5173/**` para probar en local.

## Editar el contenido

| Qué cambiar | Archivo |
| --- | --- |
| Textos de cada equipo (cómo jugar, peligros, caja/fila); los propios llevan `custom: true` | `src/data/teams.ts` |
| Sets de los Pokémon (objeto, EVs, movimientos…) | `src/data/sets.ts` |
| Mecánicas, reglas de oro, orden de prueba y fuentes | `src/data/mechanics.ts` |
| Contador de rachas (lógica, almacenamiento y fusión) | `src/data/streaks.ts` |
| Sincronización con la cuenta | `src/data/sync.ts` |
| Estilos | `src/styles.css` |

Los sprites se cargan desde [PokéAPI](https://github.com/PokeAPI/sprites).
