# Especificacion de Funcionalidad: Acceso Administrativo Basico

**Rama de funcionalidad**: `009-admin-auth-basica`

**Creado**: 2026-07-07

**Estado**: Borrador

## Requisitos Funcionales

- **RF-001**: El sistema DEBE mostrar login en `/admin/login`.
- **RF-002**: El sistema DEBE proteger rutas `/admin/*` excepto `/admin/login`.
- **RF-003**: El login DEBE usar credenciales desde variables de entorno.
- **RF-004**: La sesion DEBE persistir con cookie HTTP-only.
- **RF-005**: El admin DEBE poder cerrar sesion.
- **RF-006**: No se debe implementar registro publico, recuperacion de clave ni roles avanzados en esta feature.

## Criterios De Exito

- `/admin/login` responde HTTP 200.
- `/admin/dashboard` redirige a login si no hay sesion.
- Login correcto redirige al dashboard.
- Logout elimina la sesion.
- Lint y build pasan en Docker.
