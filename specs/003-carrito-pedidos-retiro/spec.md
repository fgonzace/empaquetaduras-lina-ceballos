# Especificacion de Funcionalidad: Carrito y Pedidos con Retiro en Tienda

**Rama de funcionalidad**: `003-carrito-pedidos-retiro`

**Creado**: 2026-07-06

**Estado**: Borrador

**Entrada**: Implementar carrito funcional para productos individuales y creacion de pedidos pendientes con retiro en tienda. No incluir Webpay, despacho, login ni kits.

## Escenarios De Usuario Y Pruebas

### Historia de Usuario 1 - Agregar productos al carrito (Prioridad: P1)

Como cliente, quiero agregar productos individuales al carrito para preparar un pedido de retiro en tienda.

**Prueba independiente**: Desde catalogo o detalle se agrega un producto y aparece en `/carrito`.

### Historia de Usuario 2 - Confirmar pedido con retiro en tienda (Prioridad: P1)

Como cliente, quiero ingresar mis datos de retiro y confirmar el pedido para que el negocio lo revise.

**Prueba independiente**: Con productos en el carrito, el cliente completa nombre y telefono, confirma y se crea un pedido `PENDIENTE` en PostgreSQL.

### Historia de Usuario 3 - Reservar stock trazablemente (Prioridad: P1)

Como negocio, quiero que al crear un pedido se descuente/reserve stock y quede trazado el movimiento.

**Prueba independiente**: Al crear un pedido, baja el stock del producto y se registra un `InventoryMovement` tipo `RESERVA`.

## Requisitos Funcionales

- **RF-001**: El sistema DEBE permitir agregar productos individuales activos al carrito.
- **RF-002**: El carrito DEBE persistir en el navegador del cliente.
- **RF-003**: El sistema DEBE permitir modificar cantidades y eliminar productos del carrito.
- **RF-004**: El sistema DEBE crear un `Customer` si no existe uno compatible por telefono o email.
- **RF-005**: El sistema DEBE crear un `Order` con estado `PENDIENTE` y metodo `RETIRO_EN_TIENDA`.
- **RF-006**: El sistema DEBE crear `OrderItem` con snapshot de nombre, SKU, precio y subtotal.
- **RF-007**: El sistema DEBE validar stock contra la base antes de crear el pedido.
- **RF-008**: El sistema DEBE descontar stock y crear `InventoryMovement` tipo `RESERVA`.
- **RF-009**: El sistema DEBE mostrar confirmacion con numero de pedido.
- **RF-010**: El sistema NO DEBE incluir Webpay, despacho, login, kits ni juegos.

## Criterios De Exito

- **CE-001**: Un cliente puede agregar productos desde catalogo o detalle.
- **CE-002**: `/carrito` muestra productos, cantidades y total.
- **CE-003**: Confirmar pedido crea registros en `Order`, `OrderItem`, `Customer` e `InventoryMovement`.
- **CE-004**: El stock baja solo cuando el pedido se crea correctamente.
- **CE-005**: Lint y build pasan en Docker.
