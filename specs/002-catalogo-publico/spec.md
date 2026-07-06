# Especificacion de Funcionalidad: Catalogo Publico Con Productos Desde Base De Datos

**Rama de funcionalidad**: `002-catalogo-publico`

**Creado**: 2026-07-06

**Estado**: Borrador

**Entrada**: Conectar la pagina de inicio, catalogo publico y detalle de producto a Prisma/PostgreSQL, usando productos individuales activos y categorias activas. Crear datos iniciales para probar el flujo sin depender de mocks.

## Escenarios De Usuario Y Pruebas

### Historia de Usuario 1 - Ver catalogo real (Prioridad: P1)

Como cliente, quiero ver productos activos desde la base de datos para consultar precios, disponibilidad y compatibilidad antes de retirar en tienda.

**Prueba independiente**: Al ejecutar el seed y abrir `/catalogo`, se listan productos activos guardados en PostgreSQL.

**Escenarios de aceptacion**:

1. **Dado** que existen productos activos, **cuando** el cliente entra a `/catalogo`, **entonces** ve productos desde la base de datos.
2. **Dado** que existen categorias activas, **cuando** el cliente revisa el filtro lateral, **entonces** ve categorias con conteo de productos activos.
3. **Dado** que un producto esta inactivo, **cuando** el cliente revisa el catalogo, **entonces** no aparece en la vista publica.

### Historia de Usuario 2 - Ver detalle de producto real (Prioridad: P1)

Como cliente, quiero abrir un producto por slug para ver descripcion, precio, stock y compatibilidad vehicular real.

**Prueba independiente**: Al abrir `/producto/empaquetadura-culata-hyundai-tucson-20`, el sistema carga el producto desde Prisma.

**Escenarios de aceptacion**:

1. **Dado** que existe un producto activo con slug valido, **cuando** el cliente abre su detalle, **entonces** ve la informacion real.
2. **Dado** que el slug no existe o el producto esta inactivo, **cuando** el cliente abre la URL, **entonces** el sistema muestra pagina no encontrada.
3. **Dado** que hay productos de la misma categoria, **cuando** el cliente ve el detalle, **entonces** ve productos relacionados activos.

### Historia de Usuario 3 - Ver home con destacados reales (Prioridad: P2)

Como cliente, quiero ver categorias y productos destacados reales en la pagina de inicio para llegar rapido a productos importantes.

**Prueba independiente**: Al abrir `/`, las categorias y productos destacados vienen desde PostgreSQL.

**Escenarios de aceptacion**:

1. **Dado** que existen categorias activas, **cuando** el cliente abre la home, **entonces** ve categorias destacadas con conteo real.
2. **Dado** que existen productos destacados activos, **cuando** el cliente abre la home, **entonces** ve esos productos en la seccion destacada.

## Requisitos Funcionales

- **RF-001**: El sistema DEBE cargar `/catalogo` desde Prisma y PostgreSQL.
- **RF-002**: El sistema DEBE mostrar solo productos activos en vistas publicas.
- **RF-003**: El sistema DEBE mostrar solo categorias activas en vistas publicas.
- **RF-004**: El sistema DEBE permitir filtrar catalogo por categoria mediante query string.
- **RF-005**: El sistema DEBE permitir busqueda simple por nombre, descripcion, SKU o datos vehiculares mediante query string.
- **RF-006**: El sistema DEBE cargar `/producto/[slug]` desde Prisma.
- **RF-007**: El sistema DEBE devolver `notFound()` si el producto no existe o esta inactivo.
- **RF-008**: El sistema DEBE mostrar productos relacionados activos.
- **RF-009**: El sistema DEBE cargar categorias y destacados de la home desde Prisma.
- **RF-010**: El sistema DEBE incluir seed inicial idempotente.
- **RF-011**: El sistema NO DEBE incluir kits, juegos, despacho ni Webpay.

## Entidades Clave

- **Category**: Categoria activa publica con conteo de productos activos.
- **Product**: Producto individual activo con precio, stock, destacado y compatibilidad opcional.

## Criterios De Exito

- **CE-001**: `/catalogo` responde HTTP 200 y muestra productos desde la base.
- **CE-002**: `/producto/[slug]` responde HTTP 200 para productos activos existentes.
- **CE-003**: Home muestra categorias y destacados desde PostgreSQL.
- **CE-004**: El seed puede ejecutarse multiples veces sin duplicar datos.
- **CE-005**: Lint y build pasan dentro de Docker.

## Supuestos

- La carga real de imagenes se implementara despues.
- Las visuales de productos pueden seguir usando el componente ilustrado `ProductVisual`.
- El carrito todavia puede ser visual hasta una feature posterior.
