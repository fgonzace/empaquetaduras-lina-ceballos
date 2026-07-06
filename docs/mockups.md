# Mockups del proyecto

## Proyecto

Empaquetaduras Lina Ceballos es una plataforma web para venta y fabricación de empaquetaduras automotrices individuales.

El diseño debe seguir los mockups ubicados en:

- docs/mockups/home.png
- docs/mockups/catalogo.png
- docs/mockups/producto.png
- docs/mockups/fabricacion.png
- docs/mockups/checkout.png
- docs/mockups/admin.png

## Estilo visual general

El sitio debe tener una estética automotriz moderna, limpia y profesional.

Paleta principal:

- Azul marino oscuro para header, footer, hero y sidebar admin.
- Blanco para áreas de contenido.
- Gris claro para fondos secundarios y bordes.
- Naranjo como color de acción principal.
- Verde solo para WhatsApp y estados positivos.

El diseño debe sentirse confiable, técnico y simple de usar.

## Identidad

Nombre visible:

Empaquetaduras Lina Ceballos

El logo puede ser inicialmente tipográfico, usando:

- "Empaquetaduras" en blanco o azul oscuro.
- "Lina Ceballos" en naranjo.

Mientras no exista logo real, usar un ícono simple relacionado con empaquetaduras, motor o pieza automotriz.

## Layout público

Todas las páginas públicas deben compartir:

- Header fijo o superior.
- Logo a la izquierda.
- Menú: Inicio, Catálogo, Fabricación, Contacto.
- Botón "Mi carrito".
- Botón verde "WhatsApp".
- Footer oscuro con información de contacto, horario, enlaces rápidos y retiro en tienda.

## Home

Debe incluir:

- Hero principal con imagen automotriz.
- Título: "Venta y fabricación de empaquetaduras automotrices".
- Subtítulo aclarando productos individuales y retiro en tienda.
- Botones: "Ver catálogo" y "Consultar fabricación".
- Categorías destacadas.
- Productos destacados.
- Banner de fabricación a medida.
- Beneficios del negocio.

## Catálogo

Debe incluir:

- Título "Catálogo de productos".
- Sidebar de filtros.
- Búsqueda.
- Ordenamiento.
- Grid de productos.
- Tarjetas con imagen, nombre, precio, categoría/stock y botón "Agregar al carrito".
- Paginación.

## Detalle de producto

Debe incluir:

- Imagen grande del producto.
- Miniaturas.
- Nombre.
- SKU.
- Categoría.
- Precio.
- Estado de stock.
- Compatibilidad de ejemplo.
- Selector de cantidad.
- Botón "Agregar al carrito".
- Botón "Consultar por WhatsApp".
- Tabs de descripción, compatibilidad e información adicional.
- Productos relacionados.

## Fabricación

Debe incluir:

- Hero interno.
- Título "Fabricación de empaquetaduras a medida".
- Proceso de fabricación en pasos.
- Formulario de consulta.
- Beneficios.
- Preguntas frecuentes.
- Botón para WhatsApp.

## Checkout

Debe incluir:

- Listado de productos del carrito.
- Cantidad.
- Subtotal.
- Resumen del pedido.
- Total.
- Formulario con datos para retiro.
- Bloque destacado de "Retiro en tienda".
- Botón "Confirmar pedido".
- Mensaje claro indicando que la primera versión trabaja solo con retiro en tienda.

## Panel administrativo

Debe incluir:

- Sidebar oscuro.
- Menú: Dashboard, Productos, Categorías, Inventario, Pedidos, Consultas de Fabricación, Clientes, Configuración.
- Topbar con buscador y usuario administrador.
- Tarjetas KPI.
- Pedidos recientes.
- Productos con bajo stock.
- Consultas de fabricación recientes.
- Gráficos o widgets simples.

## Reglas de implementación

- Usar Next.js App Router.
- Usar TypeScript.
- Usar Tailwind CSS.
- Crear componentes reutilizables.
- Evitar CSS inline innecesario.
- No usar librerías UI pesadas si no son necesarias.
- Mantener diseño responsive.
- Primero implementar versión desktop y luego adaptar mobile.
- No implementar funcionalidades fuera del MVP.
- No agregar despacho a domicilio.
- No agregar Webpay todavía.
- No vender kits o juegos de empaquetaduras.
- Solo retiro en tienda en primera versión.

## Componentes sugeridos

Crear componentes como:

- Header
- Footer
- ProductCard
- CategoryCard
- WhatsAppButton
- HeroSection
- BenefitCard
- AdminSidebar
- AdminTopbar
- KpiCard
- ProductGrid
- CheckoutSummary
- ManufacturingForm

## Nota

Los mockups son una guía visual de referencia. La implementación no tiene que ser pixel perfect, pero debe respetar la estructura, colores, jerarquía visual, componentes y experiencia general.