# Capturas reales de la UI para la portada

Las seis miniaturas del panel de producto (`public/media/preview/`) salen de
la app real, no de un mock HTML:

| Índice | Función | Asset | Origen |
| --- | --- | --- | --- |
| 0 | Una bóveda para todo | `vault.webm` / `vault.mp4` + `vault-poster.webp` | Componente QML real `LoginDetail` |
| 1 | Cifrado con tu clave | `keys.webp` | Captura real `docs/readme/screenshot-keys.png` (recorte) |
| 2 | Copias de seguridad cifradas | `backup.webp` | `BackupWindow.qml` real (raíz convertida en `Pane` para captura) |
| 3 | Búsqueda privada | `search.webm` / `search.mp4` + `search-poster.webp` | `SearchField` + `EntryListPane` reales con datos de ejemplo |
| 4 | Se bloquea cuando te alejas | `lock.webm` / `lock.mp4` + `lock-poster.webp` | `LockScreen` real sobre `LoginDetail` real |
| 5 | Nativo en KDE Plasma | `plasma.webp` | Captura real `docs/readme/screenshot-vault.png` (recorte) |

## Cómo se generan

Qt 6 trae `qmltestrunner`, que permite cargar QML con
`QT_QPA_PLATFORM=offscreen` y `QT_QUICK_BACKEND=software`. El módulo QML que
genera `just check` en `kryptopass-desktop/target/cxxqt/qml_modules` se copia a
un directorio temporal sin la línea `optional plugin`, se sustituyen los
modelos C++ (`SecretStore`, `KeyStore`, `BackupController`) por objetos QML
mínimos con datos inventados y se inyecta un `org.kde.ki18n` de captura que
lee las traducciones de `po/es/org.kryptopass.desktop.po`.

Cada escena es un `TestCase` que fija un tiempo `t`, llama a
`scene.grabToImage(..., Qt.size(880, 540))` y guarda frames PNG; después
`ffmpeg` los monta en WebM (VP9) y MP4 (H.264) a 20–25 fps:

```sh
QT_QPA_PLATFORM=offscreen QT_QUICK_BACKEND=software \
QT_QUICK_CONTROLS_STYLE=org.kde.desktop LANG=es_ES.UTF-8 LANGUAGE=es \
/usr/lib/qt6/bin/qmltestrunner -import imports -input tst_vault.qml

ffmpeg -framerate 20 -i frames/vault/frame_%04d.png \
  -c:v libvpx-vp9 -b:v 0 -crf 32 -pix_fmt yuv420p vault.webm
ffmpeg -framerate 20 -i frames/vault/frame_%04d.png \
  -c:v libx264 -pix_fmt yuv420p -crf 21 -preset slow -movflags +faststart vault.mp4
```

`--screenshot` de la app (`QQuickWindow::grabWindow()` offscreen) sigue siendo
la vía para capturas estáticas de la ventana completa, pero necesita un perfil
desbloqueado; para animaciones y piezas concretas el harness QML es
determinista y no toca la bóveda ni el llavero.

En la web, el panel ensaya solo el `<video>` activo cuando está visible y
`prefers-reduced-motion` está desactivado; con movimiento reducido o sin JS se
queda el póster.

## Tema claro y oscuro

Cada captura tiene su pareja: `nombre.webp` (oscura) y `nombre-light.webp`
(clara). `Shot.astro` y `Clip.astro` ponen las dos y el CSS muestra la del tema
activo; el navegador solo descarga la imagen visible.

Las del carrusel (`public/media/showcase/`) y las claras de `preview/` salen de
la app completa, arrancada con `bwrap` en una sesión aislada: carpeta personal
ficticia (`/home/alex`), llavero y D-Bus propios, un KWin virtual y los datos de
demostración. Nunca se capturan desde el perfil real, porque las rutas y los
nombres acaban publicados.

La página inglesa usa su propio juego en `public/media/en/`, con la app y los
datos de demostración en inglés y los mismos nombres de archivo.
