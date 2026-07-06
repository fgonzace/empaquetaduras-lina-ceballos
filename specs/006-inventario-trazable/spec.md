# Especificacion de Funcionalidad: Inventario Trazable

**Rama de funcionalidad**: `006-inventario-trazable`

**Creado**: 2026-07-06

**Estado**: Borrador

## Requisitos Funcionales

- **RF-001**: El admin DEBE ver productos con stock actual y stock minimo en `/admin/inventario`.
- **RF-002**: El admin DEBE ajustar stock manualmente con razon obligatoria.
- **RF-003**: Todo ajuste manual DEBE crear `InventoryMovement` tipo `AJUSTE`, `ENTRADA` o `SALIDA`.
- **RF-004**: El admin DEBE ver los ultimos movimientos de inventario.
- **RF-005**: El sistema DEBE impedir stock negativo.
- **RF-006**: No se deben introducir kits, despacho ni pagos online.

## Criterios De Exito

- `/admin/inventario` responde HTTP 200.
- Un ajuste cambia stock y crea movimiento trazable.
- Lint y build pasan en Docker.
