# Flujo Spec Kit - Empaquetaduras Lina Ceballos

Este documento deja una secuencia práctica para avanzar el proyecto con Spec Kit.

## 1. Revisar Base Del Proyecto

Antes de crear una nueva funcionalidad, revisar estado local:

```bash
cd /home/fgonzace/Proyectos/empaquetaduras-lina-ceballos
git status
```

Si hay cambios listos, guardar un commit:

```bash
git add .
git commit -m "Add Prisma schema and Spec Kit setup"
```

## 2. Constitución

La constitución ya está creada en:

```txt
.specify/memory/constitution.md
```

Si el entorno reconoce los skills, se puede actualizar con:

```txt
$speckit-constitution Actualizar principios del proyecto Empaquetaduras Lina Ceballos: MVP simple, solo retiro en tienda, venta de productos individuales, no kits, sin despacho, sin Webpay inicial, diseño responsive, trazabilidad de stock, Prisma como fuente de verdad y Docker como entorno oficial.
```

## 3. Primera Funcionalidad Recomendada

La siguiente funcionalidad sugerida es:

```txt
Gestión administrativa de categorías y productos
```

Motivo:

- Permite reemplazar datos mockeados por datos reales.
- Alimenta catálogo público y detalle de producto.
- Deja preparada la trazabilidad de stock.
- Es base para carrito, pedidos y dashboard real.

## 4. Crear Especificación

Ejecutar en Codex:

```txt
$speckit-specify Implementar gestión administrativa de categorías y productos para Empaquetaduras Lina Ceballos. El administrador debe poder crear, editar, activar o desactivar categorías y productos individuales, registrar nombre, slug, descripción, precio, stock, stock mínimo, SKU interno opcional, categoría, compatibilidad vehicular opcional, marca opcional, marca de vehículo opcional, modelo de vehículo opcional, motor opcional, año desde y año hasta opcionales. También debe poder marcar productos como destacados y marcar si un producto es fabricado. No se deben manejar kits, juegos de empaquetaduras, despacho ni Webpay.
```

Resultado esperado:

```txt
specs/001-gestion-productos/spec.md
```

El nombre exacto puede variar según el short name que genere Spec Kit.

## 5. Crear Plan Técnico

Después de revisar el `spec.md`, ejecutar:

```txt
$speckit-plan Usar Next.js App Router, TypeScript, Prisma, PostgreSQL, Tailwind CSS y Docker. Implementar primero CRUD administrativo simple para categorías y productos, server actions o rutas internas según convenga al App Router, validaciones básicas, uso de Prisma Client y vistas responsive consistentes con el dashboard admin existente. Mantener el MVP sin login completo si todavía no está implementado, pero dejar estructura preparada para proteger admin después.
```

Resultado esperado:

```txt
specs/001-gestion-productos/plan.md
```

## 6. Crear Tareas

Después de revisar el plan:

```txt
$speckit-tasks
```

Resultado esperado:

```txt
specs/001-gestion-productos/tasks.md
```

## 7. Implementar

Cuando las tareas estén claras:

```txt
$speckit-implement
```

O pedir implementación normal a Codex apuntando a `tasks.md`:

```txt
Implementa las tareas de specs/001-gestion-productos/tasks.md en orden, validando con lint/build y sin agregar funcionalidades fuera del MVP.
```

## 8. Orden Sugerido De Features

1. Gestión administrativa de categorías y productos.
2. Seed inicial de categorías y productos.
3. Catálogo público conectado a Prisma.
4. Detalle de producto conectado a Prisma.
5. Carrito simple.
6. Checkout con retiro en tienda.
7. Persistencia de pedidos.
8. Consultas de fabricación.
9. Dashboard admin con datos reales.
10. Login admin.

## 9. Comandos Docker Y Prisma

Migración inicial:

```bash
make prisma-init
```

O paso a paso:

```bash
make prisma-build
make db-up
make prisma-migrate-init
make prisma-generate
```

Levantar proyecto:

```bash
make build
```
