# Load environment variables from .env file (if it exists)
# Environment variables take precedence over .env file values
# Select environment file based on target
ENV_FILE ?= .env

# Determine environment file based on requested goals (robust for multiple goals)
ifneq (,$(filter deploy-staging migrate-staging,$(MAKECMDGOALS)))
	ENV_FILE := .env.staging
endif
ifneq (,$(filter push-prod migrate-prod,$(MAKECMDGOALS)))
	# Prevent mixing staging and prod in one invocation
ifneq (,$(filter deploy-staging migrate-staging,$(MAKECMDGOALS)))
$(error Cannot combine staging and production targets in a single make invocation)
endif
	ENV_FILE := .env.prod
endif

# Load the selected env file if it exists
ifneq (,$(wildcard ./$(ENV_FILE)))
	include $(ENV_FILE)
	export
endif

# --- Configuration Variables ---

# Separate image names for staging and production
STAGING_IMAGE_NAME := nepaltechinnov-frontend-staging
PROD_IMAGE_NAME := nepaltechinnov-frontend-prod

STAGING_IMAGE_REPO := $(REGISTRY_HOST)/$(STAGING_IMAGE_NAME)
PROD_IMAGE_REPO := $(REGISTRY_HOST)/$(PROD_IMAGE_NAME)

# Pull tags used by Coolify services
STAGING_PULL_TAG := staging
PROD_PULL_TAG := production

# Git and Version
GIT_SHA ?= $(shell git rev-parse --short HEAD)
VERSION ?= $(shell cat VERSION 2>/dev/null || echo "0.0.0")

.PHONY: version login buildx_setup clean deploy-staging push-prod bump-version migrate-staging migrate-prod

## Show current version and commit info
version:
	@echo "📦 Current Version: $(VERSION)"
	@echo "🔖 Git SHA: $(GIT_SHA)"

## Prompt user to bump version (interactive)
bump-version:
	@echo "📝 Current version: $(VERSION)"
	@read -p "Enter new version (e.g. 1.0.1): " NEW_VERSION; \
	if [ -z "$$NEW_VERSION" ]; then \
		echo "❌ No version entered. Aborting."; exit 1; \
	fi; \
	echo "$$NEW_VERSION" > VERSION; \
	echo "✅ Updated version to $$NEW_VERSION"

## Setup buildx builder (multi-arch)
buildx_setup:
	@echo "🛠️ Setting up Docker Buildx..."
	docker buildx use mybuilder 2>/dev/null || docker buildx create --name mybuilder --use
	docker buildx inspect --bootstrap

## Login to Docker Registry
login:
	@echo "🔐 Logging into Docker Registry ($(REGISTRY_HOST))..."
	@if [ -z "$$REGISTRY_PASSWORD" ]; then \
		echo "❌ REGISTRY_PASSWORD not set."; exit 1; \
	fi
	echo "$$REGISTRY_PASSWORD" | docker login $(REGISTRY_HOST) -u $(REGISTRY_USER) --password-stdin

## Clean temporary images
clean:
	@echo "🧹 Cleaning up local Docker images..."
	-docker buildx stop mybuilder 2>/dev/null || true
	-docker rmi $(STAGING_IMAGE_REPO):build-$(GIT_SHA) 2>/dev/null || true
	-docker rmi $(PROD_IMAGE_REPO):build-$(GIT_SHA) 2>/dev/null || true

# -----------------------------------------------
# 🧪 STAGING DEPLOYMENT
# -----------------------------------------------

.PHONY: deploy-staging
deploy-staging: login buildx_setup
	@if [ -z "$$COOLIFY_API_TOKEN" ]; then \
		echo "❌ COOLIFY_API_TOKEN is not set."; exit 1; \
	fi
	@if [ -z "$$COOLIFY_UUID" ]; then \
		echo "❌ COOLIFY_UUID is not set."; exit 1; \
	fi
	@if [ -z "$$COOLIFY_BASE_URL" ]; then \
		echo "❌ COOLIFY_BASE_URL is not set."; exit 1; \
	fi
	@echo "📦 Building and pushing staging image: $(STAGING_IMAGE_REPO):latest"
	docker buildx build \
		--platform linux/amd64 \
		--provenance=false \
		--sbom=false \
		--build-arg NEXT_PUBLIC_SERVER_API=$(NEXT_PUBLIC_SERVER_API) \
		-t $(STAGING_IMAGE_REPO):latest \
		--load .; \
	docker push $(STAGING_IMAGE_REPO):latest; \
		echo "🚀 Triggering Coolify staging deployment..."
		curl -s -X POST \
		  -H "Authorization: Bearer $$COOLIFY_API_TOKEN" \
		  "$(COOLIFY_BASE_URL)/api/v1/deploy?uuid=$(COOLIFY_UUID)&force=false" \
		  && echo "\n✅ Staging deployment triggered successfully!"

# -----------------------------------------------
# 🚀 PRODUCTION BUILD & PUSH
# -----------------------------------------------

.PHONY: push-prod
push-prod: login buildx_setup
	@echo "📦 Building and pushing production image: $(PROD_IMAGE_REPO):latest"
	docker buildx build \
		--platform linux/amd64 \
		--provenance=false \
		--sbom=false \
		--build-arg NEXT_PUBLIC_SERVER_API=$(NEXT_PUBLIC_SERVER_API) \
		-t $(PROD_IMAGE_REPO):latest \
		--load .; \
	docker push $(PROD_IMAGE_REPO):latest; \
	echo "✅ Production image pushed successfully. Deploy manually via Coolify."

## -----------------------------------------------
## 🗃️ PRISMA MIGRATIONS (Remote)
## -----------------------------------------------

## Run migrations against STAGING database using the current staging image
.PHONY: migrate-staging
migrate-staging:
	@if [ -z "$$STAGING_DATABASE_URL" ]; then \
		echo "❌ STAGING_DATABASE_URL is not set."; exit 1; \
	fi
	@echo "🚀 Running Prisma migrations on staging..."
	docker run --rm \
		-e DATABASE_URL=$(STAGING_DATABASE_URL) \
		$(STAGING_IMAGE_REPO):latest \
		npx prisma migrate deploy

## Run migrations against PRODUCTION database using the current production image
.PHONY: migrate-prod
migrate-prod:
	@if [ -z "$$PROD_DATABASE_URL" ]; then \
		echo "❌ PROD_DATABASE_URL is not set."; exit 1; \
	fi
	@echo "🚀 Running Prisma migrations on production..."
	docker run --rm \
		-e DATABASE_URL=$(PROD_DATABASE_URL) \
		$(PROD_IMAGE_REPO):latest \
		npx prisma migrate deploy
