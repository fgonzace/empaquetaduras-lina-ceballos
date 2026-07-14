# Plan: Feature 011

## Estrategia
Implementar la mejora sobre el modelo existente `ProductImage` sin migracion nueva. La imagen se guardara en `public/uploads/products` y se registrara como imagen primaria del producto.

## Cambios tecnicos
- Actualizar `ProductForm` con campo file, ayuda de condiciones y previsualizacion de imagen actual.
- Ajustar `app/admin/productos/actions.ts` para validar y guardar imagen.
- Incluir imagen primaria en consultas del admin y catalogo publico.
- Extender `PublicProduct` con `imageUrl`, `imageAlt`, `isActive` y `categoryIsActive`.
- Cambiar ficha de producto para renderizar estado no disponible cuando corresponda.
- Ajustar `ProductCard` para usar imagen real o fallback visual.
- Corregir grillas del formulario para evitar campos superpuestos.
- Agregar pagina placeholder `/admin/contenido` y enlace en sidebar.

## Riesgos y mitigaciones
- Archivos grandes: validar limite de 2 MB antes de escribir.
- Productos con imagen faltante: fallback visual existente.
- Slugs duplicados: mantener validacion en accion y constraint unico en Prisma.
- Regresion visual: validar build y revisar clases responsivas del formulario.
