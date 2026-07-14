# Plan de Implementacion: Acceso Administrativo Basico

## Resumen

Agregar una barrera inicial para el panel administrativo con login simple, cookie HTTP-only y middleware. Es una proteccion MVP, no un sistema completo de usuarios.

## Archivos

- `middleware.ts`
- `lib/admin-auth.ts`
- `app/admin/login/page.tsx`
- `app/admin/login/actions.ts`
- `components/AdminLoginForm.tsx`
- `components/AdminLogoutButton.tsx`
- `components/AdminSidebar.tsx`

## Variables de Entorno

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `NEXTAUTH_SECRET`

Si `ADMIN_EMAIL` y `ADMIN_PASSWORD` no existen, se usan defaults de desarrollo.

## Validacion

```bash
docker compose run --rm app sh -c 'npx prisma generate && npm run lint'
docker compose run --rm app sh -c 'npx prisma generate && npm run build'
```
