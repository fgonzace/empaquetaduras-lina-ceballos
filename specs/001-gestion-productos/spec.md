# Especificación de Funcionalidad: Gestión Administrativa de Categorías y Productos

**Rama de funcionalidad**: `001-gestion-productos`

**Creado**: 2026-07-06

**Estado**: Borrador

**Entrada**: Descripción de usuario: "Implementar gestión administrativa de categorías y productos para Empaquetaduras Lina Ceballos. El administrador debe poder crear, editar, activar o desactivar categorías y productos individuales, registrar nombre, slug, descripción, precio, stock, stock mínimo, SKU interno opcional, categoría, compatibilidad vehicular opcional, marca opcional, marca de vehículo opcional, modelo de vehículo opcional, motor opcional, año desde y año hasta opcionales. También debe poder marcar productos como destacados y marcar si un producto es fabricado. No se deben manejar kits, juegos de empaquetaduras, despacho ni Webpay."

## Escenarios De Usuario Y Pruebas *(obligatorio)*

### Historia de Usuario 1 - Administrar categorías de productos (Prioridad: P1)

Como administrador del negocio, quiero crear y mantener categorías de productos para ordenar el catálogo público y facilitar la carga de productos individuales.

**Por qué esta prioridad**: Sin categorías no se puede organizar correctamente el catálogo ni asociar productos de forma clara para clientes y administración.

**Prueba independiente**: Se puede probar creando una categoría nueva, editando su nombre/descripción, desactivándola y verificando que queda disponible para asociar productos cuando está activa.

**Escenarios de aceptación**:

1. **Dado** que el administrador está en el módulo de categorías, **cuando** crea una categoría con nombre y slug válidos, **entonces** la categoría queda registrada como activa.
2. **Dado** que existe una categoría activa, **cuando** el administrador cambia su descripción o estado, **entonces** el sistema guarda los cambios y los refleja en la lista administrativa.
3. **Dado** que una categoría tiene productos asociados, **cuando** el administrador la desactiva, **entonces** la categoría no se elimina físicamente y los productos mantienen su relación histórica.

---

### Historia de Usuario 2 - Crear y editar productos individuales (Prioridad: P1)

Como administrador, quiero crear y editar productos individuales con precio, stock, categoría y datos opcionales de compatibilidad para alimentar el catálogo y preparar futuras ventas con retiro en tienda.

**Por qué esta prioridad**: Los productos son el núcleo del catálogo, del carrito, del checkout, del inventario y del panel administrativo.

**Prueba independiente**: Se puede probar creando un producto individual completo, editando sus datos principales y verificando que queda persistido sin depender de carrito, pedidos ni login completo.

**Escenarios de aceptación**:

1. **Dado** que existe al menos una categoría activa, **cuando** el administrador crea un producto con nombre, slug, precio, stock y categoría, **entonces** el producto queda registrado como activo.
2. **Dado** que un producto ya existe, **cuando** el administrador edita precio, descripción, stock mínimo o compatibilidad vehicular, **entonces** el sistema guarda los cambios sin crear un producto duplicado.
3. **Dado** que el administrador intenta guardar un producto sin nombre, slug, precio o categoría, **cuando** envía el formulario, **entonces** el sistema informa los campos requeridos.

---

### Historia de Usuario 3 - Controlar visibilidad y destacados (Prioridad: P2)

Como administrador, quiero activar o desactivar productos y marcar algunos como destacados para controlar qué se mostrará en el catálogo público y en la página de inicio.

**Por qué esta prioridad**: Permite operar con productos cargados pero temporalmente no disponibles, y ayuda a destacar productos importantes del negocio.

**Prueba independiente**: Se puede probar cambiando el estado activo/inactivo y destacado/no destacado de un producto, verificando que esos estados quedan guardados.

**Escenarios de aceptación**:

1. **Dado** que existe un producto activo, **cuando** el administrador lo desactiva, **entonces** el producto queda oculto para futuras consultas públicas pero permanece en la administración.
2. **Dado** que existe un producto activo, **cuando** el administrador lo marca como destacado, **entonces** el producto queda disponible para ser mostrado en secciones destacadas.

---

### Historia de Usuario 4 - Identificar productos fabricados (Prioridad: P2)

Como administrador, quiero marcar si un producto es fabricado o no por el negocio para diferenciar productos de venta normal de productos con posible fabricación interna.

**Por qué esta prioridad**: El negocio combina venta y fabricación de algunas empaquetaduras, y esa diferencia debe quedar registrada desde la base del catálogo.

**Prueba independiente**: Se puede probar marcando un producto como fabricado y verificando que el valor queda guardado y visible en la administración.

**Escenarios de aceptación**:

1. **Dado** que el administrador crea o edita una empaquetadura, **cuando** marca el campo "fabricado", **entonces** el producto queda identificado como fabricado por el negocio.
2. **Dado** que un producto no es fabricado por el negocio, **cuando** se guarda sin esa marca, **entonces** se mantiene como producto de venta normal.

### Casos Borde

