# Load environment variables from .env file
ifneq (,$(wildcard ./.env))
	include .env
	export $(shell sed 's/=.*//' .env)
endif

# --- Configuration Variables ---

REGISTRY_HOST := registry.realestateinnov.com.np
REGISTRY_USER := nepaltechinnov

# Separate image names for staging and production
STAGING_IMAGE_NAME := nepaltechinnov-frontend-staging
PROD_IMAGE_NAME := nepaltechinnov-frontend-prod

STAGING_IMAGE_REPO := $(REGISTRY_HOST)/$(STAGING_IMAGE_NAME)
PROD_IMAGE_REPO := $(REGISTRY_HOST)/$(PROD_IMAGE_NAME)

# Pull tags used by Coolify services
STAGING_PULL_TAG := staging
PROD_PULL_TAG := production

COOLIFY_UUID ?= $(COOLIFY_UUID)
COOLIFY_BASE_URL ?= $(COOLIFY_BASE_URL)
API_TOKEN := $(COOLIFY_API_TOKEN)

# Git and Version
GIT_SHA ?= $(shell git rev-parse --short HEAD)
VERSION ?= $(shell cat VERSION 2>/dev/null || echo "0.0.0")

# Validate required variables
ifeq ($(COOLIFY_UUID),)
	$(error COOLIFY_UUID is not set. Please set it in .env file)
endif
ifeq ($(COOLIFY_BASE_URL),)
	$(error COOLIFY_BASE_URL is not set. Please set it in .env file)
endif

.PHONY: version login buildx_setup clean deploy-staging push-prod bump-version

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
	@echo "📦 Building and pushing staging image: $(STAGING_IMAGE_REPO):latest"
	docker buildx build \
		--platform linux/amd64 \
		-t $(STAGING_IMAGE_REPO):latest \
		--push .; \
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
		-t $(PROD_IMAGE_REPO):latest \
		--push .; \
	echo "✅ Production image pushed successfully. Deploy manually via Coolify."
