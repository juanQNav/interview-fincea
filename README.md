# Preparación técnica: Fincea

Aplicación estática en español para practicar 200 preguntas de desarrollo web,
fintech e inteligencia artificial. Las respuestas incluyen una versión breve
para entrevista y explicaciones técnicas; algunos conceptos clave tienen
diagramas SVG.

## Probar localmente

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. No se requieren dependencias de ejecución. Las
calificaciones se guardan en el `localStorage` del navegador actual.

## Pruebas

```bash
pnpm test
```

La suite verifica la estructura del banco, diagramas, navegación,
calificaciones, progreso y shuffle.

## GitHub Pages

URL de GitHub Pages: [Preparación técnica: Fincea](https://juanqnav.github.io/interview-fincea/).

El sitio usa rutas relativas y archivos estáticos, y se publica desde la raíz de
la rama `main` mediante GitHub Pages.
