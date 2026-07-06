# Tasks: Gestion Administrativa de Categorias y Productos

**Feature**: `001-gestion-productos`
**Spec**: `specs/001-gestion-productos/spec.md`
**Plan**: `specs/001-gestion-productos/plan.md`

## Convenciones

- `[P]` indica que la tarea puede ejecutarse en paralelo con otras tareas de la misma fase.
- Cada tarea debe mantener fuera del alcance: kits, juegos, despacho, Webpay y login completo.
- Las tareas deben mantener datos persistidos mediante Prisma y PostgreSQL.

## Fase 1: Preparacion Tecnica

- [x] T001 Revisar `prisma/schema.prisma` y confirmar que `Category`, `Product` e `InventoryMovement` tienen los campos necesarios para la feature.
- [x] T002 Ejecutar `docker compose run --rm app npx prisma validate` y corregir errores si aparecen.
- [ ] T003 Ejecutar migracion/generacion con `make prisma-init` si la base local aun no tiene la migracion inicial aplicada.
- [x] T004 Crear `lib/prisma.ts` con un cliente Prisma reutilizable para Server Components y Server Actions.
- [x] T005 [P] Revisar la estructura actual de `app/admin` y componentes administrativos existentes.
- [x] T006 [P] Revisar scripts de `package.json` y comandos del `Makefile` que se usaran para validar lint/build.

## Fase 2: Base Compartida de Administracion

- [x] T007 Crear utilidades simples para normalizar slugs, numeros y valores vacios si no existen helpers equivalentes.
- [x] T008 Crear o ajustar un componente `StatusBadge` para estados activo/inactivo, destacado, fabricado y bajo stock.
- [x] T009 Crear o ajustar componentes de formulario reutilizables solo si reducen duplicacion real entre categorias y productos.
- [x] T010 Actualizar `AdminSidebar` para incluir enlaces a dashboard, categorias y productos.
- [x] T011 Verificar que la navegacion administrativa sea responsive y consistente con el dashboard actual.

## Fase 3: Categorias

- [x] T012 Crear `app/admin/categorias/actions.ts` con acciones para listar, crear, editar y activar/desactivar categorias.
- [x] T013 Validar en acciones de categorias: nombre requerido, slug requerido y slug unico.
- [x] T014 Crear `components/CategoryForm.tsx` para crear y editar categorias.
- [x] T015 Crear `app/admin/categorias/page.tsx` con listado administrativo de categorias.
- [x] T016 Mostrar estado activo/inactivo, orden, cantidad de productos si es practico y acciones principales.
- [x] T017 Agregar estados vacios para cuando no existan categorias.
- [ ] T018 Probar manualmente creacion, edicion y activacion/desactivacion de categorias desde Docker.

## Fase 4: Productos

- [x] T019 Crear `app/admin/productos/actions.ts` con acciones para listar, crear, editar y activar/desactivar productos.
- [x] T020 Validar en acciones de productos: nombre requerido, slug requerido, slug unico, categoria requerida y precio mayor a cero.
- [x] T021 Validar stock y stock minimo mayores o iguales a cero.
- [x] T022 Validar SKU interno unico solo cuando venga informado.
- [x] T023 Crear `components/ProductForm.tsx` con campos comerciales, stock, categoria y compatibilidad vehicular opcional.
- [x] T024 Crear `app/admin/productos/page.tsx` con listado administrativo de productos.
- [x] T025 Mostrar indicadores de activo/inactivo, destacado/no destacado, fabricado/no fabricado y bajo stock.
- [x] T026 Permitir cambiar destacado y fabricado desde formulario o accion clara de edicion.
- [x] T027 Evitar ofrecer categorias inactivas como opcion principal para productos nuevos.
- [x] T028 Agregar estados vacios para cuando no existan productos o no existan categorias activas.
- [ ] T029 Probar manualmente creacion, edicion, activacion/desactivacion, destacado y fabricado desde Docker.

## Fase 5: Integracion y Consistencia

- [x] T030 Revisar que las nuevas paginas usen la paleta existente: azul oscuro, blanco, gris claro y naranjo para acciones.
- [x] T031 Revisar que no exista lenguaje de kits, juegos, despacho, Webpay o pago online en las nuevas pantallas.
- [x] T032 Revisar responsive en vista movil y escritorio para formularios y listados.
- [x] T033 Confirmar que el dashboard administrativo mantiene su layout despues de agregar enlaces.
- [x] T034 Confirmar que el catalogo publico sigue funcionando aunque aun use datos mockeados.

## Fase 6: Verificacion Final

- [ ] T035 Ejecutar `docker compose run --rm app npx prisma validate`.
- [ ] T036 Ejecutar `docker compose run --rm app npx prisma format` si se modifico el schema.
- [x] T037 Ejecutar `docker compose run --rm app npm run lint`.
- [x] T038 Ejecutar `docker compose run --rm app npm run build`.
- [ ] T039 Ejecutar `make build` para validar imagen Docker de la app.
- [ ] T040 Levantar con `make up` y probar `/admin/dashboard`, `/admin/categorias` y `/admin/productos`.
- [ ] T041 Documentar en la respuesta final archivos creados/modificados y comandos usados.

## Orden Sugerido de Programacion

1. T001 a T006: preparar base tecnica.
2. T007 a T011: dejar layout administrativo listo.
3. T012 a T018: cerrar categorias primero.
4. T019 a T029: implementar productos.
5. T030 a T034: pulir consistencia visual y alcance.
6. T035 a T041: validar y documentar.

## No Hacer en Esta Feature

- No implementar login completo.
- No conectar Webpay, Transbank ni pagos online.
- No implementar despacho a domicilio.
- No crear kits ni juegos de empaquetaduras.
- No eliminar fisicamente productos o categorias.
- No conectar todavia el catalogo publico a Prisma salvo que una tarea futura lo pida.
- No implementar carga real de imagenes.
