# Configuración Docker del Proyecto

## Proyecto

**Nombre:** Empaquetaduras Lina Ceballos  
**Stack:** Next.js, TypeScript, PostgreSQL, Prisma, Docker y Docker Compose  
**Objetivo:** Levantar un entorno local completo para desarrollar el sitio web, panel administrativo y base de datos.

---

## 1. Objetivo del entorno Docker

El proyecto utilizará Docker para levantar todos los servicios necesarios de forma ordenada y replicable.

Esto permite que cualquier desarrollador o herramienta de IA pueda levantar el mismo entorno sin depender de configuraciones locales complejas.

Docker será utilizado para:

- Ejecutar la aplicación Next.js.
- Ejecutar la base de datos PostgreSQL.
- Ejecutar pgAdmin de forma opcional.
- Mantener el entorno de desarrollo aislado.
- Facilitar pruebas locales.
- Preparar una futura estrategia de despliegue en producción.

---

## 2. Servicios definidos

### app

Servicio principal de la aplicación.

Contiene:

- Next.js
- TypeScript
- React
- Tailwind CSS
- shadcn/ui
- Prisma
- Panel administrativo
- Sitio público
- API interna

Puerto local:

```txt
3000
```

URL local:

```txt
http://localhost:3000
```

---

### db

Servicio de base de datos PostgreSQL.

Contiene:

- Base de datos principal del proyecto.
- Tablas de productos, categorías, pedidos, clientes, usuarios y consultas.

Puerto local:

```txt
5432
```

Base de datos inicial:

```txt
empaquetaduras_lina_ceballos
```

---

### pgadmin

Servicio opcional para administrar visualmente PostgreSQL desde el navegador.

Puerto local:

```txt
5050
```

URL local:

```txt
http://localhost:5050
```

---


## 3. Entorno oficial de desarrollo: Windows 11 + WSL Ubuntu

El proyecto será desarrollado desde un PC con Windows 11 utilizando WSL Ubuntu como entorno principal.

### Reglas del entorno

- Ejecutar los comandos desde la terminal de Ubuntu en WSL.
- Usar Docker Desktop en Windows con integración WSL habilitada.
- Guardar el proyecto dentro del filesystem Linux de WSL.
- Evitar trabajar directamente desde `/mnt/c/Users/...` para prevenir problemas de rendimiento y permisos.
- Abrir el proyecto con VS Code usando Remote - WSL.

Ruta recomendada del proyecto:

```bash
mkdir -p ~/projects
cd ~/projects
git clone <url-del-repositorio> empaquetaduras-lina-ceballos
cd empaquetaduras-lina-ceballos
```

Si el proyecto aún no tiene repositorio, se puede crear así:

```bash
mkdir -p ~/projects/empaquetaduras-lina-ceballos
cd ~/projects/empaquetaduras-lina-ceballos
```

### Verificaciones previas

Ejecutar desde WSL Ubuntu:

```bash
docker --version
docker compose version
node --version
npm --version
git --version
```

Si `docker` no responde desde WSL, revisar en Docker Desktop:

```txt
Settings > Resources > WSL Integration > Enable integration with Ubuntu
```

### Recomendación para VS Code

Abrir el proyecto desde WSL con:

```bash
code .
```

Esto debe abrir VS Code en modo WSL. Se recomienda evitar abrir la carpeta desde el explorador de Windows cuando el proyecto vive dentro de Ubuntu.

---
## 4. Archivo docker-compose.yml sugerido

Crear un archivo llamado `docker-compose.yml` en la raíz del proyecto.

```yaml
services:
  app:
    container_name: empaquetaduras_app
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    env_file:
      - .env
    depends_on:
      - db
    command: npm run dev

  db:
    container_name: empaquetaduras_db
    image: postgres:16
    restart: always
    ports:
      - "5432:5432"
    environment:
      POSTGRES_DB: empaquetaduras_lina_ceballos
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    volumes:
      - postgres_data:/var/lib/postgresql/data

  pgadmin:
    container_name: empaquetaduras_pgadmin
    image: dpage/pgadmin4
    restart: always
    ports:
      - "5050:80"
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@empaquetaduras.cl
      PGADMIN_DEFAULT_PASSWORD: admin
    depends_on:
      - db

volumes:
  postgres_data:
```

---

## 5. Archivo Dockerfile sugerido

