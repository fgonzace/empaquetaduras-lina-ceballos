# Plan de Implementacion: Solicitudes de Fabricacion

## Resumen

Conectar el formulario publico de fabricacion a Prisma y crear administracion de consultas. Las solicitudes son consultas, no pedidos ni compras.

## Archivos Principales

- `app/fabricacion/actions.ts`
- `app/fabricacion/page.tsx`
- `app/fabricacion/confirmacion/page.tsx`
- `app/admin/fabricacion/actions.ts`
- `app/admin/fabricacion/page.tsx`
- `components/AdminSidebar.tsx`

## Validacion

```bash
docker compose run --rm app sh -c 'npx prisma generate && npm run lint'
docker compose run --rm app sh -c 'npx prisma generate && npm run build'
```
