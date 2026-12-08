#!/usr/bin/env bash
# Creates or updates one comment on a PR, found by a hidden marker, so reruns edit it in place.
# Usage: upsert-pr-comment.sh <pr-number> <id> <body-file>
# Needs: gh, jq, GH_TOKEN, GITHUB_REPOSITORY.
set -euo pipefail

pr=${1:?pr number}
id=${2:?comment id}
file=${3:?body file}
repo=${GITHUB_REPOSITORY:?}

[[ "$pr" =~ ^[0-9]+$ ]] || { echo "bad PR number" >&2; exit 1; }
[[ "$id" =~ ^[a-z0-9][a-z0-9-]*$ ]] || { echo "bad id" >&2; exit 1; }

marker="<!-- skill-review:$id -->"
# GitHub rejects comments over 65536 characters; stay well under.
body=$(printf '%s\n%s' "$marker" "$(cat "$file")" | head -c 60000)

ids=$(gh api --paginate "repos/$repo/issues/$pr/comments" \
  --jq ".[] | select(.user.login == \"github-actions[bot]\" and (.body | startswith(\"$marker\"))) | .id")
existing=${ids%%$'\n'*}

if [ -n "$existing" ]; then
  jq -n --arg b "$body" '{body: $b}' | gh api -X PATCH "repos/$repo/issues/comments/$existing" --input - > /dev/null
  echo "Updated comment $existing"
else
  jq -n --arg b "$body" '{body: $b}' | gh api -X POST "repos/$repo/issues/$pr/comments" --input - > /dev/null
  echo "Created comment"
fi
