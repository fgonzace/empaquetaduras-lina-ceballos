# Plan: Feature 015

## Estrategia
Agregar un SVG inline reutilizable dentro de `WhatsAppButton` para no depender de descargas externas ni assets nuevos.

## Cambios tecnicos
- Crear `WhatsAppIcon` dentro del componente.
- Reemplazar el span con letra `W`.
- Preservar color verde en boton normal y outline.
