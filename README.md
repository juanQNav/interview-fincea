# Preparación técnica: Fincea

Aplicación estática en español para practicar 200 preguntas de desarrollo web, fintech e inteligencia artificial. Las respuestas incluyen una versión breve para entrevista y explicaciones técnicas; algunos conceptos clave tienen diagramas SVG.

## Probar localmente

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. No se requieren dependencias de ejecución. Las calificaciones se guardan en el `localStorage` del navegador actual.

## Pruebas

```bash
npm test
```

La suite verifica la estructura del banco, diagramas, navegación, calificaciones, progreso y shuffle.

## GitHub Pages

El sitio usa rutas relativas y archivos estáticos. Puede publicarse desde la raíz del repositorio mediante la configuración de GitHub Pages.
