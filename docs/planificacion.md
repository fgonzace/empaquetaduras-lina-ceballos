# Planificación del Proyecto

## Proyecto

**Nombre:** Empaquetaduras Lina Ceballos  
**Rubro:** Automotriz  
**Tipo de negocio:** Venta y fabricación de algunas empaquetaduras de vehículos  
**Modalidad inicial:** Compra o reserva online con retiro en tienda  
**Enfoque del desarrollo:** Proyecto desarrollado con apoyo de inteligencia artificial desde la planificación hasta producción

---

## 1. Contexto del negocio

Empaquetaduras Lina Ceballos es un negocio familiar dedicado a la venta de empaquetaduras automotrices individuales y productos complementarios para vehículos. Además, el negocio fabrica algunas empaquetaduras según disponibilidad, tipo de pieza, muestra o requerimiento del cliente.

La empresa no se enfoca en la venta de kits o juegos completos de empaquetaduras. La venta será principalmente de productos individuales, tales como empaquetaduras de culata, tapa válvula, cárter, múltiple de escape, picarones, sellos de motor y otros productos automotrices relacionados.

El objetivo inicial es crear una plataforma web que permita mostrar productos, recibir pedidos, organizar el inventario y facilitar las consultas por fabricación.

---

## 2. Objetivo general

Construir una plataforma web moderna para Empaquetaduras Lina Ceballos que permita a los clientes buscar productos automotrices, realizar pedidos para retiro en tienda y consultar por la fabricación de empaquetaduras específicas.

La plataforma también debe incluir un panel administrativo para que el negocio pueda gestionar productos, stock, pedidos, consultas y datos básicos de clientes.

---

## 3. Objetivos específicos

- Crear un sitio web público para presentar el negocio.
- Destacar la venta y fabricación de empaquetaduras automotrices.
- Permitir a los clientes revisar productos disponibles.
- Permitir pedidos o reservas con retiro en tienda.
- Permitir consultas por fabricación de empaquetaduras.
- Gestionar productos desde un panel administrativo.
- Gestionar stock de productos.
- Gestionar pedidos realizados por clientes.
- Gestionar consultas de fabricación.
- Dejar una base técnica escalable para futuras versiones.
- Documentar el desarrollo asistido con inteligencia artificial.

---

## 4. Alcance de la primera versión MVP

La primera versión debe ser simple, funcional y enfocada en resolver las necesidades principales del negocio.

### Incluido en el MVP

- Sitio web público.
- Home con información del negocio.
- Catálogo de productos.
- Categorías de productos.
- Detalle de producto.
- Carrito de compras o reservas.
- Checkout simple.
- Retiro en tienda como única modalidad inicial.
- Formulario de consulta por fabricación.
- Botón de contacto por WhatsApp.
- Panel administrativo.
- Gestión de productos.
- Gestión de categorías.
- Gestión de stock.
- Gestión de pedidos.
- Gestión de consultas de fabricación.
- Login de administrador.
- Documentación técnica inicial.
- Entorno de desarrollo con Docker.

### No incluido en el MVP

- Despacho a domicilio.
- Pago online con Webpay o Transbank.
- Facturación o boleta electrónica automática.
- Integración con sistemas contables.
- Venta de kits o juegos de empaquetaduras.
- Búsqueda por patente.
- Buscador avanzado por código interno.
- Carga de imágenes obligatoria por parte del cliente.
- Aplicación móvil.
- Integraciones externas complejas.

---

## 5. Stack tecnológico definido

### Lenguaje principal

**TypeScript**

Se utilizará TypeScript para mejorar la mantenibilidad del código, reducir errores y facilitar el desarrollo asistido con inteligencia artificial.

### Framework principal

**Next.js**

Next.js permitirá construir tanto el sitio público como el panel administrativo dentro de una misma aplicación. Se utilizará para manejar páginas, componentes, rutas protegidas, APIs internas y lógica del servidor.

### Frontend

- React
- Tailwind CSS
- shadcn/ui

El frontend debe ser moderno, responsive y fácil de mantener. Tailwind CSS permitirá construir interfaces de forma rápida y ordenada. shadcn/ui permitirá utilizar componentes visuales reutilizables para formularios, tablas, botones, diálogos y paneles administrativos.

### Backend

- Next.js API Routes o Server Actions
- Prisma ORM

El backend estará integrado dentro de la misma aplicación Next.js, evitando crear un segundo proyecto separado en la primera versión.

### Base de datos

**PostgreSQL**

La base de datos será PostgreSQL, ya que permite manejar correctamente productos, categorías, pedidos, clientes, movimientos de inventario y consultas de fabricación.

