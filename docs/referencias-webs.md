# Referencias: webs de gestores de contraseñas

Pasada del 2026-12-20 sobre webs de competidores para sacar ideas de estructura,
tono y presentación. Filtro aplicado: nos quedamos con lo que encaja con un
proyecto abierto y de comunidad (estilo KDE) y descartamos el lenguaje
corporativo.

Capturas locales (no versionadas): `../../.playwright-mcp/refs/<sitio>-top.png`
y `<sitio>-full.png`.

## Qué hemos mirado

| Sitio | Captura | Idea principal |
| --- | --- | --- |
| 1Password | `1password-top.png` | Titular grande centrado, dos CTA y captura del producto justo debajo, en un marco con degradado. |
| Bitwarden | `bitwarden-top.png` | Eyebrow de autoridad, titular centrado, CTA y collage de UI flotante muy colorido. |
| Passbolt | `passbolt-top.png` | "Open source" como primer mensaje, banner de roadmap, captura del producto y nav con Security/Roadmap/Changelog/Community. |
| KeePassXC | `keepassxc-top.png` | Web clásica de proyecto: descarga primero, ilustración, Screenshots/Docs/Team, auditorías de seguridad. |
| Proton Pass | `protonpass-top.png` | Hero limpio con degradado y mockup de móvil grande; mucha prueba social (descartable). |
| pass | `passwordstore-top.png` | Minimalismo Unix: texto, código y honestidad, sin marketing. |
| kde.org | `kde-top.png` | Tono de comunidad: "What is KDE?", banner de anuncio, tipografía enorme, botones azul/verde, selector de idioma. |

## Patrones que sí queremos

1. **Producto en el hero.** Las tres webs comerciales enseñan la app nada más
   entrar. Nosotros tenemos capturas buenas y no enseñamos ninguna.
2. **Descargar como acción principal.** KeePassXC y Passbolt ponen Download en
   el nav y como primer botón. Para un usuario normal, "View on GitHub" no es
   una acción.
3. **Nav corto y de proyecto**: Producto, Seguridad, Descargar, Roadmap,
   Changelog, Comunidad. Passbolt y KeePassXC lo hacen; nosotros podemos
   añadir Arquitectura.
4. **Banner fino de anuncio/roadmap.** Passbolt lo usa para hitos de
   seguridad; KDE para financiación. Nosotros podemos usarlo para releases o
   para el estado experimental de Android/Sync.
5. **Capturas con contexto y pies.** KeePassXC tiene página de Screenshots;
   nosotros podemos integrarlas en la portada y reutilizarlas.
6. **Seguridad de primer nivel.** Página propia, con modelo de amenazas,
   límites conocidos y auditorías cuando existan. KeePassXC enlaza sus
   auditorías desde la portada; Passbolt tiene Security en el nav.
7. **Transparencia de proyecto.** Roadmap, changelog, blog y equipo son
   normales en proyectos abiertos y generan confianza. KryptoPass ya tiene
   hoja de ruta; hay que enseñarla.
8. **Tono directo, sin hype.** "No-nonsense, ad-free, tracker-free,
   cloud-free" (KeePassXC) o el texto plano de pass funcionan mejor para
   nuestro público que "the most trusted".
9. **Honestidad sobre límites.** Ya decimos que el índice local va en claro;
   eso, bien presentado, es un argumento de confianza, no un defecto que
   esconder.
10. **Selector de idioma visible.** kde.org lo tiene en la cabecera. Con Astro
    i18n nativo es barato añadirlo.

## Anti-patrones (fuera)

- "Talk to sales", "Get started free", precios y comparativas de planes.
- "Trusted by X organisations", logos de prensa, testimonios y valoraciones.
- Menús por sector (Business, Enterprise, Healthcare, Legal…).
- Hype de IA y de "agents".
- Degradados corporativos y collages que tapan el producto real.
- Prueba social inventada o prestada: nosotros tenemos GPL, código y
  comunidad, que es prueba real.

## Estructura propuesta para kryptopass.org

- **Nav**: Producto · Seguridad · Descargar · Arquitectura · Comunidad (GitHub,
  Discord) · selector ES/EN.
- **Portada**: hero con captura real y CTA de descarga; franja de confianza
  (GPL-3.0, local-first, sin cuenta); características con capturas; cómo
  funciona; resumen de seguridad con enlace al modelo de amenazas; estado del
  proyecto; comunidad.
- **/descargar**: releases, requisitos, AUR/Flatpak cuando existan y compilar
  desde fuente.
- **/seguridad**: modelo de amenazas, qué protege y qué no, auditorías
  (pendientes) y cómo reportar una vulnerabilidad.
- **/arquitectura**: crates, flujo OpenPGP, Sync y relay, enlaces a los repos.
- **/estado** o enlace a la hoja de ruta y al changelog de releases.

## Idioma con Astro

Astro recomienda su i18n nativo: rutas por idioma y diccionarios propios, sin
traducción automática.

- `i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: false } }`
  en `astro.config.mjs`.
- Español en `/`, inglés en `/en/`; `getRelativeLocaleUrl()` para enlaces y
  `hreflang` en el layout.
- Textos compartidos en `src/i18n/es.ts` y `src/i18n/en.ts`.
- Selector de idioma en la cabecera, como kde.org.
- Si más adelante se quiere automatizar, se puede enchufar un proveedor, pero
  el texto de producto conviene escribirlo a mano por idioma.

## Segunda pasada: craft y motion (Awwwards y similares)

