# Constitución de Empaquetaduras Lina Ceballos

## Principios Fundamentales

### I. MVP Enfocado En Retiro En Tienda
La plataforma debe priorizar una primera versión simple para pedidos o reservas online con retiro en tienda. Ninguna funcionalidad debe introducir despacho a domicilio, flujos de envío, costos de despacho, integraciones con transportistas o cumplimiento basado en dirección, salvo que esta constitución sea modificada explícitamente.

### II. Solo Productos Automotrices Individuales
El negocio vende empaquetaduras automotrices individuales y productos relacionados. El sistema no debe modelar, publicitar, agrupar ni vender kits o juegos completos de empaquetaduras. El lenguaje del catálogo, productos, pedidos y administración debe representar siempre productos unitarios.

### III. Prisma Y PostgreSQL Como Fuente De Verdad
Los datos del negocio deben vivir en PostgreSQL mediante modelos y migraciones de Prisma. Los datos mockeados son aceptables solo para maquetas visuales o prototipos temporales; los flujos reales de catálogo, pedidos, inventario, clientes y consultas de fabricación deben leer y escribir mediante Prisma.

### IV. Stock Trazable Y Operación Simple
Toda acción que afecte stock debe quedar trazada mediante movimientos de inventario. Los flujos administrativos deben privilegiar estados claros, tablas legibles, acciones explícitas y la menor automatización oculta posible. El negocio debe poder entender qué cambió, cuándo cambió y por qué.

### V. Consistencia Visual Y Uso Responsive
Las interfaces públicas y administrativas deben respetar la paleta establecida: azul marino oscuro, blanco, gris claro, naranjo para acciones y verde para WhatsApp. Las páginas deben ser responsive y usables en móvil y escritorio. Toda nueva interfaz debe reutilizar componentes existentes y evitar rediseños visuales no relacionados.

## Restricciones Del Producto Y Del Negocio

- El checkout inicial soporta únicamente `RETIRO_EN_TIENDA`.
- Webpay, Transbank, facturación electrónica automática y despacho a domicilio quedan fuera del MVP.
- La compatibilidad de productos por marca, modelo, motor y año del vehículo es opcional y no debe bloquear la creación de productos.
- Las solicitudes de fabricación son registros de consulta, no compras automáticas.
- WhatsApp es un canal de contacto, no reemplaza la persistencia de pedidos ni solicitudes de fabricación.
- El acceso administrativo deberá estar protegido, pero el login completo puede implementarse después de estabilizar los flujos principales de datos.

## Estándares Técnicos

- El entorno local oficial es Windows 11 con WSL Ubuntu y Docker Desktop con integración WSL.
- Los comandos del proyecto deben poder ejecutarse desde WSL dentro del directorio del proyecto.
- Docker Compose debe seguir siendo la forma principal de ejecutar localmente la aplicación y PostgreSQL.
- El stack base es Next.js App Router, TypeScript, Tailwind CSS, Prisma, PostgreSQL y Docker.
- Las migraciones de Prisma deben quedar versionadas después de cambios en el schema.
- Todo comando repetitivo para desarrollo debe agregarse al `Makefile`.

## Flujo De Desarrollo

1. Iniciar toda funcionalidad relevante con una especificación de Spec Kit cuando el comportamiento sea más que un ajuste pequeño.
2. Generar o actualizar un plan antes de implementar cambios que afecten modelos de datos, flujos administrativos, checkout, pedidos o solicitudes de fabricación.
3. Dividir funcionalidades grandes en tareas antes de programar.
4. Mantener separada la maqueta visual de la lógica persistida del negocio.
5. Validar cambios de Prisma con `npx prisma format` y `npx prisma validate`.
6. Validar cambios frontend con lint/build cuando sea práctico.

## Gobernanza

Esta constitución guía las decisiones del proyecto y prevalece sobre solicitudes aisladas cuando exista conflicto. Cualquier cambio que introduzca despacho, Webpay, kits, marketplace o un nuevo modelo de entrega requiere una modificación explícita de esta constitución.

Toda modificación debe documentar:

- Qué principio o restricción cambió.
- Por qué el cambio es necesario.
- Qué specs, modelos Prisma, páginas y comandos quedan afectados.

**Versión**: 1.0.0 | **Ratificada**: 2026-07-06 | **Última modificación**: 2026-07-06
