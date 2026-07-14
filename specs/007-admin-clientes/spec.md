# Especificacion de Funcionalidad: Administracion de Clientes

**Rama de funcionalidad**: `007-admin-clientes`

**Creado**: 2026-07-07

**Estado**: Borrador

## Requisitos Funcionales

- **RF-001**: El admin DEBE listar clientes registrados en `/admin/clientes`.
- **RF-002**: El admin DEBE buscar clientes por nombre, telefono o email.
- **RF-003**: El admin DEBE ver cantidad de pedidos y solicitudes de fabricacion por cliente.
- **RF-004**: El admin DEBE ver contacto, fecha de registro, ultimo pedido y ultima solicitud.
- **RF-005**: El admin DEBE editar notas internas del cliente.
- **RF-006**: No se debe implementar login completo, despacho, Webpay ni kits.

## Criterios De Exito

- `/admin/clientes` responde HTTP 200.
- La lista muestra clientes generados por pedidos y solicitudes de fabricacion.
- Guardar notas actualiza `Customer.notes`.
- Lint y build pasan en Docker.
