# Especificacion de Funcionalidad: Ajustes de Diseno Visual

**Rama de funcionalidad**: `010-ajustes-diseno-visual`

**Creado**: 2026-07-07

**Estado**: Revertida por feedback

## Requisitos Funcionales

- **RF-001**: El sitio publico DEBE mejorar su jerarquia visual manteniendo la paleta azul marino, blanco, gris claro, naranjo y verde para WhatsApp.
- **RF-002**: Home, catalogo, detalle de producto, fabricacion y carrito DEBEN sentirse consistentes con los mockups y con una estetica automotriz tecnica.
- **RF-003**: Las tarjetas de productos y categorias DEBEN mostrar informacion clara, accion principal visible y estados de stock comprensibles.
- **RF-004**: El catalogo DEBE presentar filtros, busqueda y resultados con una estructura mas limpia en desktop y responsive en mobile.
- **RF-005**: El panel admin DEBE mantener sidebar oscuro, topbar, KPIs y tablas/listados con mejor densidad y legibilidad.
- **RF-006**: No se debe agregar despacho, Webpay, venta de kits, cambios de base de datos ni nuevas reglas de negocio.

## Criterios De Exito

- Las paginas publicas principales mantienen datos reales de Prisma y carrito existente.
- La estructura visual se parece mas a los mockups en jerarquia, espaciado, colores y experiencia.
- El layout responde correctamente en mobile y desktop.
- `make build-prod` termina correctamente.