### ORM

**Prisma**

Prisma se utilizará para definir el modelo de datos, crear migraciones y consultar la base de datos desde el código.

### Autenticación

**Auth.js / NextAuth**

Se utilizará autenticación para proteger el panel administrativo.

### Contenedores

**Docker + Docker Compose**

Todo el entorno de desarrollo debe levantarse con Docker para facilitar la instalación, evitar diferencias entre equipos y dejar una base más ordenada para producción.

### Entorno local de desarrollo

El desarrollo se realizará desde un PC con Windows 11 utilizando WSL Ubuntu como entorno principal.

Esto significa que los comandos del proyecto deben ejecutarse preferentemente desde la terminal de Ubuntu en WSL, no desde PowerShell o CMD, salvo tareas puntuales de Windows.

Consideraciones importantes:

- El repositorio debe guardarse dentro del sistema de archivos de WSL, por ejemplo en `~/projects/empaquetaduras-lina-ceballos`.
- Se debe evitar trabajar el proyecto desde rutas montadas de Windows como `/mnt/c/...`, porque puede generar problemas de rendimiento, permisos y sincronización con Docker.
- Docker Desktop debe tener habilitada la integración con WSL Ubuntu.
- Los comandos `docker`, `docker compose`, `npm`, `npx`, `git` y los comandos de Prisma se ejecutarán desde WSL Ubuntu.
- VS Code puede abrir el proyecto usando la extensión Remote - WSL.

Este será considerado el entorno oficial de desarrollo local para el proyecto.

---

## 6. Arquitectura general

La aplicación se dividirá en dos áreas principales.

### Sitio público

Área visible para clientes.

Pantallas principales:

- Home
- Catálogo
- Detalle de producto
- Carrito
- Checkout
- Fabricación de empaquetaduras
- Contacto
- Confirmación de pedido

### Panel administrativo

Área privada para administración del negocio.

Módulos principales:

- Dashboard
- Productos
- Categorías
- Inventario
- Pedidos
- Consultas de fabricación
- Clientes
- Usuarios administradores
- Configuración del negocio

---

## 7. Flujo de compra inicial

1. El cliente entra al sitio web.
2. Revisa productos disponibles.
3. Filtra o navega por categorías.
4. Ingresa al detalle de un producto.
5. Agrega productos al carrito.
6. Ingresa sus datos en el checkout.
7. Confirma el pedido con modalidad retiro en tienda.
8. El sistema crea el pedido en estado pendiente.
9. El administrador revisa disponibilidad.
10. El administrador cambia el estado del pedido.
11. El cliente retira en tienda.

---

## 8. Estados de pedido

Los estados iniciales serán:

- Pendiente
- Confirmado
- Listo para retiro
- Retirado
- Cancelado

---

## 9. Flujo de consulta por fabricación

1. El cliente ingresa a la sección de fabricación.
2. Lee la información del servicio.
3. Completa un formulario con datos básicos.
4. Indica información del vehículo y tipo de empaquetadura.
5. El sistema registra la consulta.
6. El administrador revisa la solicitud.
7. El negocio responde al cliente por WhatsApp, teléfono o correo.

Campos sugeridos para la consulta:

- Nombre
- Teléfono
- Correo opcional
- Marca del vehículo
- Modelo del vehículo
- Año
- Motor
- Tipo de empaquetadura
- Descripción de la solicitud
- Preferencia de contacto

---

## 10. Categorías iniciales

### Empaquetaduras

- Empaquetadura de culata
- Empaquetadura tapa válvula
- Empaquetadura de cárter
- Empaquetadura múltiple de escape
- Empaquetadura múltiple de admisión
- Picarones
- Sellos de motor
- Otras empaquetaduras

### Fabricación

- Fabricación de empaquetaduras especiales
- Consulta por modelo
- Consulta por muestra
- Consulta por medida

### Selladores y siliconas

- Gasket Indian
- Gasket Copper
- Silicona gris
- Silicona negra
- Cemento radiador

### Limpieza automotriz

- Limpia frenos
- Limpia carburador
- Limpia contacto
- Limpia inyectores

### Refrigeración

- Agua desmineralizada
- Agua verde
- Agua roja
- Purgante radiador
- Cemento radiador

### Otros productos

- Cera en spray
- Complementos automotrices

---

## 11. Productos iniciales mencionados

