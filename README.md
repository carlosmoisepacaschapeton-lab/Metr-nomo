# RitmoLab

Metrónomo, práctica de lectura y afinador en una aplicación web instalable. Los sonidos se sintetizan en el dispositivo.

## Trabajar en Windows con Codex

Con Git instalado, abre PowerShell en la carpeta donde quieres guardar el proyecto. Para la primera copia usa

```powershell
git clone https://github.com/carlosmoisepacaschapeton-lab/Metr-nomo.git
cd Metr-nomo
```

Si ya tienes una copia, abre su carpeta y revisa `git status` antes de actualizar con `git pull --ff-only`. Abre esa carpeta como proyecto en Codex. Para cada mejora crea una rama con `git switch -c mejora/nombre-del-cambio`.

## Vista previa

Con Python 3 instalado en Windows, ejecuta `Probar.cmd` desde la carpeta del proyecto. También puedes usar `python -m http.server 8080 --bind 127.0.0.1` y abrir http://127.0.0.1:8080/ en el navegador. Detén el servidor con Ctrl+C. El micrófono requiere permiso del navegador.

## Antes de publicar

- Revisa Clásico y Subdivisión a 375 px de ancho. Comprueba que el BPM y el volumen se actualicen arriba y abajo.
- En 3/8 prueba ambas unidades. En 6/8, 9/8 y 12/8 comprueba dos, tres y cuatro pulsos, respectivamente.
- La galería superior aplica una figura a todo el compás. Las tarjetas bajo las barras modifican un solo tiempo.
- Cambia la percusión y el instrumento durante la reproducción. Al detener, comprueba que no queden sonidos.
- Prueba la recarga sin red después de la primera carga. Si añades recursos esenciales, actualiza la lista y versión en sw.js.
- Revisa los cambios en GitHub antes de integrar en main. La publicación en GitHub Pages usa la ruta /Metr-nomo/.

La prueba local no actualiza la versión publicada.
