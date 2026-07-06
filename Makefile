.PHONY: help build up down restart logs app-logs db-logs ps shell install lint next-build clean

help:
	@echo "Comandos disponibles:"
	@echo "  make build       Levanta Docker con rebuild: docker compose up --build"
	@echo "  make up          Levanta Docker en modo normal"
	@echo "  make down        Detiene y elimina contenedores"
	@echo "  make restart     Reinicia los servicios"
	@echo "  make logs        Muestra logs de todos los servicios"
	@echo "  make app-logs    Muestra logs del servicio app"
	@echo "  make db-logs     Muestra logs del servicio db"
	@echo "  make ps          Lista contenedores del compose"
	@echo "  make shell       Abre shell dentro del contenedor app"
	@echo "  make install     Instala dependencias dentro del contenedor app"
	@echo "  make lint        Ejecuta lint dentro del contenedor app"
	@echo "  make next-build  Ejecuta build de Next dentro del contenedor app"
	@echo "  make clean       Detiene servicios y elimina volumen de PostgreSQL"

build:
	docker compose up --build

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
	docker compose exec app npm run lint

next-build:
	docker compose exec app npm run build

clean:
	docker compose down -v
