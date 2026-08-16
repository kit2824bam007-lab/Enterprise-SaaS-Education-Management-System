# EduPortal Pro Automation Makefile

.PHONY: dev build test migrate seed k8s-apply clean

dev:
	docker-compose up --build

build:
	docker-compose build

test:
	@echo "Running NestJS API Tests..."
	cd apps/api && npm test
	@echo "Running Python FastAPI AI Service Tests..."
	cd apps/ai-service && pytest
	@echo "Running Playwright E2E Tests..."
	cd tests && npx playwright test

migrate:
	docker exec -i eduportal-postgres psql -U postgres -d eduportal < database/schema.sql

seed:
	docker exec -i eduportal-postgres psql -U postgres -d eduportal < database/seed.sql

k8s-apply:
	kubectl apply -f infrastructure/k8s/

clean:
	docker-compose down -v
