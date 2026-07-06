# Plan de Implementacion: Catalogo Publico Con Productos Desde Base De Datos

**Feature**: `002-catalogo-publico`
**Spec**: `specs/002-catalogo-publico/spec.md`
**Fecha**: 2026-07-06
**Estado**: Listo para implementacion

## Resumen

Conectar la home, catalogo publico y detalle de producto a Prisma/PostgreSQL, reemplazando mocks en las vistas publicas principales. Agregar seed inicial idempotente para tener categorias y productos de prueba coherentes con el negocio.

## Alcance Incluido

- Seed inicial de categorias y productos individuales.
- Query helpers para productos publicos.
- Home con categorias activas y productos destacados desde base de datos.
- Catalogo con productos activos, categorias activas, filtro por categoria y busqueda.
- Detalle de producto por slug desde Prisma.
- Productos relacionados activos por categoria.

## Fuera de Alcance

- Carrito funcional persistido.
- Pedidos.
- Login.
- Carga real de imagenes.
- Kits o juegos.
- Despacho.
- Webpay o pagos online.

## Archivos Principales

- `prisma/seed.js`
- `package.json`
- `Makefile`
- `lib/catalog-data.ts`
- `components/ProductCard.tsx`
- `app/page.tsx`
- `app/catalogo/page.tsx`
- `app/producto/[slug]/page.tsx`

## Validaciones

- Las vistas publicas solo muestran `isActive = true`.
- Home solo muestra destacados activos.
- Detalle usa `notFound()` para slugs inexistentes o inactivos.
- El seed usa `upsert` para evitar duplicados.

## Comandos

```bash
make prisma-generate
make seed
make lint
make next-build
```

## Criterio de Salida

La feature queda lista cuando home, catalogo y detalle cargan datos desde PostgreSQL y el proyecto valida correctamente en Docker.
