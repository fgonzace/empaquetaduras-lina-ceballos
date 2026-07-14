.PHONY: help build build-prod up down restart logs app-logs db-logs ps shell install lint next-build prisma-build db-up prisma-migrate-init prisma-generate seed prisma-init clean

help:
	@echo "Comandos disponibles:"
	@echo "  make build               Levanta Docker con rebuild: docker compose up --build"
	@echo "  make build-prod          Genera Prisma Client y compila Next para produccion"
	@echo "  make up                  Levanta Docker en modo normal"
	@echo "  make down                Detiene y elimina contenedores"
	@echo "  make restart             Reinicia los servicios"
	@echo "  make logs                Muestra logs de todos los servicios"
	@echo "  make app-logs            Muestra logs del servicio app"
	@echo "  make db-logs             Muestra logs del servicio db"
	@echo "  make ps                  Lista contenedores del compose"
	@echo "  make shell               Abre shell dentro del contenedor app"
	@echo "  make install             Instala dependencias dentro del contenedor app"
	@echo "  make lint                Ejecuta lint dentro del contenedor app"
	@echo "  make next-build          Alias de make build-prod"
	@echo "  make prisma-build        Construye la imagen app"
	@echo "  make db-up               Levanta solo PostgreSQL"
	@echo "  make prisma-migrate-init Ejecuta la migracion inicial de Prisma"
	@echo "  make prisma-generate     Genera Prisma Client"
	@echo "  make seed                Carga datos iniciales de catalogo"
	@echo "  make prisma-init         Construye app, levanta DB, migra y genera Prisma Client"
	@echo "  make clean               Detiene servicios y elimina volumen de PostgreSQL"

build:
	docker compose up --build

build-prod:
	docker compose run --rm app npm run build

up:
	docker compose up

down:
	docker compose down

restart:
	docker compose restart

logs:
	docker compose logs -f

app-logs:
	docker compose logs -f app

db-logs:
	docker compose logs -f db

ps:
	docker compose ps

shell:
	docker compose exec app sh

install:
	docker compose exec app npm install

lint:
	docker compose run --rm app sh -c "npx prisma generate && npm run lint"

next-build: build-prod

prisma-build:
	docker compose build app

db-up:
	docker compose up -d db

prisma-migrate-init:
	docker compose run --rm app npx prisma migrate dev --name init

prisma-generate:
	docker compose run --rm app npx prisma generate

seed:
	docker compose run --rm app sh -c "npx prisma generate && npm run prisma:seed"

prisma-init: prisma-build db-up prisma-migrate-init prisma-generate

clean:
	docker compose down -v