- Limpia frenos
- Limpia carburador
- Limpia contacto
- Gasket Indian
- Gasket Copper
- Silicona gris
- Silicona negra
- Cemento radiador
- Purgante radiador
- Cera en spray
- Agua desmineralizada
- Agua verde
- Agua roja
- Sellos de motor
- Limpia inyectores
- Empaquetadura de culata
- Empaquetadura tapa válvula
- Empaquetadura de cárter
- Empaquetadura múltiple de escape
- Picarones

---

## 12. Modelo de base de datos inicial

Tablas sugeridas:

- users
- customers
- categories
- products
- product_images
- orders
- order_items
- manufacturing_requests
- inventory_movements
- business_settings

### Campos sugeridos para productos

- id
- name
- slug
- description
- category_id
- price
- stock
- minimum_stock
- sku_internal
- is_active
- is_featured
- is_manufactured
- brand
- vehicle_brand
- vehicle_model
- engine
- year_from
- year_to
- created_at
- updated_at

---

## 13. Estructura inicial del proyecto

```txt
empaquetaduras-lina-ceballos/
├── app/
│   ├── page.tsx
│   ├── catalogo/
│   ├── producto/[slug]/
│   ├── carrito/
│   ├── checkout/
│   ├── fabricacion/
│   ├── contacto/
│   ├── admin/
│   │   ├── dashboard/
│   │   ├── productos/
│   │   ├── categorias/
│   │   ├── pedidos/
│   │   ├── inventario/
│   │   └── consultas/
│   └── api/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── product/
│   ├── cart/
│   └── admin/
├── lib/
│   ├── auth.ts
│   ├── prisma.ts
│   ├── validations.ts
│   └── utils.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
│   └── images/
├── docs/
│   ├── planificacion.md
│   ├── docker.md
│   ├── requerimientos.md
│   ├── beneficios-ia.md
│   ├── modelo-base-datos.md
│   └── mockups.md
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env
├── .env.example
├── package.json
└── README.md
```

---

## 14. Fases del proyecto

### Fase 1: Planificación

- Definir alcance.
- Definir stack tecnológico.
- Definir módulos principales.
- Definir base de datos inicial.
- Definir arquitectura Docker.
- Crear documentación base.

### Fase 2: Mockups

- Diseñar home.
- Diseñar catálogo.
- Diseñar detalle de producto.
- Diseñar carrito.
- Diseñar checkout.
- Diseñar formulario de fabricación.
- Diseñar contacto.
- Diseñar login administrador.
- Diseñar dashboard.
- Diseñar mantenedor de productos.
- Diseñar módulo de pedidos.

### Fase 3: Configuración técnica

- Crear proyecto Next.js.
- Configurar TypeScript.
- Configurar Tailwind CSS.
- Configurar shadcn/ui.
- Configurar Docker.
- Configurar PostgreSQL.
- Configurar Prisma.
- Configurar variables de entorno.
- Crear estructura base del proyecto.

### Fase 4: Desarrollo MVP

- Crear layout público.
- Crear home.
- Crear catálogo.
- Crear detalle de producto.
- Crear carrito.
- Crear checkout.
- Crear panel administrativo.
- Crear gestión de productos.
- Crear gestión de stock.
- Crear gestión de pedidos.
- Crear consultas de fabricación.

### Fase 5: Pruebas

- Probar navegación pública.
- Probar flujo de pedido.
- Probar creación y edición de productos.
- Probar control de stock.
- Probar consultas de fabricación.
- Probar responsive en celular.
- Probar seguridad del panel administrativo.

### Fase 6: Producción

- Definir servidor o plataforma de hosting.
- Configurar dominio.
- Configurar variables de entorno productivas.
- Configurar base de datos productiva.
- Ejecutar migraciones.
- Ejecutar carga inicial de productos.
- Probar sitio en producción.
- Capacitar a los usuarios administradores.

---

## 15. Documento de beneficios del desarrollo con IA

Se debe crear un documento separado llamado `docs/beneficios-ia.md` donde se registre el valor de usar inteligencia artificial en el proyecto.

Temas a incluir:

- Reducción de tiempos de planificación.
- Apoyo en la definición de arquitectura.
- Generación guiada de documentación.
- Creación de mockups y flujos.
- Apoyo en generación de código.
- Mejora en consistencia técnica.
- Apoyo en testing.
- Generación de prompts para Codex.
- Mayor velocidad para pasar de idea a prototipo.
- Reducción de costos iniciales.

---

## 16. Decisión inicial

El proyecto se desarrollará con:

```txt
TypeScript + Next.js + React + Tailwind CSS + shadcn/ui + PostgreSQL + Prisma + Docker
```

La primera versión estará enfocada en venta/reserva de productos para retiro en tienda y administración interna del negocio.
