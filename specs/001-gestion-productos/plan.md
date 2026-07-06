# Plan de Implementacion: Gestion Administrativa de Categorias y Productos

**Feature**: `001-gestion-productos`
**Spec**: `specs/001-gestion-productos/spec.md`
**Fecha**: 2026-07-06
**Estado**: Listo para preparar implementacion

## Resumen

Implementar la primera version persistida del modulo administrativo para categorias y productos individuales de Empaquetaduras Lina Ceballos. El administrador podra listar, crear, editar, activar/desactivar categorias y productos, marcar productos como destacados, indicar si son fabricados, registrar stock, stock minimo, precio y compatibilidad vehicular opcional.

La funcionalidad debe usar Prisma y PostgreSQL como fuente de verdad, manteniendo la interfaz responsive y consistente con el dashboard administrativo existente.

## Contexto Tecnico

- Aplicacion: Next.js App Router con TypeScript.
- Estilos: Tailwind CSS.
- Base de datos: PostgreSQL mediante Prisma.
- Ejecucion local: Docker Compose desde WSL Ubuntu.
- Alcance visual: reutilizar componentes administrativos existentes (`AdminSidebar`, `AdminTopbar`, `KpiCard`) y crear componentes nuevos solo cuando simplifiquen formularios o tablas.
- Datos: abandonar mocks solo dentro del modulo administrativo de esta feature; el catalogo publico puede seguir mockeado hasta una spec posterior.

## Reglas de Constitucion

- Cumple MVP con retiro en tienda: no se incorpora despacho.
- Cumple productos individuales: no se modelan kits ni juegos.
- Cumple Prisma/PostgreSQL: categorias y productos se leen y escriben mediante Prisma.
- Cumple operacion simple: los estados activo/inactivo, destacado y fabricado deben ser visibles.
- Cumple consistencia visual: mantener paleta azul oscuro, blanco, gris claro, naranjo y verde solo para WhatsApp.

## Alcance Incluido

- Listado administrativo de categorias.
- Creacion y edicion de categorias.
- Activacion y desactivacion logica de categorias.
- Listado administrativo de productos.
- Creacion y edicion de productos individuales.
- Activacion y desactivacion logica de productos.
- Marcado destacado/no destacado.
- Marcado fabricado/no fabricado.
- Indicadores visuales de bajo stock.
- Validaciones basicas de campos requeridos, slugs, precio y stock.

## Fuera de Alcance

- Login administrativo completo.
- Carga real de imagenes.
- Webpay, Transbank o pagos online.
- Despacho a domicilio.
- Kits o juegos de empaquetaduras.
- Conexion del catalogo publico a Prisma.
- Automatizacion completa de movimientos de inventario.
- Eliminacion fisica de categorias o productos.

## Modelo de Datos

Se reutilizan los modelos ya definidos en `prisma/schema.prisma`:

- `Category`: nombre, slug, descripcion, estado activo, orden y relacion con productos.
- `Product`: datos comerciales, stock, precio, categoria, estado, destacado, fabricado y compatibilidad vehicular opcional.
- `InventoryMovement`: queda preparado para trazabilidad posterior; esta iteracion no requiere automatizar movimientos por cada cambio manual de stock.

## Estructura Propuesta

Archivos principales a crear o ajustar:

- `lib/prisma.ts`: cliente Prisma reutilizable.
- `lib/admin-products.ts`: utilidades de validacion, normalizacion y slugs.
- `app/admin/categorias/page.tsx`: pagina de administracion de categorias.
- `app/admin/categorias/actions.ts`: acciones de servidor para categorias.
- `app/admin/productos/page.tsx`: pagina de administracion de productos.
- `app/admin/productos/actions.ts`: acciones de servidor para productos.
- `components/CategoryForm.tsx`: formulario de categoria.
- `components/ProductForm.tsx`: formulario de producto.
- `components/StatusBadge.tsx`: badges para activo, destacado, fabricado y bajo stock.

La estructura exacta puede adaptarse al arbol real del proyecto al momento de programar.

## Flujo de Implementacion

### Fase 1: Preparacion

1. Confirmar que Prisma valida correctamente.
2. Ejecutar migracion inicial si aun no existe en la base local.
3. Crear cliente Prisma reutilizable.
4. Revisar rutas y componentes administrativos actuales.

### Fase 2: Categorias

1. Crear acciones de servidor para listar, crear, editar y cambiar estado.
2. Crear pagina administrativa de categorias.
3. Agregar formulario responsive.
4. Validar slug unico, nombre requerido y slug requerido.

### Fase 3: Productos

1. Crear acciones de servidor para listar, crear, editar y cambiar estado.
2. Crear pagina administrativa de productos.
3. Agregar formulario con categoria, precio, stock y campos opcionales.
4. Validar precio mayor a cero, stock no negativo, slug unico y SKU unico cuando exista.
5. Mostrar indicadores de activo, destacado, fabricado y bajo stock.

### Fase 4: Integracion Visual

1. Actualizar navegacion lateral administrativa.
2. Mantener estados vacios y mensajes de error legibles.
3. Revisar responsive en movil y escritorio.

### Fase 5: Verificacion

1. Ejecutar validaciones Prisma.
2. Ejecutar lint/build cuando el estado del proyecto lo permita.
3. Probar el flujo desde Docker.

## Validaciones Requeridas

- Categoria: `name` requerido, `slug` requerido y unico.
- Producto: `name` requerido, `slug` requerido y unico.
- Producto: `price` mayor a cero.
- Producto: `stock` y `minStock` mayores o iguales a cero.
- Producto: `categoryId` requerido.
- Producto: `internalSku` unico cuando se informe.
- Campos de compatibilidad vehicular opcionales.
- No permitir textos o flujos que hablen de kits, juegos, despacho o Webpay.

## Riesgos

- El modulo administrativo puede quedar temporalmente sin autenticacion real hasta una feature posterior.
- La edicion directa de stock no dejara trazabilidad completa hasta implementar movimientos de inventario.
- Los valores `Decimal` de Prisma deben transformarse cuidadosamente para formularios y vistas.
- Si no hay seed inicial, habra que crear categorias manualmente antes de crear productos.

## Comandos Utiles

```bash
make db-up
make prisma-migrate-init
make prisma-generate
make prisma-init
docker compose run --rm app npx prisma validate
docker compose run --rm app npm run lint
docker compose run --rm app npm run build
```

## Criterio de Salida

La feature se considera lista cuando un administrador puede crear y editar categorias y productos individuales desde `/admin`, persistiendo datos en PostgreSQL con Prisma, sin introducir kits, despacho ni pagos online.
