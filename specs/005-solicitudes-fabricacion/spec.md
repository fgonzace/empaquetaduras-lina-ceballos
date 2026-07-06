# Especificacion de Funcionalidad: Solicitudes de Fabricacion

**Rama de funcionalidad**: `005-solicitudes-fabricacion`

**Creado**: 2026-07-06

**Estado**: Borrador

**Entrada**: Persistir consultas de fabricacion desde `/fabricacion` y permitir al administrador revisarlas y cambiar estado.

## Requisitos Funcionales

- **RF-001**: El formulario publico de fabricacion DEBE crear `ManufacturingRequest`.
- **RF-002**: Cada solicitud DEBE tener numero unico.
- **RF-003**: El cliente DEBE ver confirmacion al enviar una solicitud.
- **RF-004**: El admin DEBE listar solicitudes en `/admin/fabricacion`.
- **RF-005**: El admin DEBE cambiar estados `NUEVA`, `EN_REVISION`, `RESPONDIDA`, `CERRADA`.
- **RF-006**: El admin DEBE guardar notas internas.
- **RF-007**: El dashboard DEBE contar solicitudes reales abiertas.
- **RF-008**: No se deben crear compras automaticas, Webpay, despacho ni kits.

## Criterios De Exito

- `/fabricacion` registra solicitudes reales.
- `/admin/fabricacion` muestra solicitudes reales.
- Cambiar estado actualiza timestamps cuando corresponde.
- Lint y build pasan en Docker.
