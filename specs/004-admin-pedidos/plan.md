# Plan de Implementacion: Administracion de Pedidos de Retiro

**Feature**: `004-admin-pedidos`
**Spec**: `specs/004-admin-pedidos/spec.md`
**Fecha**: 2026-07-06

## Resumen

Crear una vista administrativa para pedidos de retiro en tienda, con listado de pedidos reales desde Prisma, items asociados, datos de cliente y cambio de estado. Actualizar dashboard para dejar de usar pedidos mockeados.

## Archivos Principales

- `app/admin/pedidos/page.tsx`
- `app/admin/pedidos/actions.ts`
- `components/AdminSidebar.tsx`
- `app/admin/dashboard/page.tsx`

## Reglas

- No Webpay.
- No despacho.
- No kits.
- No login completo todavia.
- Cancelar pedidos no retirados debe devolver stock y registrar movimiento.

## Validacion

```bash
docker compose run --rm app sh -c 'npx prisma generate && npm run lint'
docker compose run --rm app sh -c 'npx prisma generate && npm run build'
```
