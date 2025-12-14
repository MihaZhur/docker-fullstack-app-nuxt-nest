start:
	docker-compose -f docker-compose.yml up -d
dev:
	docker-compose -f docker-compose.dev.yml up -d
	
dev-build:
	docker-compose -f docker-compose.dev.yml up -d --build