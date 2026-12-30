#!/usr/bin/env bash
# Fail fast: identical quality gate on local machines and in GitHub Actions.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
export NEXT_TELEMETRY_DISABLED=1
export NEXT_PUBLIC_BASE_PATH="${NEXT_PUBLIC_BASE_PATH-/portfolio}"

browser=true
case "${1-}" in
  "") ;;
  --no-browser) browser=false; shift ;;
  --help|-h) printf 'Usage: npm run validate [-- --no-browser]\n'; exit 0 ;;
  *) printf 'Unknown argument: %s\n' "$1" >&2; exit 2 ;;
esac
if (( $# > 0 )); then printf 'Unexpected arguments\n' >&2; exit 2; fi
if [[ "$browser" == false && ( "${CI-}" == true || "${CI-}" == 1 || "${GITHUB_ACTIONS-}" == true ) ]]; then
  printf 'Browser checks cannot be skipped in CI.\n' >&2; exit 2
fi

run() { printf '\n> %s\n' "$*"; "$@"; }
run npm run lint
run npm run typecheck
run npm run test:unit
run npm run build
run npm run test:integration
if [[ "$browser" == true ]]; then
  run npm run test:e2e
else
  printf '\nPARTIAL validation: browser checks intentionally skipped locally.\n'
fi
printf '\nValidation finished successfully.\n'
