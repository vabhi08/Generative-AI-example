.PHONY: up down logs test lint build k8s-dev

up:
	docker compose up -d --build

down:
	docker compose down -v

logs:
	docker compose logs -f --tail=100

test:
	npm test --workspaces --if-present

lint:
	npm run lint --workspaces --if-present

build:
	docker compose build

k8s-dev:
	kubectl apply -k infra/k8s/overlays/dev
