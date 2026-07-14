# Feature 011: Administrador de productos con imagenes y base para contenido

## Objetivo
Ordenar el administrador de productos, agregar carga de imagen principal y preparar la estructura inicial para administrar contenido general del sitio mas adelante.

## Alcance MVP
- El administrador permite crear y editar productos individuales con una imagen principal opcional.
- La imagen principal se muestra en catalogo y ficha de producto.
- Si un producto no tiene imagen cargada, se mantiene una imagen visual por defecto generada por el sistema actual.
- Los productos inactivos no aparecen en catalogo.
- Si un usuario entra directo a la URL de un producto inactivo, ve una pagina informativa de producto no disponible.
- El admin mantiene formularios, tablas, botones y bloques sin superposiciones en escritorio y movil.
- Se agrega una seccion base de administracion de contenido, sin implementar CMS completo todavia.

## Fuera de alcance
- Multiples imagenes por producto.
- Recorte, edicion o optimizacion avanzada de imagenes.
- Modulo CMS funcional completo.
- Webpay, despacho, kits o juegos de empaquetaduras.

## Reglas para imagen de producto
- Dimensiones recomendadas: 1200 x 900 px, proporcion 4:3.
- Dimension minima sugerida: 800 x 600 px.
- Formatos permitidos: JPG, JPEG, PNG y WebP.
- Peso maximo permitido: 2 MB por imagen.
- Validaciones iniciales: archivo no vacio, MIME permitido, extension derivada de MIME permitido y peso maximo.
- Nombre de archivo: generado por el sistema con id de producto y UUID para evitar colisiones.
- Ruta publica: `/uploads/products/<archivo>`.
- Imagen por defecto: cuando no exista imagen cargada se usa el componente visual de producto actual segun categoria.

## Uso del slug
- El slug es el identificador publico, legible y amigable de un producto.
- Se usa para construir URLs como `/producto/empaquetadura-culata-toyota-yaris`.
- Si el administrador no escribe slug, se genera desde el nombre del producto.
- Se normaliza a minusculas, sin tildes, sin espacios y con guiones.
- Debe ser unico entre productos.
- Prisma mantiene unicidad con `Product.slug @unique` y las acciones del admin validan duplicados antes de guardar.
- Si se cambia el slug, la URL publica del producto cambia.

## Criterios de aceptacion
- Crear producto permite seleccionar imagen y guardarla.
- Editar producto permite reemplazar la imagen principal.
- Catalogo muestra imagen cargada si existe.
- Ficha de producto muestra imagen cargada si existe.
- Producto sin imagen mantiene fallback visual.
- Producto inactivo no aparece en catalogo ni destacados.
- URL directa de producto inactivo muestra mensaje claro y no boton de compra.
- Formulario de producto no presenta campos encimados, especialmente anos desde/hasta.
- Admin tiene acceso visual a una pagina base de Contenido para crecimiento futuro.
