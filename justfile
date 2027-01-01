set shell := ["bash", "-o", "pipefail", "-c"]

[private]
default:
    @just --list

dev:
    zine

build:
    zine release -f

deploy: build
    npx --yes wrangler deploy

verify text="<h1>notes</h1>":
    @curl -fsSL https://erickto.dev/notes/ | grep -F -- {{quote(text)}} > /dev/null
    @echo "OK https://erickto.dev/notes/"
