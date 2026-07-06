# Plan de Implementacion: Carrito y Pedidos con Retiro en Tienda

**Feature**: `003-carrito-pedidos-retiro`
**Spec**: `specs/003-carrito-pedidos-retiro/spec.md`
**Fecha**: 2026-07-06

## Resumen

Implementar carrito client-side con `localStorage` y accion de servidor para crear pedidos pendientes de retiro en tienda. La accion valida productos activos, stock disponible y registra movimientos de inventario tipo `RESERVA`.

## Alcance Incluido

- Boton reutilizable para agregar al carrito.
- Contador de carrito en header.
- Pagina `/carrito` funcional.
- Server Action para crear pedido.
- Pagina `/pedido-confirmado`.
- Reserva de stock trazada.

## Fuera de Alcance

- Webpay.
- Despacho.
- Login.
- Administracion de pedidos.
- Cancelacion/liberacion de reserva.
- Kits o juegos.

## Archivos Principales

- `lib/cart.ts`
- `components/AddToCartButton.tsx`
- `components/HeaderCartLink.tsx`
- `components/CartClient.tsx`
- `components/ClearCartOnMount.tsx`
- `app/carrito/actions.ts`
- `app/carrito/page.tsx`
- `app/pedido-confirmado/page.tsx`
- `components/ProductCard.tsx`
- `app/producto/[slug]/page.tsx`

## Criterio de Salida

La feature queda lista cuando el cliente puede agregar productos, ver carrito, confirmar pedido y obtener numero de pedido sin pagos online ni despacho.