- Slug duplicado en categorías o productos: el sistema debe impedir duplicados y pedir un slug único.
- SKU interno duplicado cuando se informe: el sistema debe impedir duplicados si el SKU no está vacío.
- Precio igual o menor a cero: el sistema debe impedir guardar el producto.
- Stock o stock mínimo negativo: el sistema debe impedir guardar el producto.
- Producto sin categoría: el sistema debe impedir guardar el producto.
- Categoría desactivada: no debe ofrecerse como opción principal para nuevos productos, salvo decisión explícita posterior.
- Compatibilidad vehicular incompleta: debe permitirse guardar porque esos campos son opcionales.
- Producto asociado a pedidos futuros: no debe eliminarse físicamente; debe poder desactivarse.

## Requisitos *(obligatorio)*

### Requisitos Funcionales

- **RF-001**: El sistema DEBE permitir listar categorías en el panel administrativo.
- **RF-002**: El sistema DEBE permitir crear categorías con nombre, slug, descripción opcional, estado activo/inactivo y orden.
- **RF-003**: El sistema DEBE permitir editar categorías existentes.
- **RF-004**: El sistema DEBE permitir activar o desactivar categorías sin eliminarlas físicamente.
- **RF-005**: El sistema DEBE impedir slugs duplicados entre categorías.
- **RF-006**: El sistema DEBE permitir listar productos en el panel administrativo.
- **RF-007**: El sistema DEBE permitir crear productos individuales asociados a una categoría.
- **RF-008**: El sistema DEBE permitir editar productos existentes.
- **RF-009**: El sistema DEBE permitir activar o desactivar productos sin eliminarlos físicamente.
- **RF-010**: El sistema DEBE permitir marcar productos como destacados o no destacados.
- **RF-011**: El sistema DEBE permitir marcar productos como fabricados o no fabricados.
- **RF-012**: El sistema DEBE registrar para cada producto nombre, slug, descripción opcional, precio, stock, stock mínimo y categoría.
- **RF-013**: El sistema DEBE permitir SKU interno opcional y validar que no se repita cuando esté informado.
- **RF-014**: El sistema DEBE permitir marca comercial opcional del producto.
- **RF-015**: El sistema DEBE permitir datos opcionales de compatibilidad vehicular: marca del vehículo, modelo, motor, año desde y año hasta.
- **RF-016**: El sistema DEBE impedir guardar productos con precio menor o igual a cero.
- **RF-017**: El sistema DEBE impedir guardar stock o stock mínimo con valores negativos.
- **RF-018**: El sistema DEBE impedir slugs duplicados entre productos.
- **RF-019**: El sistema NO DEBE incluir manejo de kits o juegos de empaquetaduras.
- **RF-020**: El sistema NO DEBE incluir despacho, Webpay, Transbank ni pagos online dentro de esta funcionalidad.
- **RF-021**: El sistema DEBE mantener la interfaz responsive y consistente con el dashboard administrativo existente.
- **RF-022**: El sistema DEBE dejar los datos persistidos mediante Prisma y PostgreSQL.

### Entidades Clave *(si la funcionalidad involucra datos)*

- **Category**: Representa una categoría administrativa y pública de productos. Atributos principales: nombre, slug, descripción, estado activo/inactivo, orden y relación con productos.
- **Product**: Representa un producto automotriz individual. Atributos principales: nombre, slug, descripción, precio, stock, stock mínimo, SKU interno opcional, estado activo/inactivo, destacado, fabricado, marca, compatibilidad vehicular y categoría.
- **InventoryMovement**: Representa la trazabilidad de cambios de stock. En esta funcionalidad puede prepararse para uso posterior; los ajustes directos de stock deben considerar su futura integración.

## Criterios De Éxito *(obligatorio)*

### Resultados Medibles

- **CE-001**: Un administrador puede crear una categoría válida en menos de 1 minuto.
- **CE-002**: Un administrador puede crear un producto individual básico en menos de 2 minutos.
- **CE-003**: El sistema impide guardar categorías o productos con slug duplicado en el 100% de los casos.
- **CE-004**: El sistema impide guardar productos con precio inválido o stock negativo en el 100% de los casos.
- **CE-005**: El administrador puede cambiar el estado activo/inactivo de un producto sin eliminarlo físicamente.
- **CE-006**: La lista administrativa permite identificar visualmente productos activos, inactivos, destacados, fabricados y con bajo stock.
- **CE-007**: La funcionalidad puede ejecutarse localmente desde Docker sin pasos manuales fuera de los comandos documentados.

## Supuestos

- El login administrativo completo puede implementarse después; esta funcionalidad puede quedar visualmente ubicada bajo `/admin` sin protección final si aún no existe autenticación.
- Ya existe un modelo Prisma inicial para `Category`, `Product` e `InventoryMovement`.
- El catálogo público puede seguir usando datos mockeados hasta que exista una tarea específica para conectarlo a Prisma.
- La carga de imágenes reales de productos no es obligatoria en esta primera iteración de administración.
- El ajuste de stock mediante movimientos de inventario puede abordarse en una iteración posterior si el CRUD inicial solo edita el campo stock.
- La primera versión no manejará kits, despacho ni pagos online.