Pasada del 2026-12-20 por Awwwards (sección Technology, Sites of the Day,
Elements) y sitios premiados para resolver tres problemas del primer borrador:
las tarjetas redondeadas con iconos, el aviso amarillo de "warning" y un fondo
plano sin movimiento. Capturas locales en `.playwright-mcp/refs/` (`mcp-*.png`).

Referencias abiertas con el navegador y qué se llevó de cada una:

- **Illoca (awwwards SOTD)** (`illoca.unseen.co`): el fondo es una retícula de
  papel que sostiene la página entera, sin tarjetas ni bordes entre secciones;
  las anotaciones van en monoespaciada con marcas `+`; el footer invierte a
  "blueprint" con un wordmark gigante. Aplicado: retícula global + `.section`
  sin cajas, llamadas con `+` y la retícula global deformada por gravedad
  alrededor de los elementos marcados con `data-gravity`, footer azul con
  `KRYPTOPASS` a sangre.
- **Beker - Guiramand & Associates** (`bgslaw.ch`): áreas de práctica como
  índice editorial: número, regla de 1 px, título grande, microdescripción y
  flecha; cero ornamento. Aplicado: lista de características numerada `01–06`,
  pipeline de seguridad y filas de comunidad.
- **Almost Human** (`almosthuman.tech`): bloques de código como pieza visual,
  columnas acordeón y contraste fuerte de tipografía. Aplicado: panel
  `kryptopass — bóveda` tipo terminal que va cambiando con la característica
  activa al hacer scroll.
- **Linear** (`linear.app`): nodos y flechas de 1 px para explicar un pipeline;
  captura del producto grande como escena, no como tarjeta decorada. Aplicado:
  línea de seguridad que se dibuja al entrar en pantalla y capturas a sangre en
  una banda oscura.
- **Resend** (`resend.com`): secciones de producto a pantalla completa con
  tipografía grande y mockups integrados; poca caja y mucho aire. Aplicado:
  ritmo alterno claro/oscuro y capturas sin marcos redondeados.
- **Clarify, KDE.org y la guía de teardowns de Awwwards**: abrir secciones con
  tipografía enorme en vez de un "eyebrow" sobre cada título; numeración de
  sección discreta; wordmark de footer; motion nativo con scroll (reveals con
  IntersectionObserver, sticky, parallax suave, barra de progreso, marquee,
  respeto a `prefers-reduced-motion`).

### Qué se cambió en la portada

- Fuera las tarjetas con iconos en cuadraditos de color: las 6 características
  son ahora filas con reglas finas y un panel terminal sticky que muestra una
  mini-escena (bóveda, cifrado PGP, copia `.kpb`, búsqueda, bloqueo, escritorio)
  según la fila activa.
- Fuera la caja amarilla de aviso y la tarjeta blanca redondeada de descarga:
  la sección de descarga es una banda "blueprint" oscura con un **ledger de
  estado** en monoespaciada (cuadraditos verdes/ámbar solo como marcador de
  texto, sin fondos de color).
- Seguridad pasa de 3 tarjetas a un pipeline de 3 pasos sobre una línea que se
  dibuja con el scroll, más dos notas editoriales y una nota al pie con `*`.
- Comunidad pasa de tarjetas a filas de enlaces gigantes con número, título,
  descripción y flecha animada; los repos van en una tabla de reglas finas.
- Radios pequeños (2–5 px), sin píldoras; botones y marcos rectos.
- Fondo vivo: retícula global de 76 px en un canvas fijo (mismo color, paso y
  máscara radial que antes) que se deforma por gravedad alrededor de cualquier
  elemento marcado con `data-gravity`: cada punto de la malla se atrae hacia el
  rectángulo marcado como si fuera una masa pesada sobre una lámina de
  espacio-tiempo. `data-gravity` admite un número de masa (1 por defecto): la
  atracción escala linealmente y el radio de influencia con su raíz cuadrada.
  Ahora mismo: captura del hero `1.15`, panel de vista previa `0.9`, botón
  principal `0.5` y enlace secundario `0.38`.
  con caída cuadrática y radio proporcional al tamaño del elemento; el resto de
  la malla queda igual. Sin relleno ni cajas. Además: orbes de luz que derivan
  despacio, grano sutil, curvas de puntitos en el hero (onda de dos armónicos
  arriba y abajo, deriva senoidal media, curva de Edwards25519 de Ed25519,
  figura de Lissajous 3:2 y un paquete de ondas gaussiano; todas calculadas en
  build time y sin etiquetas ni fórmulas visibles) y un parallax muy leve con
  el ratón. Nada de `filter: blur()` ni `backdrop-filter` (caros de pintar;
  provocaban capturas lentas y frames en blanco).
- Motion de scroll: reveals escalonados, parallax suave en las capturas,
  marquee de especificaciones, barra de progreso, scrollspy en el nav y
  animaciones desactivadas con `prefers-reduced-motion`. Sin JS todo queda
  visible.
- Panel de producto con UI real de la app: clips y capturas renderizadas desde
  los componentes QML reales (`LoginDetail`, `LockScreen`, `EntryListPane`,
  `SearchField`, `BackupWindow`…) en offscreen con `qmltestrunner` +
  `grabToImage` y montadas con ffmpeg; ver `docs/capturas-ui.md`.
- Footer invertido en azul de marca con retícula, wordmark `KRYPTOPASS` a
  sangre y nota legal encima.

### Anti-patrones confirmados (fuera)

- Tarjetas blancas redondeadas con sombra + icono en tile pastel.
- Cajas de aviso amarillas con borde redondeado.
- Píldoras para etiquetas, chips o contadores.
- "Eyebrow" repetido encima de cada titular; mejor numeración de sección y
  titulares grandes.
- Fondos planos sin textura ni movimiento; pero sin abusar de filtros caros.
