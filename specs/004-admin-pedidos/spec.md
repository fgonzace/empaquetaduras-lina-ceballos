# Especificacion de Funcionalidad: Administracion de Pedidos de Retiro

**Rama de funcionalidad**: `004-admin-pedidos`

**Creado**: 2026-07-06

**Estado**: Borrador

**Entrada**: Permitir al equipo administrativo revisar pedidos creados desde el carrito, ver productos solicitados y actualizar estados del flujo de retiro en tienda.

## Escenarios De Usuario Y Pruebas

### Historia de Usuario 1 - Revisar pedidos recibidos (Prioridad: P1)

Como administrador, quiero ver pedidos recientes con cliente, total, estado e items para preparar la atencion de retiro.

### Historia de Usuario 2 - Cambiar estado de pedido (Prioridad: P1)

Como administrador, quiero marcar pedidos como confirmados, listos para retiro, retirados o cancelados para operar el flujo del local.

### Historia de Usuario 3 - Liberar stock al cancelar (Prioridad: P1)

Como negocio, quiero que al cancelar un pedido no retirado se devuelva stock y quede trazado el movimiento.

## Requisitos Funcionales

- **RF-001**: El sistema DEBE listar pedidos en `/admin/pedidos`.
- **RF-002**: El sistema DEBE mostrar numero, cliente, contacto, fecha, total, estado e items.
- **RF-003**: El sistema DEBE permitir cambiar estados: `PENDIENTE`, `CONFIRMADO`, `LISTO_PARA_RETIRO`, `RETIRADO`, `CANCELADO`.
- **RF-004**: El sistema DEBE registrar timestamps segun el estado aplicado.
- **RF-005**: El sistema DEBE devolver stock y crear movimiento `CANCELACION_RESERVA` si se cancela un pedido no retirado.
- **RF-006**: El dashboard administrativo DEBE mostrar datos reales basicos de pedidos y stock.
- **RF-007**: El sistema NO DEBE incluir despacho, Webpay, pagos online, login completo ni kits.

## Criterios De Exito

- **CE-001**: `/admin/pedidos` responde HTTP 200.
- **CE-002**: Un pedido creado desde carrito aparece en administracion.
- **CE-003**: Cambiar estado actualiza la base de datos.
- **CE-004**: Cancelar un pedido no retirado devuelve stock con movimiento trazado.
- **CE-005**: Lint y build pasan en Docker.
