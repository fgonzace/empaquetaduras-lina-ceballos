# Plan de Implementacion: Inventario Trazable

## Resumen

Crear administracion de inventario para revisar stock y registrar ajustes manuales con movimiento trazado. Los movimientos automaticos de pedidos ya existen; esta feature agrega visibilidad y ajustes operativos.

## Archivos

- `app/admin/inventario/page.tsx`
- `app/admin/inventario/actions.ts`
- `components/AdminSidebar.tsx`

## Validacion

```bash
docker compose run --rm app sh -c 'npx prisma generate && npm run lint'
docker compose run --rm app sh -c 'npx prisma generate && npm run build'
```
