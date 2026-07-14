# Plan: Feature 012

## Estrategia
Usar el modelo existente `ProductImage` como galeria. La primera imagen se marca como `isPrimary` y el resto queda ordenado por `sortOrder`.

## Cambios tecnicos
- Cambiar el input `image` por `images` con `multiple`.
- Leer `formData.getAll("images")` en las acciones del admin.
- Validar cantidad, MIME y peso.
- Reemplazar la galeria actual cuando se cargan nuevas imagenes.
- Consultar hasta 5 imagenes en admin, catalogo y ficha.
- Renderizar miniaturas desde `product.images` en vez de crear 4 miniaturas fijas.
