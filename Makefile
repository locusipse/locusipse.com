# locusipse.com — common tasks. Run `make` to list them.

HUGO ?= hugo
PORT ?= 1313

.DEFAULT_GOAL := help
.PHONY: help serve drafts build clean post art

help: ## List the available tasks
	@grep -E '^[a-z]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*## "} {printf "  make %-8s %s\n", $$1, $$2}'

serve: ## Run the site locally with live reload (PORT=1313)
	$(HUGO) server --port $(PORT)

drafts: ## Like serve, but also shows drafts and future-dated posts
	$(HUGO) server --port $(PORT) --buildDrafts --buildFuture

build: ## Build the production site into public/
	$(HUGO) --gc --minify

clean: ## Remove build output and Hugo's caches
	rm -rf public resources/_gen .hugo_build.lock

post: ## Start a new post: make post SLUG=my-post-title
	@test -n "$(SLUG)" || { echo "usage: make post SLUG=my-post-title"; exit 1; }
	@test ! -e content/writing/$(SLUG).md || { echo "content/writing/$(SLUG).md already exists"; exit 1; }
	@printf -- '---\ntitle: ""\ndate: %s\ndescription: ""\ndraft: true\n---\n\n' "$$(date +%Y-%m-%d)" > content/writing/$(SLUG).md
	@echo "created content/writing/$(SLUG).md (draft; preview with: make drafts)"

art: ## Process an engraving: make art SRC=path/to/image.png NAME=centurion
	@test -n "$(SRC)" -a -n "$(NAME)" || { echo "usage: make art SRC=path/to/image.png NAME=centurion"; exit 1; }
	python3 scripts/engrave.py "$(SRC)" "$(NAME)"
