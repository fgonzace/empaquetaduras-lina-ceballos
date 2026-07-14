# Plan de Implementacion: Administracion de Clientes

## Resumen

Crear una vista administrativa simple para clientes, alimentada por `Customer`, `Order` y `ManufacturingRequest`. El objetivo es que el negocio pueda revisar contacto e historial basico sin construir aun un CRM completo.

## Archivos

- `app/admin/clientes/page.tsx`
- `app/admin/clientes/actions.ts`
- `components/AdminSidebar.tsx`

## Validacion

```bash
docker compose run --rm app sh -c 'npx prisma generate && npm run lint'
docker compose run --rm app sh -c 'npx prisma generate && npm run build'
```
