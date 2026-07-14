# Especificacion de Funcionalidad: Configuracion del Negocio

**Rama de funcionalidad**: `008-configuracion-negocio`

**Creado**: 2026-07-07

**Estado**: Borrador

## Requisitos Funcionales

- **RF-001**: El admin DEBE editar datos generales del negocio en `/admin/configuracion`.
- **RF-002**: El sistema DEBE guardar nombre del negocio, direccion, ciudad, telefono, WhatsApp, email y horarios.
- **RF-003**: El footer publico DEBE leer datos de contacto desde `BusinessSetting`.
- **RF-004**: La configuracion DEBE persistirse con Prisma/PostgreSQL.
- **RF-005**: No se debe implementar login completo, despacho, Webpay ni kits.

## Criterios De Exito

- `/admin/configuracion` responde HTTP 200.
- Guardar configuracion actualiza `BusinessSetting`.
- El footer usa valores guardados o defaults seguros.
- Lint y build pasan en Docker.
