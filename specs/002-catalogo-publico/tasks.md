# Tasks: Catalogo Publico Con Productos Desde Base De Datos

**Feature**: `002-catalogo-publico`
**Spec**: `specs/002-catalogo-publico/spec.md`
**Plan**: `specs/002-catalogo-publico/plan.md`

## Fase 1: Spec y Seed

- [x] T001 Crear spec `002-catalogo-publico`.
- [x] T002 Crear plan y tareas de implementacion.
- [x] T003 Crear seed idempotente de categorias y productos.
- [x] T004 Agregar comando `make seed`.

## Fase 2: Capa de Datos Publica

- [x] T005 Crear helpers de catalogo publico en `lib/catalog-data.ts`.
- [x] T006 Adaptar `ProductCard` para recibir productos desde Prisma.
- [x] T007 Mantener visuales ilustradas sin depender de mocks.

## Fase 3: Paginas Publicas

- [x] T008 Conectar `/` a categorias activas y productos destacados.
- [x] T009 Conectar `/catalogo` a productos activos.
- [x] T010 Agregar filtro por categoria en `/catalogo`.
- [x] T011 Agregar busqueda simple en `/catalogo`.
- [x] T012 Conectar `/producto/[slug]` a Prisma.
- [x] T013 Usar `notFound()` para producto inexistente o inactivo.
- [x] T014 Mostrar relacionados activos por categoria.

## Fase 4: Verificacion

- [x] T015 Ejecutar seed desde Docker.
- [x] T016 Validar `/`, `/catalogo` y un detalle de producto por HTTP.
- [x] T017 Ejecutar lint en Docker.
- [x] T018 Ejecutar build en Docker.

## No Hacer

- No implementar Webpay.
- No implementar despacho.
- No implementar kits o juegos de empaquetaduras.
- No implementar login.
- No implementar carrito persistido.
