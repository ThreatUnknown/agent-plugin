#!/usr/bin/env bash
# Build a new tree on top of the distribution's existing history. Do not check
# out, execute, merge or overwrite concurrent changes from that branch.
set -euo pipefail
target=refs/heads/codex/claude-directory-bundle
source_sha=$(git rev-parse HEAD)
if [[ "$GITHUB_REF" != refs/heads/main || "$source_sha" != "$GITHUB_SHA" ]]; then
  echo "Expected the exact main commit for this workflow" >&2
  exit 1
fi
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
node .github/scripts/build-claude.mjs "$tmp/bundle"
git fetch --no-tags --depth=1 origin "$target"
parent=$(git rev-parse FETCH_HEAD)
export GIT_INDEX_FILE="$tmp/index"
git read-tree --empty
git --work-tree="$tmp/bundle" add --force --all -- .
tree=$(git write-tree)
if [[ "$tree" == "$(git rev-parse "$parent^{tree}")" ]]; then
  echo "Claude distribution is already current"
  exit 0
fi
if [[ "$(git ls-remote --exit-code origin refs/heads/main | cut -f1)" != "$source_sha" ]]; then
  echo "A newer main commit supersedes this run"
  exit 0
fi
release=$(git -c user.name='github-actions[bot]' \
  -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit-tree "$tree" -p "$parent" -m "Build Claude Directory bundle from main $source_sha")
git push origin "$release:$target"
