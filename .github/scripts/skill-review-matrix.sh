#!/usr/bin/env bash
# Prints `skills=[...]` (a JSON array, one entry per reviewer) for $GITHUB_OUTPUT.
# A reviewer is .github/skill-review/<skill>.md whose skill exists as skills/<skill>/SKILL.md.
# Usage: skill-review-matrix.sh [only-this-skill]
set -euo pipefail

only=${1:-}
dir=.github/skill-review
found=()

for f in "$dir"/*.md; do
  [ -e "$f" ] || continue
  name=$(basename "$f" .md)
  case "$name" in _*|README) continue ;; esac
  if ! [[ "$name" =~ ^[a-z0-9][a-z0-9-]*$ ]]; then
    echo "::warning::$f: skill names use lowercase letters, digits and hyphens; skipped" >&2
    continue
  fi
  if [ ! -f "skills/$name/SKILL.md" ]; then
    echo "::warning::$f has no skills/$name/SKILL.md on this branch; skipped" >&2
    continue
  fi
  if [ -n "$only" ] && [ "$only" != "$name" ]; then continue; fi
  found+=("$name")
done

if [ -n "$only" ] && [ "${#found[@]}" -eq 0 ]; then
  echo "::error::No reviewer named '$only'" >&2
  exit 1
fi

printf 'skills='
if [ "${#found[@]}" -eq 0 ]; then echo '[]'; else printf '%s\n' "${found[@]}" | jq -R . | jq -sc .; fi
