# Plan de Implementacion: Configuracion del Negocio

## Resumen

Crear un panel simple de configuracion para los datos de contacto y retiro en tienda. Persistir valores en `BusinessSetting` y consumirlos en el footer publico.

## Archivos

- `lib/business-settings.ts`
- `app/admin/configuracion/page.tsx`
- `app/admin/configuracion/actions.ts`
- `components/Footer.tsx`
- `components/AdminSidebar.tsx`

## Validacion

```bash
docker compose run --rm app sh -c 'npx prisma generate && npm run lint'
docker compose run --rm app sh -c 'npx prisma generate && npm run build'
```