Crear un archivo llamado `Dockerfile` en la raíz del proyecto.

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
```

---

## 6. Archivo .dockerignore sugerido

Crear un archivo llamado `.dockerignore` en la raíz del proyecto.

```txt
node_modules
.next
.git
Dockerfile
docker-compose.yml
.env
npm-debug.log
README.md
```

---

## 7. Archivo .env sugerido

Crear un archivo llamado `.env` en la raíz del proyecto.

```env
DATABASE_URL="postgresql://postgres:postgres@db:5432/empaquetaduras_lina_ceballos?schema=public"

NEXTAUTH_SECRET="cambiar_esto_en_produccion"
NEXTAUTH_URL="http://localhost:3000"

APP_NAME="Empaquetaduras Lina Ceballos"
APP_URL="http://localhost:3000"

BUSINESS_WHATSAPP="+569XXXXXXXX"
BUSINESS_EMAIL="contacto@empaquetaduras.cl"
```

---

## 8. Archivo .env.example sugerido

Crear un archivo llamado `.env.example` para documentar las variables requeridas.

```env
DATABASE_URL="postgresql://postgres:postgres@db:5432/empaquetaduras_lina_ceballos?schema=public"

NEXTAUTH_SECRET="replace_with_secret"
NEXTAUTH_URL="http://localhost:3000"

APP_NAME="Empaquetaduras Lina Ceballos"
APP_URL="http://localhost:3000"

BUSINESS_WHATSAPP="+569XXXXXXXX"
BUSINESS_EMAIL="contacto@empaquetaduras.cl"
```

---

## 9. Comandos principales

### Levantar los contenedores

```bash
docker compose up -d
```

### Levantar los contenedores viendo logs

```bash
docker compose up
```

### Ver logs de la aplicación

```bash
docker compose logs -f app
```

### Ver logs de la base de datos

```bash
docker compose logs -f db
```

### Detener los contenedores

```bash
docker compose down
```

### Detener los contenedores y eliminar volumen de base de datos

Usar este comando solo cuando se quiera borrar completamente la base de datos local.

```bash
docker compose down -v
```

---

## 9. Comandos dentro del contenedor app

### Entrar al contenedor

```bash
docker exec -it empaquetaduras_app sh
```

### Instalar una dependencia

```bash
docker exec -it empaquetaduras_app npm install nombre-paquete
```

### Ejecutar Prisma

```bash
docker exec -it empaquetaduras_app npx prisma
```

### Ejecutar migraciones

```bash
docker exec -it empaquetaduras_app npx prisma migrate dev
```

### Generar Prisma Client

```bash
docker exec -it empaquetaduras_app npx prisma generate
```

### Abrir Prisma Studio

```bash
docker exec -it empaquetaduras_app npx prisma studio
```

Nota: para usar Prisma Studio desde Docker puede ser necesario exponer el puerto correspondiente más adelante.

---

## 10. Conexión a PostgreSQL desde pgAdmin

Entrar a:

```txt
http://localhost:5050
```

Credenciales iniciales:

```txt
Email: admin@empaquetaduras.cl
Password: admin
```

Crear un nuevo servidor en pgAdmin con estos datos:

```txt
Name: Empaquetaduras DB
Host: db
Port: 5432
Database: empaquetaduras_lina_ceballos
Username: postgres
Password: postgres
```

---

## 11. Flujo recomendado de trabajo

1. Crear el proyecto Next.js.
2. Agregar archivos Docker.
3. Crear archivo `.env`.
4. Levantar Docker Compose.
5. Configurar Prisma.
6. Crear el schema inicial.
7. Ejecutar migraciones.
8. Crear seed inicial de categorías y productos.
9. Crear pantallas públicas.
10. Crear panel administrativo.

---

## 12. Consideraciones de seguridad

Las credenciales de desarrollo son simples porque están pensadas para entorno local.

Antes de producción se debe cambiar:

- Password de PostgreSQL.
- NEXTAUTH_SECRET.
- Variables de entorno.
- Credenciales de pgAdmin.
- Configuración de dominio.
- Configuración SSL.
- Política de respaldos.

---

## 13. Producción con Docker

Para producción, el proyecto podría levantarse en un VPS con:

- Docker
- Docker Compose
- Next.js en modo producción
- PostgreSQL
- Nginx como proxy reverso
- Certificado SSL con Let's Encrypt
- Backups automáticos de base de datos

En producción no se debe usar `npm run dev`. Se debe compilar la aplicación y ejecutarla con `npm run start`.

Un Dockerfile de producción puede ser diferente al Dockerfile de desarrollo.

---

## 14. Decisión inicial

Durante el desarrollo local se utilizará:

```txt
Docker + Docker Compose + Next.js + PostgreSQL + Prisma
```

El objetivo es que el proyecto pueda levantarse con un solo comando:

```bash
docker compose up -d
```
